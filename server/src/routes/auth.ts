import type { FastifyInstance } from 'fastify';
import type { AppConfig } from '../config.js';
import type { Db } from '../db/client.js';
import { Errors } from '../lib/errors.js';
import { ACCESS_COOKIE, REFRESH_COOKIE, cookieOptions } from '../lib/session.js';
import { loginSchema } from '../lib/validation.js';
import { contextOf, requireAuth } from '../plugins/auth.js';
import {
  changePassword,
  login,
  revokeSession,
  rotateRefreshToken,
} from '../services/authService.js';
import { z } from 'zod';

const changePasswordSchema = z.object({
  currentPassword: z.string().min(1).max(128),
  newPassword: z.string().min(9).max(128),
}).strict();

export function registerAuthRoutes(app: FastifyInstance, db: Db, config: AppConfig) {
  const secure = config.COOKIE_SECURE ?? config.NODE_ENV === 'production';
  const refreshPath = '/api/auth/refresh';

  app.post('/api/auth/login', { config: { rateLimit: { max: 10, timeWindow: '15 minutes' } } }, async (request, reply) => {
    const input = loginSchema.parse(request.body);
    const { user, tokens } = await login(db, input, contextOf(request));

    reply.setCookie(ACCESS_COOKIE, tokens.accessToken, cookieOptions(secure, 15 * 60 * 1000, '/'));
    reply.setCookie(REFRESH_COOKIE, tokens.refreshToken, cookieOptions(secure, 7 * 24 * 60 * 60 * 1000, refreshPath));
    return {
      user,
      accessExpiresAt: tokens.accessExpiresAt,
      refreshExpiresAt: tokens.refreshExpiresAt,
    };
  });

  app.post('/api/auth/refresh', async (request, reply) => {
    const token = request.cookies[REFRESH_COOKIE];
    if (!token) throw Errors.unauthorized('انتهت الجلسة، يرجى تسجيل الدخول مجدداً.');
    const { user, tokens } = await rotateRefreshToken(db, token, contextOf(request));

    reply.setCookie(ACCESS_COOKIE, tokens.accessToken, cookieOptions(secure, 15 * 60 * 1000, '/'));
    reply.setCookie(REFRESH_COOKIE, tokens.refreshToken, cookieOptions(secure, 7 * 24 * 60 * 60 * 1000, refreshPath));
    return {
      user,
      accessExpiresAt: tokens.accessExpiresAt,
      refreshExpiresAt: tokens.refreshExpiresAt,
    };
  });

  app.get('/api/auth/me', { preHandler: requireAuth }, async (request) => {
    return { user: request.authUser };
  });

  app.post('/api/auth/logout', async (request, reply) => {
    await revokeSession(db, request.cookies[ACCESS_COOKIE]);
    await revokeSession(db, request.cookies[REFRESH_COOKIE]);
    reply.clearCookie(ACCESS_COOKIE, { path: '/' });
    reply.clearCookie(REFRESH_COOKIE, { path: refreshPath });
    return { ok: true };
  });

  app.post('/api/auth/password', { preHandler: requireAuth }, async (request, reply) => {
    const input = changePasswordSchema.parse(request.body);
    await changePassword(db, request.authUser!.id, input.currentPassword, input.newPassword, contextOf(request));
    const refreshToken = request.cookies[REFRESH_COOKIE];
    await revokeSession(db, refreshToken);
    reply.clearCookie(ACCESS_COOKIE, { path: '/' });
    reply.clearCookie(REFRESH_COOKIE, { path: refreshPath });
    return { ok: true };
  });
}
