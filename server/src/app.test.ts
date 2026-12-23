import type { FastifyInstance } from 'fastify';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { buildApp } from './app.js';
import type { AppConfig } from './config.js';
import { createInMemoryDb } from './db/client.js';
import type { Db } from './db/client.js';
import { migrate } from './db/migrate.js';
import { seed } from './db/seed.js';

const testConfig: AppConfig = {
  NODE_ENV: 'test',
  PORT: 3001,
  HOST: '127.0.0.1',
  PGLITE_DATA_DIR: './data/pglite',
  FRONTEND_ORIGIN: 'http://localhost:5173',
  TRUST_PROXY: false,
  LOG_LEVEL: 'silent',
};

let db: Db;
let app: FastifyInstance;

async function login(email: string, password: string) {
  const res = await app.inject({
    method: 'POST',
    url: '/api/auth/login',
    headers: { origin: testConfig.FRONTEND_ORIGIN },
    payload: { email, password },
  });
  const cookies = res.cookies.map((c) => `${c.name}=${c.value}`).join('; ');
  return { res, cookies };
}

const ORIGIN = { origin: testConfig.FRONTEND_ORIGIN };

beforeAll(async () => {
  db = createInMemoryDb();
  expect(await migrate(db)).toEqual(['0001_init.sql', '0002_complaints_idempotency.sql', '0003_add_updated_at_to_complaints.sql']);
  expect(await migrate(db)).toEqual([]);
  await seed(db);
  await seed(db); // idempotent
  app = await buildApp(testConfig, db);
  await app.ready();
});

afterAll(async () => {
  await app.close();
  await db.close();
});

describe('auth & RBAC', () => {
  it('authenticates the system admin and hides passwords from the directory', async () => {
    const { res, cookies } = await login('admin@sajjalek.test', 'Admin123!');
    expect(res.statusCode).toBe(200);
    expect(res.json().user.isSystemAdmin).toBe(true);

    const me = await app.inject({ method: 'GET', url: '/api/auth/me', headers: { cookie: cookies } });
    expect(me.statusCode).toBe(200);
    expect(me.json().user.email).toBe('admin@sajjalek.test');

    const dir = await app.inject({ method: 'GET', url: '/api/admin/directory', headers: { cookie: cookies } });
    expect(dir.statusCode).toBe(200);
    expect(dir.json().qrCodes).toHaveLength(2);
    expect(dir.json().employees).toHaveLength(3);
    expect(JSON.stringify(dir.json())).not.toContain('password');
  });

  it('rejects unknown users and wrong passwords with the same generic message', async () => {
    const unknown = await login('nobody@sajjalek.test', 'Admin123!');
    const wrong = await login('admin@sajjalek.test', 'WrongPassword1!');
    expect(unknown.res.statusCode).toBe(401);
    expect(wrong.res.statusCode).toBe(401);
    expect(unknown.res.json().error.message).toBe(wrong.res.json().error.message);
  });

  it('blocks employee accounts from admin settings endpoints', async () => {
    const { cookies } = await login('officer1@sajjalek.test', 'Employee123!');
    const dir = await app.inject({ method: 'GET', url: '/api/admin/directory', headers: { cookie: cookies } });
    expect(dir.statusCode).toBe(403);
    expect(dir.json().error.code).toBe('FORBIDDEN');

    const createQr = await app.inject({
      method: 'POST',
      url: '/api/admin/qr-codes',
      headers: { ...ORIGIN, cookie: cookies },
      payload: { label: 'مكتب غير مصرح' },
    });
    expect(createQr.statusCode).toBe(403);
  });

  it('requires authentication for admin routes', async () => {
    const res = await app.inject({ method: 'GET', url: '/api/admin/directory' });
    expect(res.statusCode).toBe(401);
  });

  it('rejects cross-origin state-changing requests', async () => {
    const res = await app.inject({
      method: 'POST',
      url: '/api/auth/login',
      headers: { origin: 'https://evil.example' },
      payload: { email: 'admin@sajjalek.test', password: 'Admin123!' },
    });
    expect(res.statusCode).toBe(403);
  });

  it('rotates refresh tokens and invalidates replays', async () => {
    const { res, cookies } = await login('admin@sajjalek.test', 'Admin123!');
    const refreshCookie = res.cookies.find((c) => c.name === 'sj_refresh')!;

    const rotated = await app.inject({
      method: 'POST',
      url: '/api/auth/refresh',
      headers: { ...ORIGIN, cookie: `sj_refresh=${refreshCookie.value}` },
    });
    expect(rotated.statusCode).toBe(200);
    const newRefresh = rotated.cookies.find((c) => c.name === 'sj_refresh')!;
    expect(newRefresh.value).not.toBe(refreshCookie.value);

    // Replaying the old refresh token revokes every session for that account.
    const replay = await app.inject({
      method: 'POST',
      url: '/api/auth/refresh',
      headers: { ...ORIGIN, cookie: `sj_refresh=${refreshCookie.value}` },
    });
    expect(replay.statusCode).toBe(401);

    const me = await app.inject({ method: 'GET', url: '/api/auth/me', headers: { cookie: cookies } });
    expect(me.statusCode).toBe(401);
  });
});

