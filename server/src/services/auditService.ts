import type { Queryable } from '../db/client.js';

export type AuditContext = {
  actorId?: string | null;
  actorEmail?: string;
  ip?: string;
  userAgent?: string;
};

export type AuditEntry = AuditContext & {
  action: string;
  entityType: string;
  entityId?: string;
  metadata?: Record<string, unknown>;
};

export async function writeAudit(tx: Queryable, entry: AuditEntry): Promise<void> {
  await tx.query(
    `INSERT INTO audit_logs (actor_id, actor_email, action, entity_type, entity_id, metadata, ip, user_agent)
     VALUES ($1, $2, $3, $4, $5, $6::jsonb, $7, $8)`,
    [
      entry.actorId ?? null,
      entry.actorEmail ?? '',
      entry.action,
      entry.entityType,
      entry.entityId ?? '',
      JSON.stringify(entry.metadata ?? {}),
      (entry.ip ?? '').slice(0, 64),
      (entry.userAgent ?? '').slice(0, 300),
    ],
  );
}
