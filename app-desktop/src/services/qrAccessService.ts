import type { EmployeeRole, QrAccessCode, QrAccessStatus, QrEmployee } from '../types/qrAccess';
import { ApiError, apiFetch } from './apiClient';
import { sanitizeQrPayload } from '../utils/qrCodeGenerator';

/**
 * Client for the admin QR directory API (Fastify backend).
 * Keeps an in-memory snapshot for `useSyncExternalStore`; every mutation is a
 * real HTTP call and the snapshot is refreshed from the server afterwards.
 * No passwords are ever stored or returned here — the server shows the
 * generated password exactly once at creation time.
 */

type QrCodeInput = {
  label: string;
  department?: string;
  notes?: string;
  customCode?: string;
  status?: QrAccessStatus;
};

type EmployeeInput = {
  qrCodeId: string;
  fullName: string;
  email: string;
  password: string;
  role: EmployeeRole;
  active?: boolean;
};

type EmployeePatch = Partial<
  Pick<QrEmployee, 'fullName' | 'email' | 'role' | 'active'> & { newPassword?: string }
>;

type QrCodeApiDto = {
  id: string;
  code: string;
  label: string;
  department: string;
  notes: string;
  status: QrAccessStatus;
  createdAt: number;
  employeeCount: number;
};

type EmployeeApiDto = {
  id: string;
  qrCodeId: string;
  fullName: string;
  email: string;
  role: EmployeeRole;
  active: boolean;
  createdAt: number;
};

type DirectoryApiDto = { qrCodes: QrCodeApiDto[]; employees: EmployeeApiDto[] };

let snapshot: { qrCodes: QrAccessCode[]; employees: QrEmployee[] } = {
  qrCodes: [],
  employees: [],
};
const listeners = new Set<() => void>();

function setSnapshot(next: { qrCodes: QrAccessCode[]; employees: QrEmployee[] }) {
  snapshot = next;
  listeners.forEach((listener) => listener());
}

export function getQrAccessDirectory() {
  return snapshot;
}

export function subscribeToQrAccessDirectory(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** Loads the full directory from the API and refreshes the snapshot. */
export async function loadQrAccessDirectory(): Promise<void> {
  const data = await apiFetch<DirectoryApiDto>('/api/admin/directory');
  setSnapshot({
    qrCodes: data.qrCodes.map(toQrAccessCode),
    employees: data.employees.map(toQrEmployee),
  });
}

function toQrAccessCode(dto: QrCodeApiDto): QrAccessCode {
  return {
    id: dto.id,
    code: dto.code,
    label: dto.label,
    department: dto.department,
    notes: dto.notes,
    status: dto.status,
    createdAt: dto.createdAt,
  };
}

function toQrEmployee(dto: EmployeeApiDto): QrEmployee {
  return {
    id: dto.id,
    qrCodeId: dto.qrCodeId,
    fullName: dto.fullName,
    email: dto.email,
    role: dto.role,
    active: dto.active,
    createdAt: dto.createdAt,
  };
}

function assertLoaded() {
  if (snapshot.qrCodes.length === 0 && snapshot.employees.length === 0) {
    throw new ApiError(0, 'NOT_SYNCED', 'لم يتم تحميل قائمة أكواد QR بعد.');
  }
}

export async function createQrCode(input: QrCodeInput): Promise<QrAccessCode> {
  const result = await apiFetch<{ qrCode: QrCodeApiDto }>('/api/admin/qr-codes', {
    method: 'POST',
    body: {
      label: input.label,
      department: input.department ?? '',
      notes: input.notes ?? '',
      status: input.status ?? 'active',
      ...(input.customCode ? { code: sanitizeQrPayload(input.customCode) } : {}),
    },
  });
  await loadQrAccessDirectory();
  return toQrAccessCode(result.qrCode);
}

export async function updateQrCode(
  id: string,
  patch: Partial<Pick<QrAccessCode, 'label' | 'department' | 'notes' | 'status'>> & { code?: string },
): Promise<QrAccessCode> {
  const result = await apiFetch<{ qrCode: QrCodeApiDto }>(`/api/admin/qr-codes/${id}`, {
    method: 'PATCH',
    body: patch,
  });
  await loadQrAccessDirectory();
  return toQrAccessCode(result.qrCode);
}

export async function deleteQrCode(id: string): Promise<void> {
  await apiFetch(`/api/admin/qr-codes/${id}`, { method: 'DELETE' });
  await loadQrAccessDirectory();
}

export async function createEmployee(
  input: EmployeeInput,
): Promise<{ employee: QrEmployee; initialPassword: string }> {
  const result = await apiFetch<{ employee: EmployeeApiDto; initialPassword: string }>(
    `/api/admin/qr-codes/${input.qrCodeId}/employees`,
    {
      method: 'POST',
      body: {
        fullName: input.fullName,
        email: input.email,
        password: input.password,
        role: input.role,
        active: input.active ?? true,
      },
    },
  );
  await loadQrAccessDirectory();
  return { employee: toQrEmployee(result.employee), initialPassword: result.initialPassword };
}

export async function updateEmployee(id: string, patch: EmployeePatch): Promise<QrEmployee> {
  const result = await apiFetch<{ employee: EmployeeApiDto }>(`/api/admin/employees/${id}`, {
    method: 'PATCH',
    body: {
      ...(patch.fullName !== undefined ? { fullName: patch.fullName } : {}),
      ...(patch.email !== undefined ? { email: patch.email } : {}),
      ...(patch.role !== undefined ? { role: patch.role } : {}),
      ...(patch.active !== undefined ? { active: patch.active } : {}),
      ...(patch.newPassword ? { password: patch.newPassword } : {}),
    },
  });
  await loadQrAccessDirectory();
  return toQrEmployee(result.employee);
}

export async function deleteEmployee(id: string): Promise<void> {
  await apiFetch(`/api/admin/employees/${id}`, { method: 'DELETE' });
  await loadQrAccessDirectory();
}

/**
 * Resolves a scanned QR payload against the public lookup endpoint.
 * Results are cached so the complaint submission can match synchronously.
 */
export async function fetchQrCodeByCode(
  rawCode: string | null | undefined,
): Promise<{ code: string; label: string } | undefined> {
  if (!rawCode) return undefined;
  const target = sanitizeQrPayload(rawCode);
  if (!target) return undefined;
  try {
    const result = await apiFetch<{
      found: boolean;
      status?: QrAccessStatus;
      label?: string;
    }>(`/api/public/qr-codes/${encodeURIComponent(target)}`);
    if (!result.found) return undefined;
    return { code: target, label: result.label ?? '' };
  } catch {
    return undefined;
  }
}

/** Synchronous cache-based lookup used while submitting a complaint. */
export function findActiveQrCodeByCode(
  rawCode: string | null | undefined,
): { code: string; label: string } | undefined {
  if (!rawCode) return undefined;
  const target = sanitizeQrPayload(rawCode);
  if (!target) return undefined;
  const cached = snapshot.qrCodes.find(
    (q) => q.code.toUpperCase() === target && q.status === 'active',
  );
  return cached ? { code: cached.code, label: cached.label } : undefined;
}

export function findEmployeeById(id: string): QrEmployee | undefined {
  assertLoaded();
  return snapshot.employees.find((e) => e.id === id);
}
