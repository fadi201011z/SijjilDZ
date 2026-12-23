import type { Db, Queryable } from '../db/client.js';
import { Errors } from '../lib/errors.js';
import { hashPassword } from '../lib/password.js';
import { writeAudit } from './auditService.js';
import type { AuditContext } from './auditService.js';
import type {
  EmployeeRole,
  QrCodeDto,
  QrDirectoryDto,
  QrEmployeeDto,
  QrAccessStatus,
} from '../types/api.js';
import type {
  CreateEmployeeInput,
  CreateQrCodeInput,
  UpdateEmployeeInput,
  UpdateQrCodeInput,
} from '../lib/validation.js';

export const MAX_EMPLOYEES_PER_QR = 2;

type QrRow = {
  id: string;
  code: string;
  label: string;
  department: string;
  notes: string;
  status: QrAccessStatus;
  created_at: Date | string;
  employee_count?: string | number;
};

type EmployeeRow = {
  id: string;
  qr_code_id: string;
  full_name: string;
  email: string;
  employee_role: EmployeeRole;
  is_active: boolean;
  created_at: Date | string;
};

const toMillis = (value: Date | string): number =>
  value instanceof Date ? value.getTime() : new Date(value).getTime();

function mapQr(row: QrRow): QrCodeDto {
  return {
    id: row.id,
    code: row.code,
    label: row.label,
    department: row.department,
    notes: row.notes,
    status: row.status,
    createdAt: toMillis(row.created_at),
    employeeCount: Number(row.employee_count ?? 0),
  };
}

function mapEmployee(row: EmployeeRow): QrEmployeeDto {
  return {
    id: row.id,
    qrCodeId: row.qr_code_id,
    fullName: row.full_name,
    email: row.email,
    role: row.employee_role,
    active: row.is_active,
    createdAt: toMillis(row.created_at),
  };
}

async function generateUniqueCode(tx: Queryable): Promise<string> {
  const year = new Date().getUTCFullYear();
  const prefix = `SJL-${year}-`;
  const rows = (
    await tx.query<{ code: string }>(
      'SELECT code FROM qr_codes WHERE code LIKE $1 ORDER BY code DESC LIMIT 1',
      [`${prefix}%`],
    )
  ).rows;
  let sequence = 1;
  if (rows[0]) {
    const tail = Number(rows[0].code.slice(prefix.length));
    if (Number.isFinite(tail)) sequence = tail + 1;
  }
  for (let i = 0; i < 100; i += 1) {
    const candidate = `${prefix}${String(sequence + i).padStart(4, '0')}`;
    const exists = (await tx.query('SELECT 1 FROM qr_codes WHERE code = $1', [candidate])).rows;
    if (exists.length === 0) return candidate;
  }
  throw Errors.conflict('CODE_EXHAUSTED', 'تعذر توليد رمز QR جديد، يرجى إدخال رمز مخصص.');
}

export async function getQrDirectory(db: Db): Promise<QrDirectoryDto> {
  const [qrResult, employeeResult] = await Promise.all([
    db.query<QrRow>(`
      SELECT q.*,
        (SELECT count(*) FROM users u
         WHERE u.role = 'QR_EMPLOYEE' AND u.qr_code_id = q.id) AS employee_count
      FROM qr_codes q
      ORDER BY q.created_at DESC
    `),
    db.query<EmployeeRow>(`
      SELECT id, qr_code_id, full_name, email, employee_role, is_active, created_at
      FROM users
      WHERE role = 'QR_EMPLOYEE'
      ORDER BY created_at DESC
    `),
  ]);

  return {
    qrCodes: qrResult.rows.map(mapQr),
    employees: employeeResult.rows.map(mapEmployee),
  };
}

