import type { FastifyInstance, FastifyRequest } from 'fastify';
import type { AppConfig } from '../config.js';
import { allowedOrigins } from '../config.js';
import type { Db } from '../db/client.js';
import { Errors } from '../lib/errors.js';
import { ACCESS_COOKIE } from '../lib/session.js';
import { getUserByAccessToken } from '../services/authService.js';
import type { AdminUserDto } from '../types/api.js';

declare module 'fastify' {
  interface FastifyRequest {
    authUser: AdminUserDto | null;
  }
}

export type RequestContext = {
  actorId?: string | null;
  actorEmail?: string;
  ip?: string;
  userAgent?: string;
};

export function contextOf(request: FastifyRequest): RequestContext {
  return {
    actorId: request.authUser?.id ?? null,
    actorEmail: request.authUser?.email ?? '',
    ip: request.ip,
    userAgent: request.headers['user-agent'] ?? '',
  };
}

export function installSecurityHooks(app: FastifyInstance, config: AppConfig) {
  const origins = new Set(allowedOrigins(config));

  app.addHook('onRequest', async (request) => {
    const method = request.method.toUpperCase();
    if (method === 'GET' || method === 'HEAD' || method === 'OPTIONS') return;

    const origin = request.headers.origin;
    if (origin) {
      if (!origins.has(origin)) {
        throw Errors.forbidden('مصدر الطلب غير مسموح به.');
      }
      return;
    }
    if (config.NODE_ENV === 'production') {
      throw Errors.forbidden('مصدر الطلب مطلوب لتعديل البيانات.');
    }
  });
}

export function installAuth(app: FastifyInstance, db: Db) {
  app.decorateRequest('authUser', null);

  app.addHook('preHandler', async (request) => {
    const token = request.cookies[ACCESS_COOKIE];
    request.authUser = await getUserByAccessToken(db, token);
  });

  app.addHook('onSend', async (request, reply, payload) => {
    // Never allow browsers or proxies to cache authenticated admin responses.
    if (request.url.startsWith('/api/')) {
      reply.header('Cache-Control', 'no-store');
      reply.header('Pragma', 'no-cache');
    }
    return payload;
  });
}

export async function requireAuth(request: FastifyRequest): Promise<void> {
  if (!request.authUser) throw Errors.unauthorized();
}

export async function requireSystemAdmin(request: FastifyRequest): Promise<void> {
  if (!request.authUser) throw Errors.unauthorized();
  if (!request.authUser.isSystemAdmin) {
    throw Errors.forbidden('لا تتمتلك صلاحيات للوصول إلى الإعدادات.');
  }
}
