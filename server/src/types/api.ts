export type QrAccessStatus = 'active' | 'paused';
export type EmployeeRole = 'intake_officer' | 'complaint_reviewer' | 'supervisor';

export type AdminUserDto = {
  id: string;
  email: string;
  displayName: string;
  role: string;
  isSystemAdmin: boolean;
  qrCodeId?: string;
  qrCodePayload?: string;
  qrCodeLabel?: string;
};

export type QrCodeDto = {
  id: string;
  code: string;
  label: string;
  department: string;
  notes: string;
  status: QrAccessStatus;
  createdAt: number;
  employeeCount: number;
};

/** Never includes password or password hash. */
export type QrEmployeeDto = {
  id: string;
  qrCodeId: string;
  fullName: string;
  email: string;
  role: EmployeeRole;
  active: boolean;
  createdAt: number;
};

export type QrDirectoryDto = {
  qrCodes: QrCodeDto[];
  employees: QrEmployeeDto[];
};

export const EMPLOYEE_ROLE_LABELS: Record<EmployeeRole, string> = {
  intake_officer: 'موظف استقبال الشكاوى',
  complaint_reviewer: 'مراجع الشكاوى',
  supervisor: 'مشرف رمز QR',
};
