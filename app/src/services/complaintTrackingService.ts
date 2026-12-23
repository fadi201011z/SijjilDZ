import { mockComplaints } from '../data/mockComplaints';
import type { ComplaintRecord } from '../types/tracking';
import { toTrackingRecord } from '../utils/complaints';
import { getComplaintById as getAdminComplaintById } from './complaintService';

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export type TrackLookupResult =
  | { ok: true; complaint: ComplaintRecord }
  | { ok: false; reason: 'not_found' | 'invalid' };

/** معرف الشكوى القصير: 5 أحرف وأرقام إنجليزية (مثال: X7K2M) */
const COMPLAINT_ID_RE = /^[A-Z0-9]{5}$/;

export function normalizeComplaintCode(input: string): string {
  return input.trim().replace(/\s+/g, '').replace(/^#/, '').toUpperCase();
}

export function isValidComplaintCode(input: string): boolean {
  const normalized = normalizeComplaintCode(input);
  return COMPLAINT_ID_RE.test(normalized);
}

export async function findComplaintByCode(input: string): Promise<TrackLookupResult> {
  await delay(900);

  const normalized = normalizeComplaintCode(input);
  if (!normalized || !isValidComplaintCode(normalized)) {
    return { ok: false, reason: 'invalid' };
  }

  const complaint = mockComplaints.find((c) => {
    const code = normalizeComplaintCode(c.code);
    const id = normalizeComplaintCode(c.id);
    return code.toLowerCase() === normalized.toLowerCase() || id.toLowerCase() === normalized.toLowerCase();
  });

  if (complaint) return { ok: true, complaint };

  // Complaints submitted from the citizen flow live in the shared admin store.
  const adminComplaint = getAdminComplaintById(normalized);
  if (adminComplaint) return { ok: true, complaint: toTrackingRecord(adminComplaint) };

  return { ok: false, reason: 'not_found' };
}

export async function getComplaintById(id: string): Promise<ComplaintRecord | null> {
  await delay(300);
  const normalized = normalizeComplaintCode(id);
  const staticMatch = mockComplaints.find(
    (c) => normalizeComplaintCode(c.id).toLowerCase() === normalized.toLowerCase() || normalizeComplaintCode(c.code).toLowerCase() === normalized.toLowerCase(),
  );
  if (staticMatch) return staticMatch;

  const adminComplaint = getAdminComplaintById(normalized);
  return adminComplaint ? toTrackingRecord(adminComplaint) : null;
}
