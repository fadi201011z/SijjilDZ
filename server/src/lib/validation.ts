import { z } from 'zod';

export const QR_CODE_RE = /^[A-Z0-9_-]{3,48}$/;
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const trimmed = (min: number, max: number) => z.string().trim().min(min).max(max);
const optionalTrimmed = (max: number) => z.string().trim().max(max).optional().default('');

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email().max(254),
  password: z.string().min(1).max(128),
}).strict();

export const createQrCodeSchema = z.object({
  code: z.string().trim().toUpperCase().regex(QR_CODE_RE).optional(),
  label: trimmed(3, 120),
  department: optionalTrimmed(120),
  notes: optionalTrimmed(500),
  status: z.enum(['active', 'paused']).optional().default('active'),
}).strict();

export const updateQrCodeSchema = z.object({
  code: z.string().trim().toUpperCase().regex(QR_CODE_RE).optional(),
  label: trimmed(3, 120).optional(),
  department: z.string().trim().max(120).optional(),
  notes: z.string().trim().max(500).optional(),
  status: z.enum(['active', 'paused']).optional(),
}).strict();

export const employeeRoleSchema = z.enum(['intake_officer', 'complaint_reviewer', 'supervisor']);

export const createEmployeeSchema = z.object({
  fullName: trimmed(3, 120),
  email: z.string().trim().toLowerCase().email().max(254),
  password: z.string().min(9).max(128),
  role: employeeRoleSchema,
  active: z.boolean().optional().default(true),
}).strict();

export const updateEmployeeSchema = z.object({
  fullName: trimmed(3, 120).optional(),
  email: z.string().trim().toLowerCase().email().max(254).optional(),
  password: z.string().min(9).max(128).optional(),
  role: employeeRoleSchema.optional(),
  active: z.boolean().optional(),
}).strict();

export const publicQrLookupSchema = z.string().trim().toUpperCase().regex(QR_CODE_RE);

export const submitComplaintSchema = z.object({
  fullName: trimmed(3, 120),
  phone: z.string().trim().max(32).optional().default(''),
  email: z.union([z.string().trim().email().max(254), z.literal('')]).optional().default(''),
  details: trimmed(5, 2000),
  qrCodeValue: z.string().trim().toUpperCase().regex(QR_CODE_RE).optional(),
}).strict();

/** معرف الشكوى القصير: 5 أحرف وأرقام إنجليزية (مثال: X7K2M) */
export const COMPLAINT_ID_RE = /^[A-Z0-9]{5}$/;

export const complaintTrackingSchema = z.object({
  id: z.string().trim().toUpperCase().regex(COMPLAINT_ID_RE, 'معرف الشكوى يجب أن يكون 5 أحرف أو أرقام إنجليزية.'),
}).strict();

export type LoginInput = z.infer<typeof loginSchema>;
export type CreateQrCodeInput = z.infer<typeof createQrCodeSchema>;
export type UpdateQrCodeInput = z.infer<typeof updateQrCodeSchema>;
export type CreateEmployeeInput = z.infer<typeof createEmployeeSchema>;
export type UpdateEmployeeInput = z.infer<typeof updateEmployeeSchema>;
export type SubmitComplaintInput = z.infer<typeof submitComplaintSchema>;
export type ComplaintTrackingInput = z.infer<typeof complaintTrackingSchema>;
