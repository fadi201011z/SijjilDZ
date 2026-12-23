/**
 * Utility for sanitizing QR code payloads.
 * Used by both mobile and desktop apps.
 */
const SANITIZE_RE = /^[A-Z0-9_-]+$/;

export function sanitizeQrPayload(raw: string): string {
  const sanitized = raw.trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '');
  if (SANITIZE_RE.test(sanitized) && sanitized.length >= 3 && sanitized.length <= 48) {
    return sanitized;
  }
  return '';
}
