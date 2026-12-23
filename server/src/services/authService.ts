import type { Db, Queryable } from '../db/client.js';
import { Errors } from '../lib/errors.js';
import { hashPassword, verifyPassword, verifyPasswordWithDummy } from '../lib/password.js';
import {
  ACCESS_TTL_MS,
  REFRESH_TTL_MS,
  generateSessionToken,
  hashSessionToken,
} from '../lib/session.js';
import { writeAudit } from './auditService.js';
import type { AuditContext } from './auditService.js';
import type { AdminUserDto, EmployeeRole } from '../types/api.js';
import type { LoginInput } from '../lib/validation.js';

type UserRow = {
  id: string;
  email: string;
  full_name: string;
  password_hash: string;
  role: 'SYSTEM_ADMIN' | 'QR_EMPLOYEE';
  employee_role: EmployeeRole | null;
  qr_code_id: string | null;
  is_active: boolean;
  qr_code_payload?: string | null;
  qr_code_label?: string | null;
  qr_code_status?: 'active' | 'paused' | null;
};

export type SessionTokens = {
  accessToken: string;
  refreshToken: string;
  accessExpiresAt: number;
  refreshExpiresAt: number;
};

function mapUser(row: UserRow): AdminUserDto {
  const isSystemAdmin = row.role === 'SYSTEM_ADMIN';
  return {
    id: row.id,
    email: row.email,
    displayName: row.full_name,
    role: isSystemAdmin ? 'مسؤول النظام' : row.employee_role ?? 'موظف',
    isSystemAdmin,
    ...(row.qr_code_id
      ? {
          qrCodeId: row.qr_code_id,
          qrCodePayload: row.qr_code_payload ?? undefined,
          qrCodeLabel: row.qr_code_label ?? undefined,
        }
      : {}),
  };
}

async function issueSession(
  tx: Queryable,
  userId: string,
  context: AuditContext,
  rotatedFromHash?: string,
): Promise<SessionTokens> {
  const accessToken = generateSessionToken();
  const refreshToken = generateSessionToken();
  const now = Date.now();
  const accessExpiresAt = now + ACCESS_TTL_MS;
  const refreshExpiresAt = now + REFRESH_TTL_MS;

  await tx.query(
    `INSERT INTO sessions (user_id, token_hash, kind, expires_at, rotated_from_hash, ip, user_agent)
     VALUES ($1, $2, 'access', to_timestamp($3 / 1000.0), $4, $5, $6)`,
    [userId, hashSessionToken(accessToken), accessExpiresAt, rotatedFromHash ?? null, context.ip ?? '', context.userAgent ?? ''],
  );
  await tx.query(
    `INSERT INTO sessions (user_id, token_hash, kind, expires_at, rotated_from_hash, ip, user_agent)
     VALUES ($1, $2, 'refresh', to_timestamp($3 / 1000.0), $4, $5, $6)`,
    [userId, hashSessionToken(refreshToken), refreshExpiresAt, rotatedFromHash ?? null, context.ip ?? '', context.userAgent ?? ''],
  );

  return { accessToken, refreshToken, accessExpiresAt, refreshExpiresAt };
}

async function loadUser(db: Db | Queryable, email: string): Promise<UserRow | undefined> {
  return (
    await db.query<UserRow>(
      `SELECT u.*, q.code AS qr_code_payload, q.label AS qr_code_label, q.status AS qr_code_status
       FROM users u
       LEFT JOIN qr_codes q ON q.id = u.qr_code_id
       WHERE u.email = $1`,
      [email],
    )
  ).rows[0];
}

const INVALID_CREDENTIALS = 'البريد الإلكتروني أو كلمة المرور غير صحيحة.';

export async function login(
  db: Db,
  input: LoginInput,
  context: AuditContext,
): Promise<{ user: AdminUserDto; tokens: SessionTokens }> {
  const user = await loadUser(db, input.email);

  if (!user || !user.is_active) {
    await verifyPasswordWithDummy(input.password);
    throw Errors.unauthorized(INVALID_CREDENTIALS);
  }

  const valid = await verifyPassword(user.password_hash, input.password);
  if (!valid) throw Errors.unauthorized(INVALID_CREDENTIALS);

  if (user.role === 'QR_EMPLOYEE' && user.qr_code_status !== 'active') {
    throw Errors.forbidden('رمز QR المرتبط بهذا الحساب متوقف حالياً.');
  }

  const tokens = await db.transaction(async (tx) => {
    const issued = await issueSession(tx, user.id, context);
    await writeAudit(tx, {
      ...context,
      actorId: user.id,
      actorEmail: user.email,
      action: 'auth.login',
      entityType: 'user',
      entityId: user.id,
    });
    return issued;
  });

  return { user: mapUser(user), tokens };
}

