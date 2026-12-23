import type { ComplaintRecord, ComplaintStage, StageKey, StageState } from '../types/tracking';

export const STAGE_ORDER: StageKey[] = [
  'received',
  'under_review',
  'review_completed',
  'action_taken',
];

export const STAGE_LABELS: Record<StageKey, string> = {
  received: 'تم الاستلام',
  under_review: 'قيد الدراسة',
  review_completed: 'تمت الدراسة',
  action_taken: 'تم اتخاذ الإجراءات اللازمة',
};

export const STATUS_TO_CURRENT_STAGE_INDEX: Record<string, number> = {
  received: 0,
  under_review: 1,
  review_completed: 2,
  action_taken: 3,
  completed: 3,
  rejected: 3,
  pending_information: 1,
};

export function buildTimelineStages(complaint: ComplaintRecord): ComplaintStage[] {
  const currentIndex = STATUS_TO_CURRENT_STAGE_INDEX[complaint.status] ?? 0;
  const isRejected = complaint.status === 'rejected';
  const isPendingInfo = complaint.status === 'pending_information';

  return STAGE_ORDER.map((key, index) => {
    const raw = complaint.stages.find((s) => s.key === key);
    let state: StageState;
    if (index < currentIndex) state = 'completed';
    else if (index === currentIndex) state = 'current';
    else state = 'upcoming';

    if (complaint.status === 'completed' && index === currentIndex) {
      state = 'completed';
    }

    const note = raw?.note;
    return {
      key,
      label: STAGE_LABELS[key],
      date: raw?.date ?? null,
      note:
        key === 'action_taken'
          ? isRejected
            ? (note ?? 'تم رفض الشكوى')
            : isPendingInfo
              ? (note ?? 'بانتظار معلومات إضافية')
              : (note ?? (complaint.status === 'completed' ? 'دون ملاحظات' : undefined))
          : note,
      state,
    };
  });
}

export function getStatusMessage(status: ComplaintRecord['status']): { title: string; tone: 'blue' | 'green' | 'amber' | 'red' } {
  switch (status) {
    case 'received':
      return { title: 'تم استلام شكواك وسيتم دراستها قريباً.', tone: 'blue' };
    case 'under_review':
      return { title: 'الشكوى قيد المعالجة حالياً', tone: 'blue' };
    case 'review_completed':
      return { title: 'تمت دراسة الشكوى، وبانتظار اتخاذ الإجراء المناسب.', tone: 'blue' };
    case 'completed':
      return { title: 'تمت معالجة شكواك بنجاح', tone: 'green' };
    case 'rejected':
      return { title: 'تم رفض الشكوى بعد الدراسة.', tone: 'red' };
    case 'pending_information':
      return { title: 'الشكوى بانتظار معلومات إضافية منك.', tone: 'amber' };
    default:
      return { title: 'الشكوى قيد المعالجة حالياً', tone: 'blue' };
  }
}
