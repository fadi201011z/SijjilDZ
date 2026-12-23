import type {
  AdminComplaintStatus,
  ComplaintFilterValue,
  ComplaintSortValue,
} from '../types/complaint';

/** Default processing deadline: 48 hours from submission. */
export const COMPLAINT_SLA_MS = 48 * 60 * 60 * 1000;

export const COMPLAINT_STATUS_META: Record<
  AdminComplaintStatus,
  { label: string; badgeClass: string; dotClass: string }
> = {
  received: {
    label: 'تم الاستلام',
    badgeClass: 'bg-[#DCEAFF] text-[#063B80] ring-[#BFD8F5]',
    dotClass: 'bg-[#0756AD]',
  },
  under_review: {
    label: 'قيد الدراسة',
    badgeClass: 'bg-[#FFF2DE] text-[#A05F00] ring-[#F5D9A8]',
    dotClass: 'bg-[#EAA13B]',
  },
  review_completed: {
    label: 'تمت الدراسة',
    badgeClass: 'bg-[#E5F6EB] text-[#1E7A3C] ring-[#BFE6CD]',
    dotClass: 'bg-[#269D4D]',
  },
  action_taken: {
    label: 'تم اتخاذ الإجراءات اللازمة',
    badgeClass: 'bg-[#F1ECF9] text-[#60428F] ring-[#D9CDEC]',
    dotClass: 'bg-[#8062B5]',
  },
  pending_information: {
    label: 'بانتظار معلومات إضافية',
    badgeClass: 'bg-[#FFF8DC] text-[#8A6A00] ring-[#F2E3A8]',
    dotClass: 'bg-[#D9A400]',
  },
  rejected: {
    label: 'مرفوضة',
    badgeClass: 'bg-[#FDE9E9] text-[#A12B2B] ring-[#F3CACA]',
    dotClass: 'bg-[#C0392B]',
  },
  completed: {
    label: 'مكتملة',
    badgeClass: 'bg-[#269D4D] text-white ring-[#1E7A3C]',
    dotClass: 'bg-white',
  },
};

export const COMPLAINT_FILTER_OPTIONS: Array<{
  value: ComplaintFilterValue;
  label: string;
}> = [
  { value: 'all', label: 'جميع الشكاوى' },
  { value: 'received', label: COMPLAINT_STATUS_META.received.label },
  { value: 'under_review', label: COMPLAINT_STATUS_META.under_review.label },
  { value: 'review_completed', label: COMPLAINT_STATUS_META.review_completed.label },
  { value: 'action_taken', label: COMPLAINT_STATUS_META.action_taken.label },
  { value: 'pending_information', label: COMPLAINT_STATUS_META.pending_information.label },
  { value: 'overdue', label: 'الشكاوى المتأخرة' },
  { value: 'completed', label: COMPLAINT_STATUS_META.completed.label },
];

export const COMPLAINT_SORT_OPTIONS: Array<{
  value: ComplaintSortValue;
  label: string;
}> = [
  { value: 'newest', label: 'الأحدث أولاً' },
  { value: 'oldest', label: 'الأقدم أولاً' },
  { value: 'deadline_nearest', label: 'الأقرب إلى انتهاء المهلة' },
  { value: 'deadline_farthest', label: 'الأبعد عن انتهاء المهلة' },
];

export const ADMIN_COMPLAINT_STATUS_OPTIONS = (Object.keys(
  COMPLAINT_STATUS_META,
) as AdminComplaintStatus[]).map((value) => ({
  value,
  label: COMPLAINT_STATUS_META[value].label,
}));