describe('QR directory & 2-account cap', () => {
  let adminCookies = '';
  let qrId = '';

  it('creates QR codes and enforces unique codes', async () => {
    adminCookies = (await login('admin@sajjalek.test', 'Admin123!')).cookies;
    const created = await app.inject({
      method: 'POST',
      url: '/api/admin/qr-codes',
      headers: { ...ORIGIN, cookie: adminCookies },
      payload: { label: 'مكتب الاستقبال الجنوبي', department: 'الفرع الجنوبي' },
    });
    expect(created.statusCode).toBe(201);
    qrId = created.json().qrCode.id;
    expect(created.json().qrCode.code).toMatch(/^SJL-\d{4}-\d{4}$/);

    const duplicate = await app.inject({
      method: 'POST',
      url: '/api/admin/qr-codes',
      headers: { ...ORIGIN, cookie: adminCookies },
      payload: { label: 'رمز مكرر', code: created.json().qrCode.code },
    });
    expect(duplicate.statusCode).toBe(409);
    expect(duplicate.json().error.code).toBe('QR_CODE_EXISTS');
  });

  it('blocks a third employee in both the API and the database trigger', async () => {
    const payload = (email: string) => ({
      fullName: 'موظف تجريبي',
      email,
      password: 'Employee123!',
      role: 'intake_officer',
    });

    const first = await app.inject({
      method: 'POST',
      url: `/api/admin/qr-codes/${qrId}/employees`,
      headers: { ...ORIGIN, cookie: adminCookies },
      payload: payload('first.qr3@sajjalek.test'),
    });
    expect(first.statusCode).toBe(201);

    const second = await app.inject({
      method: 'POST',
      url: `/api/admin/qr-codes/${qrId}/employees`,
      headers: { ...ORIGIN, cookie: adminCookies },
      payload: payload('second.qr3@sajjalek.test'),
    });
    expect(second.statusCode).toBe(201);

    const third = await app.inject({
      method: 'POST',
      url: `/api/admin/qr-codes/${qrId}/employees`,
      headers: { ...ORIGIN, cookie: adminCookies },
      payload: payload('third.qr3@sajjalek.test'),
    });
    expect(third.statusCode).toBe(409);
    expect(third.json().error.code).toBe('MAX_EMPLOYEES_PER_QR');

    await expect(
      db.query(
        `INSERT INTO users (email, full_name, password_hash, role, employee_role, qr_code_id)
         VALUES ('direct.sql@sajjalek.test', 'تجاوز مباشر', 'hash', 'QR_EMPLOYEE', 'intake_officer', $1)`,
        [qrId],
      ),
    ).rejects.toThrow('MAX_EMPLOYEES_PER_QR');
  });

  it('rejects duplicate employee emails and unknown QR ids', async () => {
    const duplicate = await app.inject({
      method: 'POST',
      url: `/api/admin/qr-codes/${qrId}/employees`,
      headers: { ...ORIGIN, cookie: adminCookies },
      payload: {
        fullName: 'موظف آخر',
        email: 'officer1@sajjalek.test',
        password: 'Employee123!',
        role: 'supervisor',
      },
    });
    expect(duplicate.statusCode).toBe(409);
    expect(duplicate.json().error.code).toBe('EMAIL_EXISTS');

    const badId = await app.inject({
      method: 'POST',
      url: '/api/admin/qr-codes/00000000-0000-4000-8000-000000000000/employees',
      headers: { ...ORIGIN, cookie: adminCookies },
      payload: {
        fullName: 'موظف آخر',
        email: 'other@sajjalek.test',
        password: 'Employee123!',
        role: 'supervisor',
      },
    });
    expect(badId.statusCode).toBe(400);
  });

  it('serves public QR lookup without exposing employee accounts', async () => {
    const found = await app.inject({ method: 'GET', url: '/api/public/qr-codes/SJL-2026-0001' });
    expect(found.statusCode).toBe(200);
    expect(found.json()).toMatchObject({ found: true, status: 'active' });
    expect(found.json().employees).toBeUndefined();

    const missing = await app.inject({ method: 'GET', url: '/api/public/qr-codes/SJL-9999-9999' });
    expect(missing.json()).toEqual({ found: false });
  });

  it('keeps the audit log append-only', async () => {
    await expect(db.query('DELETE FROM audit_logs')).rejects.toThrow('AUDIT_LOG_IMMUTABLE');
    await expect(db.query('UPDATE audit_logs SET action = $1', ['tampered'])).rejects.toThrow(
      'AUDIT_LOG_IMMUTABLE',
    );
    const rows = (await db.query<{ action: string }>('SELECT action FROM audit_logs')).rows;
    expect(rows.some((r) => r.action === 'qr_code.create')).toBe(true);
    expect(rows.some((r) => r.action === 'employee.create')).toBe(true);
  });
});

