import type { Db, Queryable } from '../db/client.js';
import { Errors } from '../lib/errors.js';
import { writeAudit } from './auditService.js';
import type { AuditContext } from './auditService.js';
import type { SubmitComplaintInput } from '../lib/validation.js';

const SLA_HOURS = 48;

type ComplaintRow = {
  id: string;
  title: string;
  status: string;
  submitted_at: Date | string;
  due_at: Date | string;
  completed_at: Date | string | null;
  full_name: string;
  details: string;
  phone: string;
  email: string;
  qr_code_value: string | null;
  qr_code_label?: string | null;
  stage_timestamps: Record<string, unknown>;
  version: number;
  updated_at: Date | string;
};

const toMillis = (value: Date | string | null): number | null =>
  value == null ? null : value instanceof Date ? value.getTime() : new Date(value).getTime();

/** يولد معرف شكوى قصير فريد من 5 أحرف وأرقام إنجليزية (مثال: X7K2M) */
const COMPLAINT_ID_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function generateComplaintId(): string {
  const bytes = new Uint32Array(5);
  crypto.getRandomValues(bytes);
  let id = '';
  for (let i = 0; i < 5; i += 1) {
    id += COMPLAINT_ID_CHARS[bytes[i] % COMPLAINT_ID_CHARS.length];
  }
  return id;
}

/** يتحقق من أن الرمز لا يوجد مسبقاً (مع إعادة المحاولة عند التصادم). */
async function ensureUniqueComplaintId(tx: Queryable): Promise<string> {
  for (let i = 0; i < 20; i += 1) {
    const candidate = generateComplaintId();
    const exists = (
      await tx.query('SELECT 1 FROM complaints WHERE id = $1', [candidate])
    ).rows;
    if (exists.length === 0) return candidate;
  }
  throw Errors.conflict('ID_GENERATION_FAILED', 'تعذر توليد معرف شكوى فريد، يرجى المحاولة مرة أخرى.');
}

export type ComplaintDto = {
  id: string;
  title: string;
  status: string;
  submittedAt: number;
  dueAt: number;
  completedAt: number | null;
  fullName: string;
  details: string;
  phone: string;
  email: string;
  qrCodeValue: string | null;
  qrCodeLabel: string | null;
  stageTimestamps: Record<string, unknown>;
  version: number;
  isOverdue: boolean;
};

function mapComplaint(row: ComplaintRow, now = Date.now()): ComplaintDto {
  return {
    id: row.id,
    title: row.title,
    status: row.status,
    submittedAt: toMillis(row.submitted_at) ?? now,
    dueAt: toMillis(row.due_at) ?? now,
    completedAt: toMillis(row.completed_at),
    fullName: row.full_name,
    details: row.details,
    phone: row.phone,
    email: row.email,
    qrCodeValue: row.qr_code_value ?? null,
    qrCodeLabel: row.qr_code_label ?? null,
    stageTimestamps: row.stage_timestamps ?? {},
    version: row.version,
    isOverdue: row.status !== 'completed' && row.completed_at == null && now >= (toMillis(row.due_at) ?? Infinity),
  };
}

/** Derive a short complaint title from details when none is provided. */
function deriveComplaintTitle(details: string): string {
  const trimmed = details.trim().slice(0, 60);
  return trimmed.length > 0 ? trimmed : 'شكوى واردة';
}

export async function submitComplaint(
  db: Db,
  input: SubmitComplaintInput,
  idempotencyKey: string | undefined,
  context: AuditContext,
): Promise<ComplaintDto> {
  // Idempotency: if this key was already used, return the original complaint.
  if (idempotencyKey) {
    const existing = (
      await db.query<{ complaint_id: string }>(
        'SELECT complaint_id FROM idempotency_keys WHERE key = $1',
        [idempotencyKey],
      )
    ).rows[0];
    if (existing) {
      const found = await getComplaintById(db, existing.complaint_id);
      if (found) return found;
    }
  }

  // Resolve QR code to link the complaint to the right admin accounts.
  let qrCodeId: string | null = null;
  let qrCodeLabel: string | null = null;
  if (input.qrCodeValue) {
    const qr = (
      await db.query<{ id: string; label: string; status: string }>(
        'SELECT id, label, status FROM qr_codes WHERE code = $1',
        [input.qrCodeValue],
      )
    ).rows[0];
    if (qr && qr.status === 'active') {
      qrCodeId = qr.id;
      qrCodeLabel = qr.label;
    }
  }

  const now = Date.now();
  const dueAt = now + SLA_HOURS * 60 * 60 * 1000;
  const title = deriveComplaintTitle(input.details);

  return db.transaction(async (tx) => {
    // Re-check idempotency inside the transaction to prevent race conditions.
    if (idempotencyKey) {
      const existing = (
        await tx.query<{ complaint_id: string }>(
          'SELECT complaint_id FROM idempotency_keys WHERE key = $1',
          [idempotencyKey],
        )
      ).rows[0];
      if (existing) {
        const found = await getComplaintById(db, existing.complaint_id);
        if (found) return found;
      }
    }

    const complaintId = await ensureUniqueComplaintId(tx);

    const result = await tx.query<ComplaintRow>(
      `INSERT INTO complaints (id, title, status, submitted_at, due_at, full_name, details, phone, email, qr_code_value, qr_code_id, stage_timestamps, version, updated_at)
       VALUES ($1, $2, 'received', to_timestamp($3 / 1000.0), to_timestamp($4 / 1000.0), $5, $6, $7, $8, $9, $10, $11::jsonb, 1, to_timestamp($12 / 1000.0))
       RETURNING *`,
      [
        complaintId,
        title,
        now,
        dueAt,
        input.fullName,
        input.details,
        input.phone,
        input.email,
        input.qrCodeValue ?? null,
        qrCodeId,
        JSON.stringify({ received: now }),
        now,
      ],
    );

    if (idempotencyKey) {
      await tx.query(
        'INSERT INTO idempotency_keys (key, complaint_id) VALUES ($1, $2)',
        [idempotencyKey, result.rows[0].id],
      );
    }

    await writeAudit(tx, {
      ...context,
      action: 'complaint.submit',
      entityType: 'complaint',
      entityId: result.rows[0].id,
      metadata: {
        qrCode: input.qrCodeValue ?? null,
        fullName: input.fullName,
      },
    });

    return { ...mapComplaint(result.rows[0], now), qrCodeLabel };
  });
}

