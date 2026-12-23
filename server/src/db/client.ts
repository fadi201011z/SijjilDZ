import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { PGlite } from '@electric-sql/pglite';
import pg from 'pg';
import type { AppConfig } from '../config.js';

export interface Queryable {
  query<T extends Record<string, unknown> = Record<string, unknown>>(
    sql: string,
    params?: readonly unknown[],
  ): Promise<{ rows: T[]; rowCount: number | null }>;
  exec(sql: string): Promise<void>;
}

export interface Db extends Queryable {
  transaction<T>(fn: (tx: Queryable) => Promise<T>): Promise<T>;
  exec(sql: string): Promise<void>;
  close(): Promise<void>;
  readonly kind: 'pglite' | 'postgres';
}

class PgliteDb implements Db {
  readonly kind = 'pglite' as const;

  constructor(private readonly client: PGlite) {}

  async query<T extends Record<string, unknown> = Record<string, unknown>>(
    sql: string,
    params: readonly unknown[] = [],
  ) {
    const result = await this.client.query<T>(sql, [...params]);
    return { rows: result.rows, rowCount: result.affectedRows ?? result.rows.length };
  }

  async exec(sql: string) {
    await this.client.exec(sql);
  }

  async transaction<T>(fn: (tx: Queryable) => Promise<T>): Promise<T> {
    return this.client.transaction(async (tx) => {
      const adapter: Queryable = {
        query: async <R extends Record<string, unknown> = Record<string, unknown>>(
          sql: string,
          params: readonly unknown[] = [],
        ) => {
          const result = await tx.query<R>(sql, [...params]);
          return { rows: result.rows, rowCount: result.affectedRows ?? result.rows.length };
        },
        exec: async (sql: string) => {
          await tx.exec(sql);
        },
      };
      return fn(adapter);
    });
  }

  async close() {
    await this.client.close();
  }
}

class PostgresDb implements Db {
  readonly kind = 'postgres' as const;

  constructor(private readonly pool: pg.Pool) {}

  async query<T extends Record<string, unknown> = Record<string, unknown>>(
    sql: string,
    params: readonly unknown[] = [],
  ) {
    const result = await this.pool.query<T>(sql, [...params]);
    return { rows: result.rows, rowCount: result.rowCount };
  }

  async exec(sql: string) {
    await this.pool.query(sql);
  }

  async transaction<T>(fn: (tx: Queryable) => Promise<T>): Promise<T> {
    const client = await this.pool.connect();
    try {
      await client.query('BEGIN');
      const adapter: Queryable = {
        query: async <R extends Record<string, unknown> = Record<string, unknown>>(
          sql: string,
          params: readonly unknown[] = [],
        ) => {
          const result = await client.query<R>(sql, [...params]);
          return { rows: result.rows, rowCount: result.rowCount };
        },
        exec: async (sql: string) => {
          await client.query(sql);
        },
      };
      const value = await fn(adapter);
      await client.query('COMMIT');
      return value;
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
    }
  }

  async close() {
    await this.pool.end();
  }
}

export function createDb(config: AppConfig): Db {
  if (config.DATABASE_URL) {
    return new PostgresDb(
      new pg.Pool({
        connectionString: config.DATABASE_URL,
        max: 10,
        idleTimeoutMillis: 30000,
        connectionTimeoutMillis: 10000,
      }),
    );
  }

  let dataDir = resolve(process.cwd(), config.PGLITE_DATA_DIR);
  try {
    mkdirSync(dirname(dataDir), { recursive: true });
  } catch {
    dataDir = '/tmp/pglite';
    mkdirSync(dataDir, { recursive: true });
  }
  return new PgliteDb(new PGlite(dataDir));
}

export function createInMemoryDb(): Db {
  return new PgliteDb(new PGlite());
}
