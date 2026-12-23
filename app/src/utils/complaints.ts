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
  return `${hours} ساعة و${minutes} دقيقة`;
}

export function deriveComplaintTitle(details: string): string {
  const firstLine = details
    .split('\n')
    .map((line) => line.trim())
    .find(Boolean);
  if (!firstLine) return 'شكوى جديدة';
  return firstLine.length > 60 ? `${firstLine.slice(0, 60)}...` : firstLine;
}

/** Maps admin-only statuses onto the citizen tracking status union. */
function toTrackingStatus(status: AdminComplaintStatus): ComplaintStatus {
  if (status === 'action_taken') return 'review_completed';
  return status;
}

/** Bridges the shared demo record into the citizen tracking shape. */
export function toTrackingRecord(complaint: AdminComplaint): ComplaintRecord {
  const status = toTrackingStatus(complaint.status);
  const received = formatDateTime(complaint.submittedAt);
  const stageDate = (hoursAfterSubmission: number) =>
    formatDateTime(complaint.submittedAt + hoursAfterSubmission * 60 * 60 * 1000);

  const reached = {
    received: true,
    under_review: ['under_review', 'review_completed', 'action_taken', 'completed'].includes(
      complaint.status,
    ),
    review_completed: ['review_completed', 'action_taken', 'completed'].includes(complaint.status),
    action_taken: ['action_taken', 'completed'].includes(complaint.status),
  } satisfies Record<StageKey, boolean>;

  const dates: Record<StageKey, string | null> = {
    received,
    under_review: reached.under_review ? stageDate(4) : null,
    review_completed: reached.review_completed ? stageDate(12) : null,
    action_taken: reached.action_taken
      ? formatDateTime(complaint.completedAt ?? complaint.submittedAt + COMPLAINT_SLA_MS / 2)
      : null,
  };

  return {
    id: complaint.id,
    code: complaint.id,
    status,
    fullName: complaint.fullName,
    submittedAt: new Date(complaint.submittedAt).toISOString().slice(0, 10),
    stages: (['received', 'under_review', 'review_completed', 'action_taken'] as StageKey[]).map(
      (key) => ({ key, date: dates[key] }),
    ),
  };
}
