import {
  ArrowRight,
  CalendarClock,
  AlertCircle,
  Clock3,
  FileText,
  Hash,
  Mail,
  Phone,
  Printer,
  Send,
  Undo2,
  User,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ComplaintInfoCard } from '../../components/complaints/ComplaintInfoCard';
import { ComplaintProgressTracker } from '../../components/complaints/ComplaintProgressTracker';
import { CurrentComplaintStage } from '../../components/complaints/CurrentComplaintStage';
import { ADMIN_COMPLAINT_STATUS_OPTIONS } from '../../constants/complaints';
import { routes } from '../../constants/routes';
import {
  apiGetComplaintById,
  apiUpdateComplaintStatus,
} from '../../services/complaintService';
import { addReport } from '../../services/reportService';
import type { AdminComplaint, AdminComplaintStatus } from '../../types/complaint';
import { formatDateTime, normalizeComplaintId } from '../../utils/complaints';

export function AdminComplaintDetailsPage() {
  const { complaintId } = useParams<{ complaintId: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const rawId = complaintId ?? searchParams.get('id');
  const id = rawId ? normalizeComplaintId(rawId) : null;
  const [complaint, setComplaint] = useState<AdminComplaint | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);
  const autoAdvancedRef = useRef<string | null>(null);
  const previousStatusRef = useRef<AdminComplaintStatus | null>(null);
  const reportTextareaRef = useRef<HTMLTextAreaElement | null>(null);
  const [isReportOpen, setIsReportOpen] = useState(false);
  const [reportText, setReportText] = useState('');
  const [reportOutcome, setReportOutcome] = useState<'accepted' | 'rejected'>('accepted');

  const complaintIdValue = complaint?.id;
  const complaintStatus = complaint?.status;

  useEffect(() => {
    let mounted = true;
    setIsLoading(true);
    setComplaint(undefined);
    (async () => {
      if (!id) {
        if (mounted) setIsLoading(false);
        return;
      }
      try {
        const found = await apiGetComplaintById(id);
        if (!mounted) return;
        setComplaint(found ?? undefined);
      } catch {
        if (!mounted) return;
        setComplaint(undefined);
      } finally {
        if (mounted) setIsLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [id]);

  useEffect(() => {
    if (!complaintIdValue || complaintStatus !== 'received') return;
    if (autoAdvancedRef.current === complaintIdValue) return;

    const timer = window.setTimeout(async () => {
      autoAdvancedRef.current = complaintIdValue;
      try {
        const latest = await apiGetComplaintById(complaintIdValue);
        if (latest && latest.status === 'received') {
          await apiUpdateComplaintStatus(complaintIdValue, 'under_review');
          const refreshed = await apiGetComplaintById(complaintIdValue);
          if (refreshed) setComplaint(refreshed);
        }
      } catch {
        // ignore auto-advance errors
      }
    }, 5000);
    return () => window.clearTimeout(timer);
  }, [complaintIdValue, complaintStatus]);

  useEffect(() => {
    if (!isReportOpen) return;
    const t = window.setTimeout(() => reportTextareaRef.current?.focus(), 120);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleCancelReport();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isReportOpen]);

  const handleReportClick = async () => {
    if (!complaint) return;
    setReportOutcome(complaint.status === 'rejected' ? 'rejected' : 'accepted');
    if (
      complaint.status === 'received' ||
      complaint.status === 'under_review' ||
      complaint.status === 'pending_information'
    ) {
      previousStatusRef.current = complaint.status;
      await apiUpdateComplaintStatus(complaint.id, 'review_completed');
      const refreshed = await apiGetComplaintById(complaint.id);
      if (refreshed) setComplaint(refreshed);
    } else {
      previousStatusRef.current = null;
    }
    setIsReportOpen(true);
  };

  const handleCancelReport = async () => {
    if (complaint && previousStatusRef.current) {
      await apiUpdateComplaintStatus(complaint.id, previousStatusRef.current);
      previousStatusRef.current = null;
      const refreshed = await apiGetComplaintById(complaint.id);
      if (refreshed) setComplaint(refreshed);
    }
    setIsReportOpen(false);
  };

  const handleSendReport = async () => {
    if (!complaint) return;
    const text = reportText.trim();
    if (!text) return;

    const outcome = reportOutcome;

    const report = addReport({
      complaintId: complaint.id,
      complaintTitle: complaint.title,
      complaintSubmittedAt: complaint.submittedAt,
      complaintDetails: complaint.details,
      reportText: text,
      authorName: 'مسؤول النظام',
      outcome,
    });

    await apiUpdateComplaintStatus(
      complaint.id,
      outcome === 'rejected' ? 'rejected' : 'action_taken',
    );
    previousStatusRef.current = null;
    setReportText('');
    setIsReportOpen(false);
    const refreshed = await apiGetComplaintById(complaint.id);
    if (refreshed) setComplaint(refreshed);
    navigate(`${routes.adminReports}/${report.id}`);
  };

  if (isLoading) {
    return (
      <div dir="rtl" className="mx-auto w-full max-w-[1240px] content-fade-in" aria-busy="true" aria-label="جاري تحميل تفاصيل الشكوى">
        <div className="skeleton-breathe space-y-3">
          <div className="flex items-center gap-3">
            <div className="h-9 w-28 rounded-[10px] bg-[#DCE8F6]" />
            <div className="h-6 w-40 rounded-[8px] bg-[#E4EEF9]" />
          </div>
          <div className="rounded-[18px] border border-[#D5E4F8] bg-white p-5 shadow-[0_10px_28px_rgba(7,86,173,0.05)]">
            <div className="h-5 w-48 rounded-full bg-[#E4EEF9]" />
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <div className="h-16 rounded-[12px] bg-[#F1F6FC]" />
              <div className="h-16 rounded-[12px] bg-[#F1F6FC]" />
              <div className="h-16 rounded-[12px] bg-[#F1F6FC]" />
            </div>
          </div>
          <div className="grid gap-3 xl:grid-cols-[1.35fr_0.65fr]">
            <div className="h-56 rounded-[18px] border border-[#D5E4F8] bg-white" />
            <div className="h-56 rounded-[18px] border border-[#D5E4F8] bg-white" />
          </div>
        </div>
      </div>
    );
  }

  if (!complaint) {
    return (
      <div dir="rtl" className="mx-auto w-full max-w-[1100px] content-fade-in">
        <div className="rounded-[18px] border border-[#D5E4F8] bg-white p-8 text-center shadow-[0_8px_22px_rgba(7,86,173,0.05)]">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FDE9E9] text-[#A12B2B] ring-1 ring-[#F3CACA]">
            <AlertCircle size={26} strokeWidth={1.9} aria-hidden="true" />
          </span>
          <h2 className="mt-4 text-[19px] font-extrabold text-[#063B80]">
            {id ? 'لم يتم العثور على الشكوى' : 'اختر شكوى من القائمة'}
          </h2>
          <p className="mt-2 text-[13px] font-medium leading-7 text-[#3973A8]">
            {id
              ? 'تأكد من رقم الشكوى ثم عد إلى قائمة الشكاوى لاختيار شكوى صحيحة.'
              : 'افتح تفاصيل أي شكوى من قائمة الشكاوى لعرض بياناتها ومراحلها.'}
          </p>
          <Link
            to={routes.adminComplaints}
            className="mt-6 inline-flex h-10 items-center gap-2 rounded-[12px] bg-[#0756AD] px-5 text-[13px] font-bold text-white transition hover:bg-[#063B80]"
          >
            <span>العودة إلى قائمة الشكاوى</span>
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
    );
  }

  const reportReady = reportText.trim().length > 0;

  return (
    <div dir="rtl" key={complaint.id} className="w-full min-w-0 text-[#063B80] content-fade-in">
      <div className="mx-auto w-full max-w-[1240px] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <Link
              to={routes.adminComplaints}
              className="inline-flex h-9 items-center gap-1.5 rounded-[10px] border border-[#C9DAEE] bg-white px-3 text-[12px] font-bold text-[#0756AD] transition hover:bg-[#F0F7FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1674CC]"
            >
              <ArrowRight size={16} aria-hidden="true" />
              <span>قائمة الشكاوى</span>
            </Link>
            <div className="flex items-center gap-2">
              <span className="text-[12px] font-bold text-[#5F7FA3]">تفاصيل الشكوى رقم</span>
              <span dir="ltr" className="rounded-[8px] bg-[#EAF3FF] px-2.5 py-1 text-[15px] font-extrabold text-[#0756AD] ring-1 ring-[#CFE0F5]">
                #{complaint.id}
              </span>
            </div>
          </div>
        </div>

        <ComplaintInfoCard complaint={complaint} />

        <div className="grid gap-3 xl:grid-cols-[1.35fr_0.65fr] items-start">
          {/* Main column */}
          <div className="space-y-3 min-w-0">
            <section className="rounded-[18px] border border-[#BFD6EE] bg-white shadow-[0_10px_28px_rgba(7,86,173,0.07)] overflow-hidden">
              <div className="flex items-center justify-between gap-3 border-b border-[#DCEAFF] bg-gradient-to-l from-[#F3F8FF] to-[#EAF3FF] px-4 py-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-[#0756AD] text-white shadow-[0_4px_10px_rgba(7,86,173,0.2)]">
                    <FileText size={18} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-[15px] font-extrabold text-[#063B80]">تفاصيل الشكوى</h3>
                    <p className="text-[11px] font-medium text-[#4F7DAA]">محتوى الشكوى والبيانات المرسلة من المواطن</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="hidden sm:inline-flex rounded-full bg-white px-2.5 py-1 text-[10px] font-bold text-[#0756AD] ring-1 ring-[#CFE0F5]">
                    معلومات أساسية
                  </span>
                  <button
                    type="button"
                    onClick={handleReportClick}
                    className="inline-flex h-9 items-center gap-1.5 rounded-[10px] bg-[#0756AD] px-3.5 text-[12px] font-bold text-white shadow-[0_4px_10px_rgba(7,86,173,0.18)] transition hover:bg-[#063B80] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1674CC]"
                  >
                    <Printer size={15} aria-hidden="true" />
                    <span>التقرير</span>
                  </button>
                </div>
              </div>

              <div className="p-4">
                <div className="rounded-[14px] border border-[#DCEAFF] bg-[#FBFDFF] p-4">
                  <p className="mb-2 text-[11px] font-bold text-[#5F7FA3]">نص الشكوى</p>
                  <p className="text-[14px] font-medium leading-7 text-[#1F4F7A] whitespace-pre-wrap">
                    {complaint.details || 'لم يتم إدخال تفاصيل إضافية.'}
                  </p>
                </div>

                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  <div className="rounded-[12px] border border-[#DCEAFF] bg-white px-3 py-2.5">
                    <div className="flex items-center gap-2 text-[#5F7FA3]">
                      <CalendarClock size={15} aria-hidden="true" />
                      <p className="text-[11px] font-bold">وقت الاستلام</p>
                    </div>
                    <p className="mt-1 text-[13px] font-extrabold text-[#063B80]">{formatDateTime(complaint.submittedAt)}</p>
                  </div>
                  <div className="rounded-[12px] border border-[#DCEAFF] bg-white px-3 py-2.5">
                    <div className="flex items-center gap-2 text-[#5F7FA3]">
                      <CalendarClock size={15} aria-hidden="true" />
                      <p className="text-[11px] font-bold">موعد انتهاء المهلة (48 ساعة)</p>
                    </div>
                    <p className="mt-1 text-[13px] font-extrabold text-[#063B80]">{formatDateTime(complaint.dueAt)}</p>
                  </div>
                </div>
              </div>
            </section>

            <ComplaintProgressTracker complaint={complaint} />
          </div>

          {/* Side column */}
          <div className="space-y-3 min-w-0">
            <section className="rounded-[16px] border border-[#D5E4F8] bg-white p-4 shadow-[0_8px_20px_rgba(7,86,173,0.05)]">
              <div className="mb-3 flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-[9px] bg-[#EAF3FF] text-[#0756AD] ring-1 ring-[#D5E4F8]">
                  <User size={16} aria-hidden="true" />
                </span>
                <h3 className="text-[13px] font-extrabold text-[#063B80]">بيانات مقدم الشكوى</h3>
              </div>

              <div className="space-y-2.5">
                <div className="rounded-[10px] bg-[#F7FAFE] px-3 py-2.5 ring-1 ring-[#E6EFF8]">
                  <p className="text-[10px] font-bold text-[#6A87A8]">الاسم الكامل</p>
                  <p className="mt-1 text-[13px] font-extrabold text-[#063B80]">{complaint.fullName || 'غير متوفر'}</p>
                </div>
                <div className="rounded-[10px] bg-[#F7FAFE] px-3 py-2.5 ring-1 ring-[#E6EFF8]">
                  <p className="flex items-center gap-1.5 text-[10px] font-bold text-[#6A87A8]">
                    <Phone size={12} aria-hidden="true" />
                    <span>رقم الهاتف</span>
                  </p>
                  <p className="mt-1 text-[13px] font-bold text-[#063B80]" dir="ltr">
                    {complaint.phone || '—'}
                  </p>
                </div>
                <div className="rounded-[10px] bg-[#F7FAFE] px-3 py-2.5 ring-1 ring-[#E6EFF8]">
                  <p className="flex items-center gap-1.5 text-[10px] font-bold text-[#6A87A8]">
                    <Mail size={12} aria-hidden="true" />
                    <span>البريد الإلكتروني</span>
                  </p>
                  <p className="mt-1 text-[12px] font-bold text-[#063B80] break-all" dir="ltr">
                    {complaint.email || '—'}
                  </p>
                </div>
              </div>
            </section>

            <section className="rounded-[16px] border border-[#D5E4F8] bg-white p-4 shadow-[0_8px_20px_rgba(7,86,173,0.05)]">
              <label htmlFor="complaint-status" className="block text-[12px] font-extrabold text-[#063B80]">
                تحديث حالة الشكوى
              </label>
              <p className="mt-1 text-[10px] font-medium leading-5 text-[#6A87A8]">
                اختر الحالة الجديدة ليتم تحديث مراحل المعالجة تلقائياً.
              </p>
              <select
                id="complaint-status"
                value={complaint.status}
                onChange={async (event) => {
                  await apiUpdateComplaintStatus(complaint.id, event.target.value as AdminComplaintStatus);
                  const refreshed = await apiGetComplaintById(complaint.id);
                  if (refreshed) setComplaint(refreshed);
                }}
                className="mt-2.5 h-10 w-full rounded-[10px] border border-[#BFD6EE] bg-[#F8FBFF] px-3 text-[12px] font-bold text-[#063B80] outline-none transition focus:border-[#1674CC] focus:ring-2 focus:ring-[#DCEAFF]"
              >
                {ADMIN_COMPLAINT_STATUS_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </section>

            <CurrentComplaintStage complaint={complaint} />
          </div>
        </div>
      </div>

      {isReportOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-5" dir="rtl">
          <button type="button" className="absolute inset-0 bg-[#052A52]/45 backdrop-blur-[3px]" aria-label="إغلاق التقرير" onClick={handleCancelReport} />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="report-modal-title"
            className="relative z-10 flex w-full max-w-[860px] flex-col overflow-hidden rounded-t-[24px] sm:rounded-[24px] border border-[#C9DAEE] bg-white shadow-[0_28px_80px_rgba(6,59,128,0.28)] max-h-[96vh]"
          >
            {/* Header */}
            <div className="relative overflow-hidden border-b border-[#D7E6F7] bg-gradient-to-l from-[#F4F9FF] via-[#EEF5FF] to-[#E7F1FF] px-5 py-4 sm:px-6">
              <div className="pointer-events-none absolute -left-10 -top-10 h-32 w-32 rounded-full bg-[#1674CC]/10 blur-2xl" />
              <div className="pointer-events-none absolute left-24 -bottom-10 h-24 w-24 rounded-full bg-[#0756AD]/10 blur-2xl" />
              <div className="relative flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] bg-[#0756AD] text-white shadow-[0_8px_18px_rgba(7,86,173,0.25)] ring-4 ring-white/70">
                    <FileText size={20} strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 id="report-modal-title" className="text-[20px] font-extrabold leading-tight text-[#063B80]">
                        إعداد تقرير الشكوى
                      </h2>
                      <span dir="ltr" className="inline-flex items-center rounded-full bg-white px-2.5 py-1 text-[11px] font-extrabold text-[#0756AD] ring-1 ring-[#CFE0F5] shadow-sm">
                        #{complaint.id}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[12px] font-medium leading-6 text-[#4F7DAA]">
                      راجع بيانات الشكوى بدقة، ثم اكتب التقرير الإداري الخاص بالإجراء أو المعالجة.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCancelReport}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-[#D5E4F8] bg-white/90 text-[#5F7FA3] transition hover:bg-white hover:text-[#0756AD] hover:border-[#BFD6EE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1674CC]"
                  aria-label="إغلاق وإلغاء التقرير"
                  title="إغلاق"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="overflow-y-auto px-5 py-5 sm:px-6">
              <div className="space-y-5">
                {/* Complaint summary */}
                <div>
                  <div className="mb-3 flex items-center gap-2">
                    <span className="h-4 w-1 rounded-full bg-[#0756AD]" aria-hidden="true" />
                    <p className="text-[12px] font-extrabold text-[#063B80]">بيانات الشكوى</p>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 flex items-center gap-1.5 text-[11px] font-bold text-[#5F7FA3]">
                        <Hash size={13} aria-hidden="true" />
                        <span>رقم الشكوى</span>
                      </span>
                      <div className="flex h-11 items-center rounded-[12px] border border-[#D7E6F7] bg-[#F7FAFE] px-3.5 text-[13px] font-extrabold text-[#063B80] shadow-[inset_0_1px_2px_rgba(7,86,173,0.03)]">
                        <span dir="ltr">#{complaint.id}</span>
                      </div>
                    </label>
                    <label className="block">
                      <span className="mb-1.5 flex items-center gap-1.5 text-[11px] font-bold text-[#5F7FA3]">
                        <Clock3 size={13} aria-hidden="true" />
                        <span>وقت الشكوى</span>
                      </span>
                      <div className="flex h-11 items-center rounded-[12px] border border-[#D7E6F7] bg-[#F7FAFE] px-3.5 text-[13px] font-bold text-[#063B80] shadow-[inset_0_1px_2px_rgba(7,86,173,0.03)]">
                        {formatDateTime(complaint.submittedAt)}
                      </div>
                    </label>
                  </div>
                </div>

                <div>
                  <span className="mb-1.5 block text-[11px] font-bold text-[#5F7FA3]">عنوان الشكوى</span>
                  <div className="flex min-h-[44px] items-center rounded-[12px] border border-[#D7E6F7] bg-[#F7FAFE] px-3.5 py-2.5 text-[13px] font-bold text-[#063B80] shadow-[inset_0_1px_2px_rgba(7,86,173,0.03)]">
                    {complaint.title}
                  </div>
                </div>

                <div>
                  <span className="mb-1.5 block text-[11px] font-bold text-[#5F7FA3]">تفاصيل الشكوى</span>
                  <div className="rounded-[14px] border border-[#D7E6F7] bg-[#FBFDFF] px-4 py-3.5 text-[13px] font-medium leading-7 text-[#2E5F8A] whitespace-pre-wrap shadow-[inset_0_1px_2px_rgba(7,86,173,0.02)]">
                    {complaint.details || 'لم يتم إدخال تفاصيل إضافية.'}
                  </div>
                </div>

                <div className="border-t border-[#E8F0F8] pt-5">
                  <div className="mb-3 flex items-center gap-2">
                    <span className="h-4 w-1 rounded-full bg-[#1674CC]" aria-hidden="true" />
                    <p className="text-[12px] font-extrabold text-[#063B80]">نتيجة الشكوى</p>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setReportOutcome('accepted')}
                      className={`h-11 rounded-[12px] border text-[13px] font-bold transition ${reportOutcome === 'accepted' ? 'border-[#7BC89A] bg-[#EAF8EF] text-[#1E7A3C] ring-2 ring-[#D7F0E1]' : 'border-[#D5E4F8] bg-white text-[#5F7FA3] hover:bg-[#F8FBFF]'}`}
                    >
                      مقبولة
                    </button>
                    <button
                      type="button"
                      onClick={() => setReportOutcome('rejected')}
                      className={`h-11 rounded-[12px] border text-[13px] font-bold transition ${reportOutcome === 'rejected' ? 'border-[#E8B4B4] bg-[#FDECEC] text-[#B42318] ring-2 ring-[#F9DCDC]' : 'border-[#D5E4F8] bg-white text-[#5F7FA3] hover:bg-[#F8FBFF]'}`}
                    >
                      مرفوضة
                    </button>
                  </div>
                </div>

                <div className="border-t border-[#E8F0F8] pt-5">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className="h-4 w-1 rounded-full bg-[#1674CC]" aria-hidden="true" />
                      <label htmlFor="report-text" className="text-[12px] font-extrabold text-[#063B80]">
                        كتابة التقرير
                      </label>
                    </div>
                    <span className="text-[10px] font-medium text-[#7A93AF]">
                      {reportText.trim().length} حرف
                    </span>
                  </div>
                  <div className="relative">
                    <textarea
                      ref={reportTextareaRef}
                      id="report-text"
                      value={reportText}
                      onChange={(e) => setReportText(e.target.value)}
                      rows={6}
                      placeholder="اكتب هنا ملخص المعالجة، الإجراء المتخذ، والملاحظات الإدارية بشكل واضح..."
                      className="min-h-[150px] w-full resize-y rounded-[14px] border border-[#C9DAEE] bg-white px-4 py-3.5 text-[13px] font-medium leading-7 text-[#063B80] outline-none transition placeholder:text-[#94A8BE] shadow-[inset_0_1px_2px_rgba(7,86,173,0.03)] focus:border-[#1674CC] focus:ring-4 focus:ring-[#DCEAFF]/70"
                    />
                  </div>
                  <p className="mt-2 text-[10px] font-medium leading-5 text-[#7A93AF]">
                    ملاحظة: حفظ/إرسال التقرير سيتم ربطه لاحقاً بالجهة المحددة.
                  </p>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="border-t border-[#DCEAFF] bg-[#F8FBFF] px-5 py-4 sm:px-6">
              <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[11px] font-medium text-[#6A87A8]">
                  <span className="font-bold text-[#0756AD]">تنبيه:</span> التراجع سيعيد حالة الشكوى إلى ما كانت عليه قبل فتح التقرير.
                </p>
                <div className="flex items-center gap-2 sm:gap-3">
                  <button
                    type="button"
                    onClick={handleCancelReport}
                    className="inline-flex h-10 flex-1 sm:flex-none items-center justify-center gap-2 rounded-[11px] border border-[#F1CACA] bg-[#FFF5F5] px-5 text-[13px] font-bold text-[#C53030] transition hover:bg-[#FDEAEA] hover:border-[#E8B4B4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FECACA]"
                  >
                    <Undo2 size={16} aria-hidden="true" />
                    <span>تراجع عن التقرير</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleSendReport}
                    disabled={!reportReady}
                    className="inline-flex h-10 flex-1 sm:flex-none items-center justify-center gap-2 rounded-[11px] bg-[#0756AD] px-5 text-[13px] font-bold text-white shadow-[0_6px_16px_rgba(7,86,173,0.2)] transition hover:bg-[#063B80] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93C5FD] disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none"
                  >
                    <Send size={16} aria-hidden="true" />
                    <span>إرسال التقرير</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

