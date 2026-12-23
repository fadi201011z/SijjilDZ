import { apiFetch, ApiError } from './apiClient';
import type {
  AdminComplaint,
  AdminComplaintStatus,
  ComplaintFilterValue,
  ComplaintFormData,
  ComplaintSortValue,
  NewComplaintInput,
} from '../types/complaint';
import { isComplaintOverdue, normalizeComplaintId } from '../utils/complaints';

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

/** Submit a complaint to the backend API. */
export async function submitComplaint(payload: SubmitComplaintPayload): Promise<SubmitComplaintResult> {
  return apiSubmitComplaint(payload);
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
  return sorted;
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

export function getComplaintById(id: string): AdminComplaint | undefined {
  return undefined;
}
