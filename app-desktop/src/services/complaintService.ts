import { COMPLAINT_SLA_MS } from '../constants/complaints';
import { findActiveQrCodeByCode } from './qrAccessService';
import { mockAdminComplaints, mockComplaints } from '../data/mockComplaints';
import { apiFetch, ApiError } from './apiClient';
import type {
  AdminComplaint,
  AdminComplaintStatus,
  ComplaintChangeEvent,
  ComplaintFilterValue,
  ComplaintFormData,
  ComplaintSortValue,
  NewComplaintInput,
} from '../types/complaint';
import { deriveComplaintTitle, isComplaintOverdue, normalizeComplaintId } from '../utils/complaints';
import { buildStageTimestampPatch, ensureStageTimestamps } from '../utils/complaintStages';

export type SubmitComplaintPayload = {
  qrCodeValue: string;
  form: ComplaintFormData;
};

export type SubmitComplaintResult = {
  referenceId: string;
};

type ApiComplaintResponse = {
  /** يُرجع من مسار التتبع العام (/api/complaints/track/:id) */
  referenceId?: string;
  /** يُرجع من مسار قائمة المسؤول (/api/admin/complaints) */
  id?: string;
  version: number;
  status: string;
  submittedAt: number;
  dueAt: number;
  completedAt: number | null;
  fullName: string;
  details: string;
  phone: string;
  email: string;
  qrCodeValue: string | null;
  qrCodeLabel: string | null;
  isOverdue: boolean;
  stageTimestamps: Record<string, unknown>;
};

export function mapApiComplaint(api: ApiComplaintResponse): AdminComplaint {
  return {
    id: api.referenceId ?? api.id ?? '',
    title: api.fullName ? `${api.fullName} - شكوى` : 'شكوى واردة',
    status: api.status as AdminComplaintStatus,
    submittedAt: api.submittedAt,
    dueAt: api.dueAt,
    completedAt: api.completedAt,
    fullName: api.fullName,
    details: api.details,
    phone: api.phone,
    email: api.email,
    qrCodeValue: api.qrCodeValue,
    qrCodeLabel: api.qrCodeLabel,
    stageTimestamps: api.stageTimestamps,
  };
}

/** Submit a complaint to the backend API. */
export async function apiSubmitComplaint(payload: SubmitComplaintPayload): Promise<SubmitComplaintResult> {
  const result = await apiFetch<{ referenceId: string; status: string; submittedAt: number; dueAt: number; qrCodeValue: string | null; qrCodeLabel: string | null }>(
    '/api/complaints',
    {
      method: 'POST',
      body: {
        fullName: payload.form.fullName.trim(),
        phone: payload.form.phone.trim(),
        email: payload.form.email.trim(),
        details: payload.form.details.trim(),
        ...(payload.qrCodeValue ? { qrCodeValue: payload.qrCodeValue } : {}),
      },
    },
  );
  return { referenceId: result.referenceId };
}

/** Fetch a single complaint by reference ID from the public tracking API. */
export async function apiGetComplaintById(id: string): Promise<AdminComplaint | null> {
  try {
    const result = await apiFetch<ApiComplaintResponse>(`/api/complaints/track/${encodeURIComponent(id)}`);
    return mapApiComplaint(result);
  } catch (err) {
    if (err instanceof ApiError && err.status === 404) return null;
    throw err;
  }
}

/** Fetch all complaints (admin). Requires authentication. */
export async function apiGetComplaints(filter: ComplaintFilterValue = 'all'): Promise<AdminComplaint[]> {
  const result = await apiFetch<{ complaints: ApiComplaintResponse[] }>(
    `/api/admin/complaints?filter=${encodeURIComponent(filter)}`,
  );
  return result.complaints.map(mapApiComplaint);
}

/** Update complaint status (admin). Requires authentication. */
export async function apiUpdateComplaintStatus(
  id: string,
  status: AdminComplaintStatus,
  version?: number,
): Promise<AdminComplaint> {
  const result = await apiFetch<{ complaint: ApiComplaintResponse }>(
    `/api/admin/complaints/${encodeURIComponent(id)}/status`,
    {
      method: 'PATCH',
      body: { status, ...(version !== undefined ? { version } : {}) },
    },
  );
  return mapApiComplaint(result.complaint);
}

/**
 * Shared in-memory complaint store. This is the single seam to replace with a
 * real API + WebSocket/SSE later — the UI never owns its own complaint array.
 */
let complaints: AdminComplaint[] = mockAdminComplaints.map((complaint) =>
  ensureStageTimestamps({ ...complaint }),
);
const listeners = new Set<(list: AdminComplaint[], event: ComplaintChangeEvent) => void>();

function notify(event: ComplaintChangeEvent) {
  const snapshot = [...complaints];
  listeners.forEach((listener) => listener(snapshot, event));
}

export function getComplaints(): AdminComplaint[] {
  return complaints;
}

export function subscribeToComplaints(
  listener: (list: AdminComplaint[], event: ComplaintChangeEvent) => void,
): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function nextComplaintId(): string {
  const used = new Set([
    ...complaints.map((complaint) => complaint.id),
    ...mockComplaints.map((complaint) => complaint.id),
  ]);
  let index = 1;
  while (used.has(String(index).padStart(3, '0'))) index += 1;
  return String(index).padStart(3, '0');
}