export async function getUserByAccessToken(
  db: Db,
  token: string | undefined,
): Promise<AdminUserDto | null> {
  if (!token) return null;
  const rows = (
    await db.query<UserRow>(
      `SELECT u.*, q.code AS qr_code_payload, q.label AS qr_code_label, q.status AS qr_code_status
       FROM sessions s
       JOIN users u ON u.id = s.user_id
       LEFT JOIN qr_codes q ON q.id = u.qr_code_id
       WHERE s.token_hash = $1
         AND s.kind = 'access'
         AND s.revoked_at IS NULL
         AND s.expires_at > now()
         AND u.is_active = true`,
      [hashSessionToken(token)],
    )
  ).rows;
  return rows[0] ? mapUser(rows[0]) : null;
}

export async function rotateRefreshToken(
  db: Db,
  token: string,
  context: AuditContext,
): Promise<{ user: AdminUserDto; tokens: SessionTokens }> {
  const tokenHash = hashSessionToken(token);
  const existing = (
    await db.query<{ id: string; user_id: string; revoked_at: Date | string | null; expires_at: Date | string }>(
      'SELECT id, user_id, revoked_at, expires_at FROM sessions WHERE token_hash = $1 AND kind = $2',
      [tokenHash, 'refresh'],
    )
  ).rows[0];

  if (!existing) throw Errors.unauthorized('انتهت الجلسة، يرجى تسجيل الدخول مجدداً.');

  // Replay detection: a revoked refresh token invalidates every session of that user.
  if (existing.revoked_at) {
    await db.query('UPDATE sessions SET revoked_at = now() WHERE user_id = $1 AND revoked_at IS NULL', [
      existing.user_id,
    ]);
    await writeAudit(db, {
      ...context,
      actorId: existing.user_id,
      action: 'auth.refresh_replay',
      entityType: 'user',
      entityId: existing.user_id,
    });
    throw Errors.unauthorized('تم إبطال الجلسة لأسباب أمنية، يرجى تسجيل الدخول مجدداً.');
  }

  if (new Date(existing.expires_at).getTime() <= Date.now()) {
    throw Errors.unauthorized('انتهت الجلسة، يرجى تسجيل الدخول مجدداً.');
  }

  const user = (
    await db.query<UserRow>(
      `SELECT u.*, q.code AS qr_code_payload, q.label AS qr_code_label, q.status AS qr_code_status
       FROM users u
       LEFT JOIN qr_codes q ON q.id = u.qr_code_id
       WHERE u.id = $1 AND u.is_active = true`,
      [existing.user_id],
    )
  ).rows[0];
  if (!user || (user.role === 'QR_EMPLOYEE' && user.qr_code_status !== 'active')) {
    throw Errors.unauthorized('انتهت الجلسة، يرجى تسجيل الدخول مجدداً.');
  }

  const tokens = await db.transaction(async (tx) => {
    const updated = await tx.query(
      'UPDATE sessions SET revoked_at = now() WHERE id = $1 AND revoked_at IS NULL RETURNING id',
      [existing.id],
    );
    if (updated.rowCount !== 1) {
      throw Errors.unauthorized('انتهت الجلسة، يرجى تسجيل الدخول مجدداً.');
    }
    const issued = await issueSession(tx, user.id, context, tokenHash);
    await writeAudit(tx, {
      ...context,
      actorId: user.id,
      actorEmail: user.email,
      action: 'auth.refresh',
      entityType: 'user',
      entityId: user.id,
    });
    return issued;
  });

  return { user: mapUser(user), tokens };
}

export async function revokeSession(db: Db, token: string | undefined): Promise<void> {
  if (!token) return;
  await db.query('UPDATE sessions SET revoked_at = now() WHERE token_hash = $1 AND revoked_at IS NULL', [
    hashSessionToken(token),
  ]);
}

export async function revokeAllSessions(db: Db, userId: string): Promise<void> {
  await db.query('UPDATE sessions SET revoked_at = now() WHERE user_id = $1 AND revoked_at IS NULL', [
    userId,
  ]);
}

export async function changePassword(
  db: Db,
  userId: string,
  currentPassword: string,
  newPassword: string,
  context: AuditContext,
): Promise<void> {
  const row = (
    await db.query<{ password_hash: string }>('SELECT password_hash FROM users WHERE id = $1', [userId])
  ).rows[0];
  if (!row || !(await verifyPassword(row.password_hash, currentPassword))) {
    throw Errors.badRequest('كلمة المرور الحالية غير صحيحة.');
  }
  const nextHash = await hashPassword(newPassword);
  await db.transaction(async (tx) => {
    await tx.query('UPDATE users SET password_hash = $1, updated_at = now() WHERE id = $2', [
      nextHash,
      userId,
    ]);
    await tx.query('UPDATE sessions SET revoked_at = now() WHERE user_id = $1 AND revoked_at IS NULL', [
      userId,
    ]);
    await writeAudit(tx, {
      ...context,
      actorId: userId,
      action: 'auth.password_change',
      entityType: 'user',
      entityId: userId,
    });
  });
}
