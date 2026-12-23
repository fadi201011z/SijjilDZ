import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import type { Db } from '../db/client.js';
import { Errors } from '../lib/errors.js';
import { submitComplaintSchema, complaintTrackingSchema } from '../lib/validation.js';
import { submitComplaint, getComplaintById, listComplaints, updateComplaintStatus } from '../services/complaintService.js';
import { sendComplaintSms } from '../services/smsService.js';
import { contextOf, requireAuth } from '../plugins/auth.js';

const idempotencyKeySchema = z.string().min(1).max(128).optional();

export function registerComplaintRoutes(app: FastifyInstance, db: Db) {
  /** Public: citizen submits a complaint. No auth required. Rate-limited globally. */
  app.post('/api/complaints', { config: { rateLimit: { max: 20, timeWindow: '1 hour' } } }, async (request, reply) => {
    const parsed = submitComplaintSchema.safeParse(request.body);
    if (!parsed.success) {
      request.log.warn({ validationErrors: parsed.error.flatten(), body: request.body }, 'Complaint validation failed');
      return reply.status(400).send({
        error: 'VALIDATION_ERROR',
        details: parsed.error.flatten(),
      });
    }
    const input = parsed.data;
    const rawIdem = request.headers['idempotency-key'];
    const idempotencyKey =
      typeof rawIdem === 'string' && rawIdem.trim().length > 0
        ? idempotencyKeySchema.parse(rawIdem)
        : crypto.randomUUID();
    const created = await submitComplaint(db, input, idempotencyKey, contextOf(request));
    if (input.phone) {
      void sendComplaintSms(input.phone, created.id);
    }
    return reply.status(201).send({
      referenceId: created.id,
      status: created.status,
      submittedAt: created.submittedAt,
      dueAt: created.dueAt,
      qrCodeValue: created.qrCodeValue,
      qrCodeLabel: created.qrCodeLabel,
    });
  });

  /** Public: track a complaint by reference ID. No auth required. */
  app.get('/api/complaints/track/:id', async (request) => {
    const { id } = complaintTrackingSchema.parse(request.params);
    const complaint = await getComplaintById(db, id);
    if (!complaint) throw Errors.notFound('الشكوى غير موجودة.');
    return {
      referenceId: complaint.id,
      version: complaint.version,
      status: complaint.status,
      submittedAt: complaint.submittedAt,
      dueAt: complaint.dueAt,
      completedAt: complaint.completedAt,
      fullName: complaint.fullName,
      details: complaint.details,
      phone: complaint.phone,
      email: complaint.email,
      qrCodeValue: complaint.qrCodeValue,
      qrCodeLabel: complaint.qrCodeLabel,
      isOverdue: complaint.isOverdue,
      stageTimestamps: complaint.stageTimestamps,
    };
  });

  /** Admin: list complaints (optionally filtered by status / overdue / QR code). */
  app.get('/api/admin/complaints', { preHandler: requireAuth }, async (request) => {
    const query = request.query as Record<string, string>;
    const filter = (query.filter ?? 'all') as 'all' | 'overdue' | string;
    const qrCodeId = query.qrCodeId ?? undefined;
    return { complaints: await listComplaints(db, filter, qrCodeId) };
  });

  /** Admin: update complaint status (system admin or linked employee). */
  app.patch('/api/admin/complaints/:id/status', { preHandler: requireAuth }, async (request) => {
    const id = z.string().min(1).parse((request.params as Record<string, unknown>).id);
    const body = z.object({
      status: z.enum(['received', 'under_review', 'review_completed', 'action_taken', 'pending_information', 'rejected', 'completed']),
      version: z.number().int().positive().optional(),
    }).parse(request.body);
    const ctx = contextOf(request);
    const updated = await updateComplaintStatus(db, id, body.status, ctx, body.version);
    if (body.status === 'action_taken') {
      setTimeout(async () => {
        try {
          const current = await getComplaintById(db, id);
          if (current && current.status === 'action_taken') {
            await updateComplaintStatus(db, id, 'completed', ctx);
          }
        } catch {
          // Ignore transient errors in background auto-complete
        }
      }, 30_000);
    }
    return { complaint: updated };
  });
}