export async function createQrCode(
  db: Db,
  input: CreateQrCodeInput,
  actor: AuditContext,
): Promise<QrCodeDto> {
  return db.transaction(async (tx) => {
    const code = input.code ?? (await generateUniqueCode(tx));
    const existing = (await tx.query('SELECT 1 FROM qr_codes WHERE code = $1', [code])).rows;
    if (existing.length > 0) {
      throw Errors.conflict('QR_CODE_EXISTS', 'هذا الرمز مستخدم بالفعل لرمز QR آخر.');
    }

    const result = await tx.query<QrRow>(
      `INSERT INTO qr_codes (code, label, department, notes, status, created_by)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [code, input.label, input.department, input.notes, input.status, actor.actorId ?? null],
    );
    const created = mapQr({ ...result.rows[0], employee_count: 0 });
    await writeAudit(tx, {
      ...actor,
      action: 'qr_code.create',
      entityType: 'qr_code',
      entityId: created.id,
      metadata: { code: created.code },
    });
    return created;
  });
}

export async function updateQrCode(
  db: Db,
  id: string,
  input: UpdateQrCodeInput,
  actor: AuditContext,
): Promise<QrCodeDto> {
  return db.transaction(async (tx) => {
    const current = (
      await tx.query<QrRow>('SELECT * FROM qr_codes WHERE id = $1 FOR UPDATE', [id])
    ).rows[0];
    if (!current) throw Errors.notFound('لم يتم العثور على رمز QR.');

    const code = input.code ?? current.code;
    if (code !== current.code) {
      const duplicate = (await tx.query('SELECT 1 FROM qr_codes WHERE code = $1', [code])).rows;
      if (duplicate.length > 0) {
        throw Errors.conflict('QR_CODE_EXISTS', 'هذا الرمز مستخدم بالفعل لرمز QR آخر.');
      }
    }

    const result = await tx.query<QrRow>(
      `UPDATE qr_codes
       SET code = $1, label = $2, department = $3, notes = $4, status = $5, updated_at = now()
       WHERE id = $6
       RETURNING *`,
      [
        code,
        input.label ?? current.label,
        input.department ?? current.department,
        input.notes ?? current.notes,
        input.status ?? current.status,
        id,
      ],
    );
    const count = (
      await tx.query<{ count: string }>(
        `SELECT count(*)::text AS count FROM users WHERE role = 'QR_EMPLOYEE' AND qr_code_id = $1`,
        [id],
      )
    ).rows[0];
    const updated = mapQr({ ...result.rows[0], employee_count: count?.count ?? 0 });
    await writeAudit(tx, {
      ...actor,
      action: 'qr_code.update',
      entityType: 'qr_code',
      entityId: id,
      metadata: { code: updated.code, status: updated.status },
    });
    return updated;
  });
}

export async function deleteQrCode(
  db: Db,
  id: string,
  actor: AuditContext,
): Promise<void> {
  await db.transaction(async (tx) => {
    const current = (
      await tx.query<QrRow>('SELECT * FROM qr_codes WHERE id = $1 FOR UPDATE', [id])
    ).rows[0];
    if (!current) throw Errors.notFound('لم يتم العثور على رمز QR.');

    const linkedComplaints = (
      await tx.query<{ count: string }>(
        'SELECT count(*)::text AS count FROM complaints WHERE qr_code_id = $1',
        [id],
      )
    ).rows[0];
    if (Number(linkedComplaints?.count ?? 0) > 0) {
      throw Errors.conflict(
        'QR_CODE_IN_USE',
        'لا يمكن حذف رمز QR مرتبط بشكاوى؛ يمكنك إيقافه مؤقتاً بدلاً من الحذف.',
      );
    }

    const employees = (
      await tx.query<{ email: string }>(
        "SELECT email FROM users WHERE role = 'QR_EMPLOYEE' AND qr_code_id = $1",
        [id],
      )
    ).rows;

    await tx.query('DELETE FROM qr_codes WHERE id = $1', [id]);
    await writeAudit(tx, {
      ...actor,
      action: 'qr_code.delete',
      entityType: 'qr_code',
      entityId: id,
      metadata: { code: current.code, deletedEmployeeEmails: employees.map((e) => e.email) },
    });
  });
}

export async function createEmployee(
  db: Db,
  qrCodeId: string,
  input: CreateEmployeeInput,
  actor: AuditContext,
): Promise<QrEmployeeDto> {
  const passwordHash = await hashPassword(input.password);

  return db.transaction(async (tx) => {
    // Locking the QR row serializes concurrent account creations for the same QR code.
    const qr = (
      await tx.query<{ id: string; code: string }>(
        'SELECT id, code FROM qr_codes WHERE id = $1 FOR UPDATE',
        [qrCodeId],
      )
    ).rows[0];
    if (!qr) throw Errors.badRequest('يرجى اختيار رمز QR صالح أولاً.');

    const duplicate = (
      await tx.query('SELECT 1 FROM users WHERE email = $1', [input.email])
    ).rows;
    if (duplicate.length > 0) {
      throw Errors.conflict('EMAIL_EXISTS', 'هذا البريد الإلكتروني مستخدم بالفعل.');
    }

    const countRow = (
      await tx.query<{ count: string }>(
        `SELECT count(*)::text AS count FROM users
         WHERE role = 'QR_EMPLOYEE' AND qr_code_id = $1`,
        [qrCodeId],
      )
    ).rows[0];
    if (Number(countRow?.count ?? 0) >= MAX_EMPLOYEES_PER_QR) {
      throw Errors.conflict(
        'MAX_EMPLOYEES_PER_QR',
        `الحد الأقصى هو ${MAX_EMPLOYEES_PER_QR} حسابين لكل رمز QR.`,
      );
    }

    const result = await tx.query<EmployeeRow>(
      `INSERT INTO users (email, full_name, password_hash, role, employee_role, qr_code_id, is_active)
       VALUES ($1, $2, $3, 'QR_EMPLOYEE', $4, $5, $6)
       RETURNING id, qr_code_id, full_name, email, employee_role, is_active, created_at`,
      [input.email, input.fullName, passwordHash, input.role, qrCodeId, input.active],
    );
    const employee = mapEmployee(result.rows[0]);
    await writeAudit(tx, {
      ...actor,
      action: 'employee.create',
      entityType: 'user',
      entityId: employee.id,
      metadata: { email: employee.email, qrCode: qr.code, role: employee.role },
    });
    return employee;
  });
}

export async function updateEmployee(
  db: Db,
  id: string,
  input: UpdateEmployeeInput,
  actor: AuditContext,
): Promise<QrEmployeeDto> {
  const passwordHash = input.password ? await hashPassword(input.password) : null;

  return db.transaction(async (tx) => {
    const current = (
      await tx.query<EmployeeRow & { password_hash: string }>(
        `SELECT id, qr_code_id, full_name, email, employee_role, is_active, created_at, password_hash
         FROM users WHERE id = $1 AND role = 'QR_EMPLOYEE' FOR UPDATE`,
        [id],
      )
    ).rows[0];
    if (!current) throw Errors.notFound('لم يتم العثور على حساب الموظف.');

    const email = input.email ?? current.email;
    if (email !== current.email) {
      const duplicate = (await tx.query('SELECT 1 FROM users WHERE email = $1', [email])).rows;
      if (duplicate.length > 0) {
        throw Errors.conflict('EMAIL_EXISTS', 'هذا البريد الإلكتروني مستخدم بالفعل.');
      }
    }

    const result = await tx.query<EmployeeRow>(
      `UPDATE users
       SET full_name = $1, email = $2, employee_role = $3, is_active = $4,
           password_hash = COALESCE($5, password_hash), updated_at = now()
       WHERE id = $6
       RETURNING id, qr_code_id, full_name, email, employee_role, is_active, created_at`,
      [
        input.fullName ?? current.full_name,
        email,
        input.role ?? current.employee_role,
        input.active ?? current.is_active,
        passwordHash,
        id,
      ],
    );
    const updated = mapEmployee(result.rows[0]);
    await writeAudit(tx, {
      ...actor,
      action: 'employee.update',
      entityType: 'user',
      entityId: id,
      metadata: { email: updated.email, active: updated.active, passwordChanged: Boolean(passwordHash) },
    });
    return updated;
  });
}

export async function deleteEmployee(
  db: Db,
  id: string,
  actor: AuditContext,
): Promise<void> {
  await db.transaction(async (tx) => {
    const current = (
      await tx.query<EmployeeRow>(
        `SELECT id, qr_code_id, full_name, email, employee_role, is_active, created_at
         FROM users WHERE id = $1 AND role = 'QR_EMPLOYEE' FOR UPDATE`,
        [id],
      )
    ).rows[0];
    if (!current) throw Errors.notFound('لم يتم العثور على حساب الموظف.');

    await tx.query('DELETE FROM users WHERE id = $1', [id]);
    await writeAudit(tx, {
      ...actor,
      action: 'employee.delete',
      entityType: 'user',
      entityId: id,
      metadata: { email: current.email },
    });
  });
}

export async function findPublicQrCode(db: Db, code: string) {
  const row = (
    await db.query<{ code: string; label: string; department: string; status: QrAccessStatus }>(
      'SELECT code, label, department, status FROM qr_codes WHERE code = $1',
      [code],
    )
  ).rows[0];
  return row ?? null;
}