describe('citizen complaints', () => {
  it('submits a complaint and returns a reference ID', async () => {
    const res = await app.inject({
      method: 'POST',
      url: '/api/complaints',
      headers: { ...ORIGIN, 'idempotency-key': 'complaint-test-1' },
      payload: {
        fullName: 'محمد علي أحمد',
        phone: '0501234567',
        email: 'mohamed@example.com',
        details: 'هناك مشكلة في خدمة المياه في الحي',
        qrCodeValue: 'SJL-2026-0001',
      },
    });
    expect(res.statusCode).toBe(201);
    expect(res.json().referenceId).toMatch(/^[A-Z0-9]{5}$/);
    expect(res.json().status).toBe('received');
    expect(res.json().qrCodeLabel).toBe('مكتب استقبال الشكاوى — المقر الرئيسي');
  });

  it('rejects duplicate submission with same idempotency key', async () => {
    const first = await app.inject({
      method: 'POST',
      url: '/api/complaints',
      headers: { ...ORIGIN, 'idempotency-key': 'complaint-test-2' },
      payload: {
        fullName: 'سارة خالد',
        phone: '0509876543',
        email: 'sara@example.com',
        details: 'تأخير في إصدار وثيقة',
      },
    });
    expect(first.statusCode).toBe(201);

    const second = await app.inject({
      method: 'POST',
      url: '/api/complaints',
      headers: { ...ORIGIN, 'idempotency-key': 'complaint-test-2' },
      payload: {
        fullName: 'شخص مختلف',
        phone: '0000000000',
        email: 'different@example.com',
        details: 'شكوى مختلفة تمامًا',
      },
    });
    expect(second.statusCode).toBe(201);
    expect(second.json().referenceId).toBe(first.json().referenceId);
  });

  it('tracks a public complaint by reference ID', async () => {
    const submit = await app.inject({
      method: 'POST',
      url: '/api/complaints',
      headers: { ...ORIGIN, 'idempotency-key': 'complaint-test-3' },
      payload: {
        fullName: 'أحمد سالم',
        phone: '0555123456',
        email: 'ahmed@example.com',
        details: 'مشكلة في الإنارة',
      },
    });
    const refId = submit.json().referenceId;

    const track = await app.inject({ method: 'GET', url: `/api/complaints/track/${refId}` });
    expect(track.statusCode).toBe(200);
    expect(track.json().referenceId).toBe(refId);
    expect(track.json().status).toBe('received');
    expect(track.json().isOverdue).toBe(false);
  });

  it('returns 404 for unknown complaint reference', async () => {
    const res = await app.inject({ method: 'GET', url: '/api/complaints/track/XXXXX' });
    expect(res.statusCode).toBe(404);
  });

  it('rejects invalid complaint input', async () => {
    const res = await app.inject({
      method: 'POST',
      url: '/api/complaints',
      headers: { ...ORIGIN },
      payload: {
        fullName: 'xy',
        details: 'قصير',
      },
    });
    expect(res.statusCode).toBe(400);
  });

  it('admin can list complaints', async () => {
    const adminCookies = (await login('admin@sajjalek.test', 'Admin123!')).cookies;
    const res = await app.inject({
      method: 'GET',
      url: '/api/admin/complaints',
      headers: { cookie: adminCookies },
    });
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.json().complaints)).toBe(true);
    expect(res.json().complaints.length).toBeGreaterThan(0);
  });

  it('employee can update complaint status with version check', async () => {
    const { cookies } = await login('officer1@sajjalek.test', 'Employee123!');
    // Submit a complaint first
    const submit = await app.inject({
      method: 'POST',
      url: '/api/complaints',
      headers: { ...ORIGIN, 'idempotency-key': 'complaint-update-test' },
      payload: {
        fullName: 'Test User',
        details: 'Test complaint for status update',
      },
    });
    const refId = submit.json().referenceId;

    // Track to get current version
    const track = await app.inject({ method: 'GET', url: `/api/complaints/track/${refId}` });

    const update = await app.inject({
      method: 'PATCH',
      url: `/api/admin/complaints/${refId}/status`,
      headers: { ...ORIGIN, cookie: cookies },
      payload: { status: 'under_review', version: track.json().version },
    });
    expect(update.statusCode).toBe(200);
    expect(update.json().complaint.status).toBe('under_review');
  });

  it('blocks employee from accessing admin settings via API', async () => {
    const { cookies } = await login('officer1@sajjalek.test', 'Employee123!');
    const res = await app.inject({
      method: 'GET',
      url: '/api/admin/directory',
      headers: { cookie: cookies },
    });
    expect(res.statusCode).toBe(403);
  });
});
