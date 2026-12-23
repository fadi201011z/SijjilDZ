export const COMPLAINT_SLA_MS = 48 * 60 * 60 * 1000; // 48 hours

export const ADMIN_COMPLAINT_STATUS_OPTIONS = [
  { value: 'received', label: 'تم الاستلام' },
  { value: 'under_review', label: 'قيد الدراسة' },
  { value: 'review_completed', label: 'تمت الدراسة' },
  { value: 'action_taken', label: 'تم اتخاذ الإجراءات' },
  { value: 'pending_information', label: 'بانتظار معلومات' },
  { value: 'rejected', label: 'مرفوضة' },
  { value: 'completed', label: 'مكتملة' },
];
