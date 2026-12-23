import { createHash, randomBytes, timingSafeEqual } from 'node:crypto';

export const ACCESS_COOKIE = 'sj_access';
export const REFRESH_COOKIE = 'sj_refresh';

export const ACCESS_TTL_MS = 15 * 60 * 1000; // 15 minutes
export const REFRESH_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

export function generateSessionToken(): string {
  return randomBytes(32).toString('base64url');
}

/** Only the SHA-256 digest is stored in the database; raw tokens never touch disk. */
export function hashSessionToken(token: string): string {
  return createHash('sha256').update(token).digest('hex');
}

export function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

export function cookieOptions(secure: boolean, maxAgeMs: number, path: string) {
  return {
    httpOnly: true,
    secure,
    sameSite: secure ? ('none' as const) : ('lax' as const),
    path,
    maxAge: Math.floor(maxAgeMs / 1000),
  };
}
