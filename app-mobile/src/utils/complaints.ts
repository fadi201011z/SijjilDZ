import { COMPLAINT_SLA_MS } from '../constants/complaints';
import type { AdminComplaint, AdminComplaintStatus } from '../types/complaint';
import type { ComplaintRecord, ComplaintStatus, StageKey } from '../types/tracking';

const pad = (value: number) => String(value).padStart(2, '0');

/** Normalizes Arabic/Latin digits and an optional leading # for lookups. */
export function normalizeComplaintId(input: string): string {
  const normalized = input
    .trim()
    .replace(/^#/, '')
    .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
    .replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
    .toUpperCase();

  if (/^\d+$/.test(normalized)) return normalized.padStart(3, '0');
  return normalized;
}

export function isComplaintOverdue(complaint: AdminComplaint, now: number): boolean {
  return complaint.status !== 'completed' && complaint.completedAt === null && now >= complaint.dueAt;
}

export function formatRemaining(ms: number): string {
  const safe = Math.max(0, ms);
  const totalSeconds = Math.floor(safe / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}

export function formatDateTime(timestamp: number): string {
  const date = new Date(timestamp);
  const hours24 = date.getHours();
  const period = hours24 < 12 ? 'ص' : 'م';
  const hours12 = hours24 % 12 || 12;
  return `${date.getFullYear()}/${pad(date.getMonth() + 1)}/${pad(date.getDate())} - ${pad(hours12)}:${pad(date.getMinutes())} ${period}`;
}

export function formatDate(timestamp: number): string {
  const date = new Date(timestamp);
  return `${date.getFullYear()}/${pad(date.getMonth() + 1)}/${pad(date.getDate())}`;
}

export function formatTime(timestamp: number): string {
  const date = new Date(timestamp);
  const hours24 = date.getHours();
  const period = hours24 < 12 ? 'ص' : 'م';
  const hours12 = hours24 % 12 || 12;
  return `${pad(hours12)}:${pad(date.getMinutes())} ${period}`;
}

export function formatRemainingHuman(ms: number): string {
  const safe = Math.max(0, ms);
  const totalMinutes = Math.floor(safe / 60000);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (hours <= 0) return `${minutes} دقيقة`;
  if (minutes <= 0) return `${hours} ساعة`;
  return `${hours} ساعة و ${minutes} دقيقة`;
}

export function deriveComplaintTitle(details: string): string {
  const trimmed = details.trim().slice(0, 60);
  return trimmed.length > 0 ? trimmed : 'شكوى واردة';
}

export function toTrackingRecord(complaint: AdminComplaint): ComplaintRecord {
  const stageKeys: Array<StageKey> = ['received', 'under_review', 'review_completed', 'action_taken'];
  const timestamps = complaint.stageTimestamps as Record<string, number | undefined>;
  const stages = stageKeys.map((key) => ({
    key,
    date: timestamps[key] != null ? new Date(timestamps[key]!).toISOString() : null,
  }));

  return {
    id: complaint.id,
    code: complaint.id,
    status: complaint.status as ComplaintStatus,
    fullName: complaint.fullName,
    submittedAt: new Date(complaint.submittedAt).toISOString(),
    stages,
  };
}
