import { hashPassword } from '../lib/password.js';
import type { Db } from './client.js';

/**
 * Seeds demo accounts matching the existing frontend demo credentials.
 * Idempotent: only inserts rows that do not already exist.
 */
export async function seed(db: Db): Promise<void> {
  await db.transaction(async (tx) => {
    const adminHash = await hashPassword('Admin123!');
    await tx.query(
      `INSERT INTO users (email, full_name, password_hash, role)
       VALUES ($1, $2, $3, 'SYSTEM_ADMIN')
       ON CONFLICT (email) DO NOTHING`,
      ['admin@sajjalek.test', 'مدير النظام', adminHash],
    );

    const admin = (await tx.query<{ id: string }>(
      'SELECT id FROM users WHERE email = $1',
      ['admin@sajjalek.test'],
    )).rows[0];

    const qrCodes = [
      {
        code: 'SJL-2026-0001',
        label: 'مكتب استقبال الشكاوى — المقر الرئيسي',
        department: 'مديرية الشكاوى',
        notes: 'الرمز الرئيسي لتقديم الشكاوى من قِبل المواطنين.',
      },
      {
        code: 'SJL-2026-0002',
        label: 'مكتب الخدمات — الفرع الشمالي',
        department: 'الخدمات الميدانية',
        notes: 'مخصص لاستقبال شكاوى المواطنين في الفرع الشمالي.',
      },
    ];

    for (const qr of qrCodes) {
      const exists = (await tx.query('SELECT 1 FROM qr_codes WHERE code = $1', [qr.code])).rows;
      if (exists.length > 0) continue;
      await tx.query(
        `INSERT INTO qr_codes (code, label, department, notes, status, created_by)
         VALUES ($1, $2, $3, $4, 'active', $5)`,
        [qr.code, qr.label, qr.department, qr.notes, admin.id],
      );
    }

    const employeeHash = await hashPassword('Employee123!');
    const employees = [
      {
        email: 'officer1@sajjalek.test',
        fullName: 'أحمد منصور بلقاسم',
        role: 'intake_officer',
        code: 'SJL-2026-0001',
      },
      {
        email: 'supervisor1@sajjalek.test',
        fullName: 'سارة بن عمر',
        role: 'supervisor',
        code: 'SJL-2026-0001',
      },
      {
        email: 'officer2@sajjalek.test',
        fullName: 'محمد أمين زروقي',
        role: 'complaint_reviewer',
        code: 'SJL-2026-0002',
      },
    ];

    for (const emp of employees) {
      const qr = (await tx.query<{ id: string }>(
        'SELECT id FROM qr_codes WHERE code = $1',
        [emp.code],
      )).rows[0];
      const exists = (await tx.query('SELECT 1 FROM users WHERE email = $1', [emp.email])).rows;
      if (exists.length > 0) continue;
      await tx.query(
        `INSERT INTO users (email, full_name, password_hash, role, employee_role, qr_code_id)
         VALUES ($1, $2, $3, 'QR_EMPLOYEE', $4, $5)`,
        [emp.email, emp.fullName, employeeHash, emp.role, qr.id],
      );
    }
  });
}
