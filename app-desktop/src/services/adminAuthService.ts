import type { AdminUser } from '../types/auth';
import { ApiError, apiFetch } from './apiClient';

type LoginResponse = { user: AdminUser };
type MeResponse = { user: AdminUser | null };

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

/**
 * Real authentication against the Fastify backend. Sessions live in
 * HttpOnly cookies managed by the server — nothing sensitive is kept in JS.
 */
export async function loginAdmin(email: string, password: string): Promise<AdminUser> {
  try {
    const result = await apiFetch<LoginResponse>('/api/auth/login', {
      method: 'POST',
      body: { email, password },
    });
    return result.user;
  } catch (err) {
    if (err instanceof ApiError && (err.status === 401 || err.status === 403)) throw err;
    throw new ApiError(0, 'NETWORK_ERROR', 'تعذّر الاتصال بالخادم، تأكد من تشغيله وحاول مرة أخرى.');
  }
}

export async function logoutAdmin(): Promise<void> {
  try {
    await apiFetch('/api/auth/logout', { method: 'POST' });
  } catch {
    // Logging out locally even if the server call fails.
  }
}

/** Returns the signed-in user from the session cookie, or null. */
export async function fetchCurrentUser(): Promise<AdminUser | null> {
  try {
    const result = await apiFetch<MeResponse>('/api/auth/me');
    return result.user ?? null;
  } catch {
    return null;
  }
}
