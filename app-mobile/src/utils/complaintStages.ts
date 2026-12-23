import type { AdminComplaint, AdminComplaintStatus } from '../types/complaint';

export const COMPLAINT_PROGRESS_STAGES = [
  { key: 'received', label: 'تم الاستلام' },
  { key: 'under_review', label: 'قيد الدراسة' },
  { key: 'review_completed', label: 'تمت الدراسة' },
  { key: 'action_taken', label: 'تم اتخاذ الإجراءات' },
];

export function getProgressPercent(status: AdminComplaintStatus): number {
  const stageIndex = {
    received: 0,
    under_review: 1,
    review_completed: 2,
    action_taken: 3,
    pending_information: 1,
    rejected: 3,
    completed: 4,
  }[status] ?? 0;
  return ((stageIndex + 1) / 5) * 100;
}

export function getCurrentStageKey(status: AdminComplaintStatus): 'received' | 'under_review' | 'review_completed' | 'action_taken' {
  const map: Record<AdminComplaintStatus, 'received' | 'under_review' | 'review_completed' | 'action_taken'> = {
    received: 'received',
    under_review: 'under_review',
    review_completed: 'review_completed',
    action_taken: 'action_taken',
    pending_information: 'under_review',
    rejected: 'action_taken',
    completed: 'action_taken',
  };
  return map[status];
}

export function buildStageTimestampPatch(complaint: AdminComplaint, nextStatus: AdminComplaintStatus): Record<string, number> {
  const now = Date.now();
  const patch: Record<string, number> = {};
  if (nextStatus !== complaint.status) {
    patch[nextStatus as string] = now;
  }
  return patch;
}

export function ensureStageTimestamps(complaint: AdminComplaint): AdminComplaint {
  const now = Date.now();
  const timestamps = { ...complaint.stageTimestamps };
  if (!timestamps.received) {
    timestamps.received = complaint.submittedAt;
  }
  return { ...complaint, stageTimestamps: timestamps };
}
