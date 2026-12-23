import { z } from 'zod';

const booleanFromEnv = z.preprocess((value) => {
  if (value === undefined) return undefined;
  return value === 'true' || value === '1';
}, z.boolean());

const configSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().min(1).max(65535).default(3001),
  HOST: z.string().min(1).default('0.0.0.0'),
  /** When unset, the server uses an embedded PGlite PostgreSQL instance in ./data/pglite. */
  DATABASE_URL: z.string().startsWith('postgres://').or(z.string().startsWith('postgresql://')).optional(),
  PGLITE_DATA_DIR: z.string().min(1).default('./data/pglite'),
  REDIS_URL: z.string().startsWith('redis://').optional(),
  /** Exact frontend origins allowed by CORS and the CSRF Origin check. */
  FRONTEND_ORIGIN: z.string().url().default('http://localhost:5173'),
  /** Comma-separated additional allowed origins (e.g. production domain). */
  EXTRA_ORIGINS: z.string().optional(),
  /** Used when serving behind a reverse proxy (true in production). */
  TRUST_PROXY: booleanFromEnv.default(false),
  COOKIE_SECURE: booleanFromEnv.optional(),
  LOG_LEVEL: z.enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace']).default('info'),
});

export type AppConfig = z.infer<typeof configSchema>;

export function loadConfig(): AppConfig {
  const parsed = configSchema.safeParse(process.env);
  if (!parsed.success) {
    const issues = parsed.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('; ');
    throw new Error(`Invalid server configuration: ${issues}`);
  }
  return parsed.data;
}

export function allowedOrigins(config: AppConfig): string[] {
  const extras = (config.EXTRA_ORIGINS ?? '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  return [
    ...new Set([
      config.FRONTEND_ORIGIN,
      'http://localhost:5174',
      'http://192.168.1.6:5173',
      'http://192.168.1.7:5173',
      'https://sijjil-dz.vercel.app',
      'https://bf322512262747.app.lhr.life',
      'tauri://localhost',
      'http://tauri.localhost',
      ...extras,
    ]),
  ];
}
