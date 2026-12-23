import { COMPLAINT_SLA_MS } from '../constants/complaints';
import type { AdminComplaint, AdminComplaintStatus, ComplaintStageTimestamps } from '../types/complaint';
import type { ComplaintRecord } from '../types/tracking';
import { COMPLAINT_STAGE_ORDER, getStageIndex } from '../utils/complaintStages';

// Mock data for frontend testing only. Not real complaints.
// Both citizen tracking records and admin records live in this shared module so
// a complaint created from the citizen flow can be consumed by the admin portal.

/**
 * All demo timestamps share one epoch. Keeping it in sessionStorage means a
 * refresh recalculates the remaining time from stored timestamps instead of
 * restarting the demo countdown. No personal data is stored.
 */
const DEMO_EPOCH_KEY = 'sajjalek.demo.complaints.epoch';

function getDemoEpoch(): number {
  try {
    const stored = Number(sessionStorage.getItem(DEMO_EPOCH_KEY));
    if (Number.isFinite(stored) && stored > 0) return stored;
    const now = Date.now();
    sessionStorage.setItem(DEMO_EPOCH_KEY, String(now));
    return now;
  } catch {
    return Date.now();
  }
}

const DEMO_EPOCH = getDemoEpoch();

function buildDemoStageTimestamps(
  submittedAt: number,
  status: AdminComplaintStatus,
): ComplaintStageTimestamps {
  const index = getStageIndex(status);
  const offsets: Record<(typeof COMPLAINT_STAGE_ORDER)[number], number> = {
    received: 0,
    under_review: 2 * 60 * 60 * 1000,
    review_completed: 6 * 60 * 60 * 1000,
    action_taken: 10 * 60 * 60 * 1000,
  };

  const stamps: ComplaintStageTimestamps = {};
  for (let i = 0; i <= index; i += 1) {
    const key = COMPLAINT_STAGE_ORDER[i];
    stamps[key] = submittedAt + offsets[key];
  }
  return stamps;
}

function adminDemoRecord(
  id: string,
  title: string,
  status: AdminComplaintStatus,
  ageMs: number,
  details: string,
): AdminComplaint {
  const submittedAt = DEMO_EPOCH - ageMs;
  return {
    id,
    title,
    status,
    submittedAt,
    dueAt: submittedAt + COMPLAINT_SLA_MS,
    completedAt: status === 'completed' || status === 'action_taken' ? submittedAt + 10 * 60 * 60 * 1000 : null,
    fullName: 'مستخدم تجريبي',
    details,
    phone: '0550 00 00 00',
    email: '',
    qrCodeValue: null,
    stageTimestamps: buildDemoStageTimestamps(submittedAt, status),
  };
}

/**
 * Admin-side demo complaints. The first one starts at 47:59:12 remaining,
 * matching the reference design while still being derived from timestamps.
 */
export const mockAdminComplaints: AdminComplaint[] = [
  adminDemoRecord(
    '001',
    'طلب تحسين خدمات البلدية',
    'received',
    48_000,
    'أرجو تحسين مستوى الخدمات البلدية في الحي وتسريع معالجة الطلبات.',
  ),
  adminDemoRecord(
    '002',
    'مشكلة في شهادة السكن',
    'under_review',
    3 * 60 * 60 * 1000,
    'توجد مشكلة في بيانات شهادة السكن الصادرة حديثاً وتحتاج إلى تصحيح.',
  ),
  adminDemoRecord(
    '003',
    'اقتراح إنشاء مكتبة عامة',
    'review_completed',
    8 * 60 * 60 * 1000,
    'اقتراح إنشاء مكتبة عامة في المنطقة لتشجيع القراءة لدى الأطفال.',
  ),
  adminDemoRecord(
    '004',
    'طلب إصلاح الإنارة العمومية',
    'action_taken',
    14 * 60 * 60 * 1000,
    'بعض أعمدة الإنارة العمومية لا تعمل في الشارع الرئيسي.',
  ),
  // Deliberately past its 48h deadline to exercise the overdue state/filter.
  adminDemoRecord(
    '005',
    'استفسار حول الوثائق الإدارية',
    'received',
    50 * 60 * 60 * 1000,
    'استفسار عن المستندات المطلوبة لإتمام المعاملة الإدارية.',
  ),
];

export const mockComplaints: ComplaintRecord[] = [
  {
    id: '001',
    code: '001',
    status: 'completed',
    fullName: 'مستخدم تجريبي',
    submittedAt: '2026-04-01',
    stages: [
      { key: 'received', date: '2026/04/01 - 09:30 ص' },
      { key: 'under_review', date: '2026/04/02 - 11:15 ص' },
      { key: 'review_completed', date: '2026/04/03 - 02:45 م' },
      { key: 'action_taken', date: '2026/04/05 - 10:00 ص', note: 'دون ملاحظات' },
    ],
  },
  {
    id: '002',
    code: '002',
    status: 'received',
    fullName: 'مستخدم تجريبي',
    submittedAt: '2026-04-10',
    stages: [
      { key: 'received', date: '2026/04/10 - 08:20 ص' },
      { key: 'under_review', date: null },
      { key: 'review_completed', date: null },
      { key: 'action_taken', date: null },
    ],
  },
  {
    id: '003',
    code: '003',
    status: 'under_review',
    fullName: 'مستخدم تجريبي',
    submittedAt: '2026-04-08',
    stages: [
      { key: 'received', date: '2026/04/08 - 10:00 ص' },
      { key: 'under_review', date: '2026/04/09 - 01:30 م' },
      { key: 'review_completed', date: null },
      { key: 'action_taken', date: null },
    ],
  },
  {
    id: '004',
    code: '004',
    status: 'review_completed',
    fullName: 'مستخدم تجريبي',
    submittedAt: '2026-04-06',
    stages: [
      { key: 'received', date: '2026/04/06 - 09:10 ص' },
      { key: 'under_review', date: '2026/04/07 - 11:00 ص' },
      { key: 'review_completed', date: '2026/04/09 - 03:20 م' },
      { key: 'action_taken', date: null },
    ],
  },
  {
    id: '005',
    code: '005',
    status: 'pending_information',
    fullName: 'مستخدم تجريبي',
    submittedAt: '2026-04-07',
    stages: [
      { key: 'received', date: '2026/04/07 - 09:45 ص' },
      { key: 'under_review', date: '2026/04/08 - 12:00 م' },
      { key: 'review_completed', date: null },
      { key: 'action_taken', date: null, note: 'بانتظار معلومات إضافية' },
    ],
  },
  {
    id: '006',
    code: '006',
    status: 'rejected',
    fullName: 'مستخدم تجريبي',
    submittedAt: '2026-04-04',
    stages: [
      { key: 'received', date: '2026/04/04 - 09:00 ص' },
      { key: 'under_review', date: '2026/04/05 - 10:30 ص' },
      { key: 'review_completed', date: '2026/04/06 - 01:00 م' },
      { key: 'action_taken', date: '2026/04/06 - 04:00 م', note: 'تم رفض الشكوى لعدم اكتمال البيانات' },
    ],
  },
];
