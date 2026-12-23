import type { ComplaintRecord } from '../types/tracking';
import { toTrackingRecord } from '../utils/complaints';
import { apiGetComplaintById } from './complaintService';

const UUID_RE = /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/;
const SHORT_ID_RE = /^[A-Z0-9]{5}$/;

export type TrackLookupResult =
  | { ok: true; complaint: ComplaintRecord }
  | { ok: false; reason: 'not_found' | 'invalid' };

export function normalizeComplaintCode(input: string): string {
  return input.trim().replace(/\s+/g, '').replace(/^#/, '').toUpperCase();
}

export function isValidComplaintCode(input: string): boolean {
  const normalized = normalizeComplaintCode(input);
  return UUID_RE.test(normalized) || SHORT_ID_RE.test(normalized);
}

export async function findComplaintByCode(input: string): Promise<TrackLookupResult> {
  const normalized = normalizeComplaintCode(input);
  if (!normalized || !isValidComplaintCode(normalized)) {
    return { ok: false, reason: 'invalid' };
  }

  const complaint = await apiGetComplaintById(normalized);
  if (complaint) return { ok: true, complaint: toTrackingRecord(complaint) };

  return { ok: false, reason: 'not_found' };
}

export async function getComplaintById(id: string): Promise<ComplaintRecord | null> {
  const normalized = normalizeComplaintCode(id);
  const complaint = await apiGetComplaintById(normalized);
  return complaint ? toTrackingRecord(complaint) : null;
}
