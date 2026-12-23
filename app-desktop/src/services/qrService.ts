export type QrValidationResult =
  | { ok: true; value: string }
  | { ok: false; message: string };

const MAX_QR_LENGTH = 512;

export function validateQrValue(raw: string | null | undefined): QrValidationResult {
  const value = (raw ?? '').trim();

  if (!value) {
    return { ok: false, message: 'رمز QR غير صالح أو فارغ.' };
  }

  if (value.length > MAX_QR_LENGTH) {
    return { ok: false, message: 'رمز QR غير صالح.' };
  }

  // Treat QR content as untrusted input. We only accept plain text payloads.
  // Real verification (signature/issuer/lookup) should be done by backend later.
  // eslint-disable-next-line no-control-regex
  const hasControlChars = /[\u0000-\u001F\u007F]/.test(value);
  if (hasControlChars) {
    return { ok: false, message: 'رمز QR غير صالح.' };
  }

  return { ok: true, value };
}

export function maskQrValue(value: string): string {
  if (value.length <= 8) return '••••••';
  return `${value.slice(0, 4)}••••${value.slice(-4)}`;
}
