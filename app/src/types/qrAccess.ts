export const MAX_EMPLOYEES_PER_QR = 2;

export type QrAccessStatus = 'active' | 'paused';

export type EmployeeRole = 'intake_officer' | 'complaint_reviewer' | 'supervisor';

export const EMPLOYEE_ROLE_LABELS: Record<EmployeeRole, string> = {
  intake_officer: 'موظف استقبال الشكاوى',
  complaint_reviewer: 'مراجع الشكاوى',
  supervisor: 'مشرف رمز QR',
};

export type QrAccessCode = {
  id: string;
  /** Plain-text payload encoded into the scannable QR code. */
  code: string;
  label: string;
  department: string;
  notes: string;
  status: QrAccessStatus;
  createdAt: number;
};

export type QrEmployee = {
  id: string;
  qrCodeId: string;
  fullName: string;
  email: string;
  role: EmployeeRole;
  active: boolean;
  createdAt: number;
};

export type QrAccessSnapshot = {
  qrCodes: QrAccessCode[];
  employees: QrEmployee[];
};
