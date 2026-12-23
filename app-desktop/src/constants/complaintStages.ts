import type { LucideIcon } from 'lucide-react';
import { BadgeCheck, CheckCircle, Inbox, Search } from 'lucide-react';
import type { ComplaintStageKey } from '../types/complaint';

export type ComplaintProgressStageMeta = {
  key: ComplaintStageKey;
  title: string;
  description: string;
  icon: LucideIcon;
  currentTitle: string;
  currentDescription: string;
};

export const COMPLAINT_PROGRESS_STAGES: ComplaintProgressStageMeta[] = [
  {
    key: 'received',
    title: 'تم الاستلام',
    description: 'تم استلام الشكوى وتسجيلها في النظام.',
    icon: Inbox,
    currentTitle: 'تم استلام الشكوى',
    currentDescription: 'تم استلام الشكوى وتسجيلها في النظام، وستنتقل إلى مرحلة الدراسة.',
  },
  {
    key: 'under_review',
    title: 'قيد الدراسة',
    description: 'تتم مراجعة الشكوى ودراسة تفاصيلها.',
    icon: Search,
    currentTitle: 'الشكوى قيد الدراسة',
    currentDescription:
      'يتم حالياً مراجعة تفاصيل الشكوى والتحقق من المعلومات المقدمة تمهيداً لاتخاذ الإجراءات اللازمة.',
  },
  {
    key: 'review_completed',
    title: 'تمت الدراسة',
    description: 'اكتملت مراجعة الشكوى ودراسة محتواها.',
    icon: CheckCircle,
    currentTitle: 'تمت دراسة الشكوى',
    currentDescription: 'اكتملت مراجعة الشكوى ودراسة محتواها، ويجري الاستعداد لاتخاذ الإجراءات اللازمة.',
  },
  {
    key: 'action_taken',
    title: 'تم اتخاذ الإجراءات اللازمة',
    description: 'تم اتخاذ الإجراءات المطلوبة لمعالجة الشكوى.',
    icon: BadgeCheck,
    currentTitle: 'تم اتخاذ الإجراءات اللازمة',
    currentDescription:
      'تم اتخاذ الإجراءات المطلوبة بشأن الشكوى. يمكن متابعة النتيجة من حالة الشكوى وتفاصيل المعالجة.',
  },
];
