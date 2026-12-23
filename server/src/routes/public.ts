import type { FastifyInstance } from 'fastify';
import type { Db } from '../db/client.js';
import { publicQrLookupSchema } from '../lib/validation.js';
import { findPublicQrCode } from '../services/qrDirectoryService.js';

/** Read-only lookup used by the citizen QR scanner. Never exposes employee data. */
export function registerPublicRoutes(app: FastifyInstance, db: Db) {
  app.get('/api/public/qr-codes/:code', async (request) => {
    const code = publicQrLookupSchema.parse((request.params as Record<string, unknown>).code);
    const qr = await findPublicQrCode(db, code);
    if (!qr) return { found: false as const };
    return {
      found: true as const,
      status: qr.status,
      label: qr.label,
      department: qr.department,
    };
  });
}
