import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import type { Db } from '../db/client.js';
import {
  createEmployeeSchema,
  createQrCodeSchema,
  updateEmployeeSchema,
  updateQrCodeSchema,
} from '../lib/validation.js';
import { contextOf, requireSystemAdmin } from '../plugins/auth.js';
import {
  createEmployee,
  createQrCode,
  deleteEmployee,
  deleteQrCode,
  getQrDirectory,
  updateEmployee,
  updateQrCode,
} from '../services/qrDirectoryService.js';

const uuidSchema = z.string().uuid();

export function registerAdminQrRoutes(app: FastifyInstance, db: Db) {
  const admin = { preHandler: requireSystemAdmin };

  app.get('/api/admin/directory', admin, async () => getQrDirectory(db));

  app.post('/api/admin/qr-codes', admin, async (request, reply) => {
    const input = createQrCodeSchema.parse(request.body);
    const created = await createQrCode(db, input, contextOf(request));
    return reply.status(201).send({ qrCode: created });
  });

  app.patch('/api/admin/qr-codes/:id', admin, async (request) => {
    const id = uuidSchema.parse((request.params as Record<string, unknown>).id);
    const input = updateQrCodeSchema.parse(request.body);
    return { qrCode: await updateQrCode(db, id, input, contextOf(request)) };
  });

  app.delete('/api/admin/qr-codes/:id', admin, async (request) => {
    const id = uuidSchema.parse((request.params as Record<string, unknown>).id);
    await deleteQrCode(db, id, contextOf(request));
    return { ok: true };
  });

  app.post('/api/admin/qr-codes/:id/employees', admin, async (request, reply) => {
    const id = uuidSchema.parse((request.params as Record<string, unknown>).id);
    const input = createEmployeeSchema.parse(request.body);
    const employee = await createEmployee(db, id, input, contextOf(request));
    return reply.status(201).send({ employee, initialPassword: input.password });
  });

  app.patch('/api/admin/employees/:id', admin, async (request) => {
    const id = uuidSchema.parse((request.params as Record<string, unknown>).id);
    const input = updateEmployeeSchema.parse(request.body);
    return { employee: await updateEmployee(db, id, input, contextOf(request)) };
  });

  app.delete('/api/admin/employees/:id', admin, async (request) => {
    const id = uuidSchema.parse((request.params as Record<string, unknown>).id);
    await deleteEmployee(db, id, contextOf(request));
    return { ok: true };
  });
}
