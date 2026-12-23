import { hash, verify } from '@node-rs/argon2';

// OWASP minimum recommended Argon2id parameters (algorithm 2 = Argon2id).
const OPTIONS = {
  algorithm: 2,
  memoryCost: 19456,
  timeCost: 2,
  parallelism: 1,
  outputLen: 32,
} as const;

// Precomputed dummy hash for constant-time rejection of unknown accounts.
const DUMMY_HASH =
  '$argon2id$v=19$m=19456,t=2,p=1$7dGIArcumX5g6hss1U5o8g$diGi9FQM+L9HzIIgrfGXzn3n4onCUh1VhHOijPMx3/E';

export async function hashPassword(password: string): Promise<string> {
  return hash(password, OPTIONS);
}

export async function verifyPassword(passwordHash: string, password: string): Promise<boolean> {
  try {
    return await verify(passwordHash, password, OPTIONS);
  } catch {
    return false;
  }
}

export async function verifyPasswordWithDummy(password: string): Promise<void> {
  await verify(DUMMY_HASH, password, OPTIONS).catch(() => false);
}
