/**
 * Helpers that pre-fill the employee form with sensible demo values.
 * The server still validates everything; these only improve UX.
 */

export function generateSuggestedPassword(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789';
  const bytes = new Uint32Array(6);
  crypto.getRandomValues(bytes);
  let value = 'Sjl';
  for (let i = 0; i < bytes.length; i += 1) {
    value += chars[bytes[i] % chars.length];
  }
  return `${value}!`;
}

let emailSequence = 1;

export function generateSuggestedEmail(fullName: string): string {
  emailSequence += 1;
  const slug = fullName
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '.')
    .replace(/^\.+|\.+$/g, '')
    .slice(0, 24);
  return `${slug || 'employee'}.${emailSequence}@sajjalek.test`;
}
