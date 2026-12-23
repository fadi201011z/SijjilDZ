import fastifyCookie from '@fastify/cookie';
import fastifyCors from '@fastify/cors';
import fastifyHelmet from '@fastify/helmet';
import fastifyRateLimit from '@fastify/rate-limit';
import Fastify from 'fastify';
import { Redis } from 'ioredis';
import { allowedOrigins } from './config.js';
import type { AppConfig } from './config.js';
import type { Db } from './db/client.js';
import { installErrorHandler } from './lib/errors.js';
import { installAuth, installSecurityHooks } from './plugins/auth.js';
import { registerAdminQrRoutes } from './routes/adminQr.js';
import { registerAuthRoutes } from './routes/auth.js';
import { registerComplaintRoutes } from './routes/complaints.js';
import { registerPublicRoutes } from './routes/public.js';

export async function buildApp(config: AppConfig, db: Db) {
  const app = Fastify({
    logger: {
      level: config.LOG_LEVEL,
      ...(config.NODE_ENV !== 'production'
        ? { transport: undefined }
        : {}),
    },
    trustProxy: config.TRUST_PROXY,
    bodyLimit: 64 * 1024,
  });

  installErrorHandler(app);

  await app.register(fastifyHelmet, {
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'none'"],
        frameAncestors: ["'none'"],
        baseUri: ["'none'"],
      },
    },
    crossOriginEmbedderPolicy: false,
  });

  await app.register(fastifyCors, {
    origin: allowedOrigins(config),
    credentials: true,
    methods: ['GET', 'POST', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Origin'],
    maxAge: 600,
  });

  await app.register(fastifyCookie);

  let redis: Redis | undefined;
  if (config.REDIS_URL) {
    redis = new Redis(config.REDIS_URL, { maxRetriesPerRequest: 2 });
    redis.on('error', (err) => app.log.error({ err }, 'Redis error'));
  }

  await app.register(fastifyRateLimit, {
    global: true,
    max: config.NODE_ENV === 'test' ? 1000 : 120,
    timeWindow: '1 minute',
    ...(redis ? { redis } : {}),
  });

  installSecurityHooks(app, config);
  installAuth(app, db);

  app.get('/api/health', async () => ({ status: 'ok', db: db.kind }));

  registerAuthRoutes(app, db, config);
  registerAdminQrRoutes(app, db);
  registerComplaintRoutes(app, db);
  registerPublicRoutes(app, db);

  app.addHook('onClose', async () => {
    if (redis) await redis.quit().catch(() => redis?.disconnect());
  });

  return app;
}
