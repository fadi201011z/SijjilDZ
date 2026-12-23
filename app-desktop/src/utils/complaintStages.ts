import type { AdminComplaint, AdminComplaintStatus, ComplaintStageKey } from '../types/complaint';

export const COMPLAINT_STAGE_ORDER: ComplaintStageKey[] = [
  'received',
  'under_review',
  'review_completed',
  'action_taken',
];

export function getStageIndex(status: AdminComplaintStatus): number {
  switch (status) {
    case 'received':
      return 0;
    case 'under_review':
    case 'pending_information':
      return 1;
    case 'review_completed':
      return 2;
    case 'action_taken':
    case 'rejected':
    case 'completed':
      return 3;
  }
}

export function isTerminalStatus(status: AdminComplaintStatus): boolean {
  return status === 'action_taken' || status === 'completed' || status === 'rejected';
}

export function getCurrentStageKey(status: AdminComplaintStatus): ComplaintStageKey {
  return COMPLAINT_STAGE_ORDER[getStageIndex(status)];
}

export function getProgressPercent(status: AdminComplaintStatus): number {
  if (isTerminalStatus(status)) return 100;
  const index = getStageIndex(status);
  return (index / (COMPLAINT_STAGE_ORDER.length - 1)) * 100;
}

export function getStageState(
  stageIndex: number,
  status: AdminComplaintStatus,
): 'completed' | 'current' | 'pending' {
  const currentIndex = getStageIndex(status);
  if (isTerminalStatus(status)) {
    return stageIndex <= currentIndex ? 'completed' : 'pending';
  }
  if (stageIndex < currentIndex) return 'completed';
  if (stageIndex === currentIndex) return 'current';
  return 'pending';
}

export function ensureStageTimestamps(complaint: AdminComplaint): AdminComplaint {
  const currentIndex = getStageIndex(complaint.status);
  const stamps = { ...complaint.stageTimestamps };
  const base = complaint.submittedAt;

  const defaults: Record<ComplaintStageKey, number> = {
    received: base,
    under_review: base + 2 * 60 * 60 * 1000,
    review_completed: base + 6 * 60 * 60 * 1000,
    action_taken: complaint.completedAt ?? base + 10 * 60 * 60 * 1000,
  };

  for (let i = 0; i < COMPLAINT_STAGE_ORDER.length; i += 1) {
    const key = COMPLAINT_STAGE_ORDER[i];
    const reached = isTerminalStatus(complaint.status) ? i <= currentIndex : i < currentIndex;
    if (reached && stamps[key] == null) {
      stamps[key] = defaults[key];
    }
    // Current (non-terminal) stage gets a start timestamp.
    if (!isTerminalStatus(complaint.status) && i === currentIndex && stamps[key] == null) {
      stamps[key] = defaults[key];
    }
  }

  if (stamps.received == null) stamps.received = base;
  return { ...complaint, stageTimestamps: stamps };
}

export function buildStageTimestampPatch(
  previous: AdminComplaint,
  nextStatus: AdminComplaintStatus,
): Partial<Record<ComplaintStageKey, number>> {
  const now = Date.now();
  const nextIndex = getStageIndex(nextStatus);
  const patch: Partial<Record<ComplaintStageKey, number>> = {};

  for (let i = 0; i <= nextIndex; i += 1) {
    const key = COMPLAINT_STAGE_ORDER[i];
    if (previous.stageTimestamps[key] == null) {
      // Preserve a sensible order for skipped stages, but mark the reached/current one as now.
      patch[key] = i === nextIndex ? now : previous.submittedAt + (i + 1) * 60 * 60 * 1000;
    }
  }
  if (patch.received == null && previous.stageTimestamps.received == null) {
    patch.received = previous.submittedAt;
  }
  return patch;
}

export const COMPLAINT_STAGE_META: Record<ComplaintStageKey, {
  title: string;
  description: string;
  currentTitle: string;
  currentDescription: string;
}> = {
  received: {
    title: 'تم الاستلام',
    description: 'تم استلام الشكوى وتسجيلها في النظام.',
    currentTitle: 'تم استلام الشكوى',
    currentDescription: 'تم استلام الشكوى وتسجيلها في النظام، وستنتقل إلى مرحلة الدراسة.',
  },
  under_review: {
    title: 'قيد الدراسة',
    description: 'تتم مراجعة الشكوى ودراسة تفاصيلها.',
    currentTitle: 'الشكوى قيد الدراسة',
    currentDescription: 'يتم حالياً مراجعة تفاصيل الشكوى والتحقق من المعلومات المقدمة تمهيداً لاتخاذ الإجراءات اللازمة.',
  },
  review_completed: {
    title: 'تمت الدراسة',
    description: 'اكتملت مراجعة الشكوى ودراسة محتواها.',
    currentTitle: 'تمت دراسة الشكوى',
    currentDescription: 'اكتملت مراجعة الشكوى ودراسة محتواها، ويجري الاستعداد لاتخاذ الإجراءات اللازمة.',
  },
  action_taken: {
    title: 'تم اتخاذ الإجراءات اللازمة',
    description: 'تم اتخاذ الإجراءات المطلوبة لمعالجة الشكوى.',
    currentTitle: 'تم اتخاذ الإجراءات اللازمة',
    currentDescription: 'تم اتخاذ الإجراءات المطلوبة بشأن الشكوى. يمكن متابعة النتيجة من حالة الشكوى وتفاصيل المعالجة.',
  },
};