export function addComplaint(input: NewComplaintInput): AdminComplaint {
  const now = Date.now();
  const matchedQr = findActiveQrCodeByCode(input.qrCodeValue);
  const record: AdminComplaint = {
    id: nextComplaintId(),
    title: input.title?.trim() || deriveComplaintTitle(input.details ?? ''),
    status: 'received',
    submittedAt: now,
    dueAt: now + COMPLAINT_SLA_MS,
    completedAt: null,
    fullName: input.fullName?.trim() || 'مواطن تجريبي',
    details: input.details?.trim() || '',
    phone: input.phone?.trim() || '',
    email: input.email?.trim() || '',
    qrCodeValue: input.qrCodeValue ?? null,
    qrCodePayload: input.qrCodePayload ?? matchedQr?.code ?? null,
    qrCodeLabel: input.qrCodeLabel ?? matchedQr?.label ?? null,
    stageTimestamps: { received: now },
  };

  complaints = [record, ...complaints];
  notify({ type: 'added', complaintId: record.id });
  return record;
}

export function getComplaintById(id: string): AdminComplaint | undefined {
  const target = normalizeComplaintId(id);
  return complaints.find((complaint) => complaint.id === target);
}

export function updateComplaintStatus(
  id: string,
  status: AdminComplaintStatus,
): AdminComplaint | undefined {
  const updates: AdminComplaint[] = [];
  complaints = complaints.map((complaint) => {
    if (complaint.id !== id) return complaint;
    const stagePatch = buildStageTimestampPatch(complaint, status);
    const next: AdminComplaint = {
      ...complaint,
      status,
      completedAt:
        status === 'completed' || status === 'action_taken' || status === 'rejected'
          ? (complaint.completedAt ?? Date.now())
          : null,
      stageTimestamps: { ...complaint.stageTimestamps, ...stagePatch },
    };
    updates.push(next);
    return next;
  });

  const updated = updates[0];
  if (updated) notify({ type: 'updated', complaintId: id });
  return updated;
}

export function updateComplaint(
  id: string,
  patch: Partial<Pick<AdminComplaint, 'title' | 'details' | 'fullName' | 'phone' | 'email'>>,
): AdminComplaint | undefined {
  const updates: AdminComplaint[] = [];
  complaints = complaints.map((complaint) => {
    if (complaint.id !== id) return complaint;
    const next = { ...complaint, ...patch };
    updates.push(next);
    return next;
  });

  const updated = updates[0];
  if (updated) notify({ type: 'updated', complaintId: id });
  return updated;
}

export function filterComplaints(
  list: AdminComplaint[],
  filter: ComplaintFilterValue,
  now: number = Date.now(),
): AdminComplaint[] {
  if (filter === 'all') return list;
  if (filter === 'overdue') return list.filter((complaint) => isComplaintOverdue(complaint, now));
  return list.filter((complaint) => complaint.status === filter);
}

export function sortComplaints(
  list: AdminComplaint[],
  sort: ComplaintSortValue,
): AdminComplaint[] {
  const sorted = [...list];
  switch (sort) {
    case 'newest':
      return sorted.sort((a, b) => b.submittedAt - a.submittedAt);
    case 'oldest':
      return sorted.sort((a, b) => a.submittedAt - b.submittedAt);
    case 'deadline_nearest':
      return sorted.sort((a, b) => {
        if (a.status === 'completed' || b.status === 'completed') {
          if (a.status === 'completed') return 1;
          if (b.status === 'completed') return -1;
        }
        return a.dueAt - b.dueAt;
      });
    case 'deadline_farthest':
      return sorted.sort((a, b) => {
        if (a.status === 'completed' || b.status === 'completed') {
          if (a.status === 'completed') return 1;
          if (b.status === 'completed') return -1;
        }
        return b.dueAt - a.dueAt;
      });
  }
}

export function searchComplaints(list: AdminComplaint[], query: string): AdminComplaint[] {
  const term = query.trim().toLowerCase();
  if (!term) return list;
  const normalizedTerm = normalizeComplaintId(term);
  return list.filter(
    (complaint) =>
      complaint.title.toLowerCase().includes(term) ||
      complaint.id.toLowerCase().includes(term) ||
      complaint.id === normalizedTerm ||
      complaint.fullName.toLowerCase().includes(term),
  );
}

/**
 * Frontend-only submission. The citizen form and the admin list now write to
 * the same in-memory source, so new demo complaints appear immediately.
 */
export async function submitComplaint(payload: SubmitComplaintPayload): Promise<SubmitComplaintResult> {
  return apiSubmitComplaint(payload);
}

/** Convert an AdminComplaint (from API) to a ComplaintRecord for the tracking UI. */
export function toComplaintRecord(complaint: AdminComplaint): import('../types/tracking').ComplaintRecord {
  const stageKeys: Array<'received' | 'under_review' | 'review_completed' | 'action_taken'> = [
    'received',
    'under_review',
    'review_completed',
    'action_taken',
  ];
  const timestamps = complaint.stageTimestamps as Record<string, number | undefined>;
  const stages = stageKeys.map((key) => ({
    key,
    date: timestamps[key] != null ? new Date(timestamps[key]!).toISOString() : null,
  }));

  return {
    id: complaint.id,
    code: complaint.id,
    status: complaint.status as import('../types/tracking').ComplaintStatus,
    fullName: complaint.fullName,
    submittedAt: new Date(complaint.submittedAt).toISOString(),
    stages,
  };
}