export async function getComplaintById(db: Db, id: string): Promise<ComplaintDto | null> {
  const row = (
    await db.query<ComplaintRow & { qr_code_label: string | null }>(
      `SELECT c.*, q.label AS qr_code_label
       FROM complaints c
       LEFT JOIN qr_codes q ON q.id = c.qr_code_id
       WHERE c.id = $1`,
      [id],
    )
  ).rows[0];
  if (!row) return null;
  return mapComplaint(row);
}

export type ComplaintListItem = {
  id: string;
  title: string;
  status: string;
  submittedAt: number;
  dueAt: number;
  completedAt: number | null;
  fullName: string;
  qrCodeValue: string | null;
  qrCodeLabel: string | null;
  isOverdue: boolean;
};

export async function listComplaints(
  db: Db,
  filter: 'all' | 'overdue' | string = 'all',
  qrCodeId?: string | null,
): Promise<ComplaintListItem[]> {
  let sql = `
    SELECT c.id, c.title, c.status, c.submitted_at, c.due_at, c.completed_at,
           c.full_name, c.qr_code_value, q.label AS qr_code_label
    FROM complaints c
    LEFT JOIN qr_codes q ON q.id = c.qr_code_id
    WHERE 1=1
  `;
  const params: unknown[] = [];

  if (filter === 'overdue') {
    sql += ` AND c.status <> 'completed' AND c.completed_at IS NULL AND c.due_at < to_timestamp($${params.length + 1} / 1000.0)`;
    params.push(Date.now());
  } else if (filter && filter !== 'all') {
    sql += ` AND c.status = $${params.length + 1}`;
    params.push(filter);
  }

  if (qrCodeId) {
    sql += ` AND c.qr_code_id = $${params.length + 1}`;
    params.push(qrCodeId);
  }

  sql += ` ORDER BY c.submitted_at DESC`;

  type ComplaintListRow = {
    id: string;
    title: string;
    status: string;
    submitted_at: Date | string;
    due_at: Date | string;
    completed_at: Date | string | null;
    full_name: string;
    qr_code_value: string | null;
    qr_code_label: string | null;
  };
  const rows = (await db.query<ComplaintListRow>(sql, params)).rows;
  const now = Date.now();
  return rows.map((r) => ({
    id: r.id,
    title: r.title,
    status: r.status,
    submittedAt: toMillis(r.submitted_at) ?? now,
    dueAt: toMillis(r.due_at) ?? now,
    completedAt: toMillis(r.completed_at),
    fullName: r.full_name,
    qrCodeValue: r.qr_code_value ?? null,
    qrCodeLabel: r.qr_code_label ?? null,
    isOverdue: r.status !== 'completed' && r.completed_at == null && now >= (toMillis(r.due_at) ?? Infinity),
  }));
}

export async function updateComplaintStatus(
  db: Db,
  id: string,
  status: string,
  actor: AuditContext,
  expectedVersion?: number,
): Promise<ComplaintDto> {
  const now = Date.now();
  const stageKey = status as 'received' | 'under_review' | 'review_completed' | 'action_taken' | 'pending_information' | 'rejected' | 'completed';

  return db.transaction(async (tx) => {
    const current = (
      await tx.query<ComplaintRow & { version: number }>('SELECT * FROM complaints WHERE id = $1', [id])
    ).rows[0];
    if (!current) throw Errors.notFound('الشكوى غير موجودة.');

    if (expectedVersion !== undefined && current.version !== expectedVersion) {
      throw Errors.conflict('VERSION_MISMATCH', 'تم تعديل الشكوى من قبل مستخدم آخر، يرجى إعادة التحميل والمحاولة مرة أخرى.');
    }

    const stageTimestamps = { ...(current.stage_timestamps ?? {}) };
    if (stageKey && stageKey !== current.status) {
      stageTimestamps[stageKey] = now;
    }

    const completedAt = stageKey === 'completed' ? now : current.completed_at ? toMillis(current.completed_at) : null;

    const result = await tx.query<ComplaintRow>(
      `UPDATE complaints
       SET status = $1, stage_timestamps = $2::jsonb, completed_at = $3, version = version + 1, updated_at = now()
       WHERE id = $4
       RETURNING *`,
      [
        status,
        JSON.stringify(stageTimestamps),
        completedAt != null ? new Date(completedAt).toISOString() : null,
        id,
      ],
    );

    await writeAudit(tx, {
      ...actor,
      action: 'complaint.status_change',
      entityType: 'complaint',
      entityId: id,
      metadata: { from: current.status, to: status, version: current.version },
    });

    return mapComplaint(result.rows[0], now);
  });
}

