import { ArrowRight, CalendarClock, CheckCircle2, CircleX, FileText, Hash, UserRound } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { routes } from '../../constants/routes';
import { getReportById } from '../../services/reportService';
import { formatDateTime } from '../../utils/complaints';

function OutcomeBadge({ outcome }: { outcome: 'accepted' | 'rejected' }) {
  const accepted = outcome === 'accepted';
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-extrabold ring-1 ${
        accepted
          ? 'bg-[#E8F7EE] text-[#1E7A3C] ring-[#BFE6CD]'
          : 'bg-[#FDECEC] text-[#B42318] ring-[#F3CACA]'
      }`}
    >
      {accepted ? <CheckCircle2 size={14} aria-hidden="true" /> : <CircleX size={14} aria-hidden="true" />}
      <span>{accepted ? 'الشكوى مقبولة' : 'الشكوى مرفوضة'}</span>
    </span>
  );
}

export function AdminReportDetailsPage() {
  const { reportId } = useParams<{ reportId: string }>();
  const report = reportId ? getReportById(reportId) : undefined;

  if (!report) {
    return (
      <div dir="rtl" className="mx-auto w-full max-w-[1000px]">
        <div className="rounded-[18px] border border-[#D5E4F8] bg-white p-8 text-center shadow-[0_8px_22px_rgba(7,86,173,0.05)]">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FDE9E9] text-[#A12B2B] ring-1 ring-[#F3CACA]">
            <CircleX size={26} strokeWidth={1.9} aria-hidden="true" />
          </span>
          <h2 className="mt-4 text-[19px] font-extrabold text-[#063B80]">لم يتم العثور على التقرير</h2>
          <p className="mt-2 text-[13px] font-medium leading-7 text-[#3973A8]">
            قد يكون الرابط غير صحيح أو أن التقرير غير متاح في هذه الجلسة.
          </p>
          <Link
            to={routes.adminReports}
            className="mt-6 inline-flex h-10 items-center gap-2 rounded-[12px] bg-[#0756AD] px-5 text-[13px] font-bold text-white transition hover:bg-[#063B80]"
          >
            <span>العودة إلى التقارير</span>
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
    );
  }

  const accepted = report.outcome === 'accepted';

  return (
    <div dir="rtl" className="w-full min-w-0 text-[#063B80]">
      <div className="mx-auto w-full max-w-[1120px] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              to={routes.adminReports}
              className="inline-flex h-9 items-center gap-1.5 rounded-[10px] border border-[#C9DAEE] bg-white px-3 text-[12px] font-bold text-[#0756AD] transition hover:bg-[#F0F7FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1674CC]"
            >
              <ArrowRight size={16} aria-hidden="true" />
              <span>العودة إلى التقارير</span>
            </Link>
            <div>
              <p className="text-[11px] font-bold text-[#6A87A8]">تقرير شكوى مغلقة</p>
              <p className="text-[13px] font-extrabold text-[#063B80]">تفاصيل التقرير</p>
            </div>
          </div>
          <OutcomeBadge outcome={report.outcome} />
        </div>

        <section className="overflow-hidden rounded-[20px] border border-[#D5E4F8] bg-white shadow-[0_10px_28px_rgba(7,86,173,0.06)]">
          <div className={`border-b px-5 py-4 ${accepted ? 'bg-gradient-to-l from-[#F2FAF5] to-[#EAF6EF] border-[#CFE8D8]' : 'bg-gradient-to-l from-[#FFF7F7] to-[#FDEEEE] border-[#F2D6D6]'}`}>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center rounded-full bg-white/80 px-2.5 py-1 text-[10px] font-bold text-[#0756AD] ring-1 ring-[#D5E4F8]">
                    شكوى مغلقة
                  </span>
                  <span className="text-[11px] font-bold text-[#6A87A8]">رقم الشكوى</span>
                  <span dir="ltr" className="text-[16px] font-extrabold text-[#0756AD]">#{report.complaintId}</span>
                </div>
                <h1 className="mt-2 text-[22px] font-extrabold leading-snug text-[#063B80]">{report.complaintTitle}</h1>
                <p className="mt-1.5 text-[12px] font-medium text-[#5F7FA3]">
                  هذه الصفحة تعرض تقريراً لشكوى تمت معالجتها وإغلاقها.
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-3 p-5 md:grid-cols-3">
            <div className="rounded-[14px] border border-[#E6EFF8] bg-[#F8FBFF] p-4">
              <p className="flex items-center gap-1.5 text-[11px] font-bold text-[#6A87A8]">
                <CalendarClock size={14} aria-hidden="true" />
                <span>وقت تقديم الشكوى</span>
              </p>
              <p className="mt-2 text-[13px] font-extrabold text-[#063B80]">{formatDateTime(report.complaintSubmittedAt)}</p>
            </div>
            <div className="rounded-[14px] border border-[#E6EFF8] bg-[#F8FBFF] p-4">
              <p className="flex items-center gap-1.5 text-[11px] font-bold text-[#6A87A8]">
                <FileText size={14} aria-hidden="true" />
                <span>تاريخ إعداد التقرير</span>
              </p>
              <p className="mt-2 text-[13px] font-extrabold text-[#063B80]">{formatDateTime(report.createdAt)}</p>
            </div>
            <div className="rounded-[14px] border border-[#E6EFF8] bg-[#F8FBFF] p-4">
              <p className="flex items-center gap-1.5 text-[11px] font-bold text-[#6A87A8]">
                <UserRound size={14} aria-hidden="true" />
                <span>أُعد بواسطة</span>
              </p>
              <p className="mt-2 text-[13px] font-extrabold text-[#063B80]">{report.authorName}</p>
            </div>
          </div>
        </section>

        <div className="grid gap-4 lg:grid-cols-2 items-start">
          <section className="rounded-[20px] border border-[#D5E4F8] bg-white p-5 shadow-[0_8px_22px_rgba(7,86,173,0.05)]">
            <div className="mb-4 flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-[#EAF3FF] text-[#0756AD] ring-1 ring-[#D5E4F8]">
                <Hash size={18} aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-[15px] font-extrabold text-[#063B80]">تفاصيل الشكوى</h2>
                <p className="text-[11px] font-medium text-[#6A87A8]">البيانات الأصلية للشكوى</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="rounded-[12px] bg-[#F7FAFE] px-4 py-3 ring-1 ring-[#E6EFF8]">
                <p className="text-[10px] font-bold text-[#6A87A8]">عنوان الشكوى</p>
                <p className="mt-1 text-[14px] font-bold text-[#063B80]">{report.complaintTitle}</p>
              </div>
              <div className="rounded-[12px] bg-[#FBFDFF] px-4 py-4 ring-1 ring-[#E6EFF8]">
                <p className="text-[10px] font-bold text-[#6A87A8]">نص الشكوى</p>
                <p className="mt-2 text-[14px] font-medium leading-8 text-[#1F4F7A] whitespace-pre-wrap">
                  {report.complaintDetails || 'لم يتم إدخال تفاصيل إضافية.'}
                </p>
              </div>
            </div>
          </section>

          <section className="rounded-[20px] border border-[#D5E4F8] bg-white p-5 shadow-[0_8px_22px_rgba(7,86,173,0.05)]">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className={`flex h-9 w-9 items-center justify-center rounded-[10px] ring-1 ${accepted ? 'bg-[#E8F7EE] text-[#1E7A3C] ring-[#BFE6CD]' : 'bg-[#FDECEC] text-[#B42318] ring-[#F3CACA]'}`}>
                  <FileText size={18} aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-[15px] font-extrabold text-[#063B80]">التقرير الإداري</h2>
                  <p className="text-[11px] font-medium text-[#6A87A8]">نتيجة المعالجة والملاحظات</p>
                </div>
              </div>
              <OutcomeBadge outcome={report.outcome} />
            </div>

            <div className={`rounded-[14px] border p-4 ${accepted ? 'border-[#D6EBDD] bg-[#F7FCF9]' : 'border-[#F2DADA] bg-[#FFF9F9]'}`}>
              <p className="text-[10px] font-bold text-[#6A87A8]">نص التقرير</p>
              <p className="mt-2 text-[14px] font-medium leading-8 text-[#1F4F7A] whitespace-pre-wrap">
                {report.reportText}
              </p>
            </div>

            <div className="mt-4 rounded-[12px] bg-[#F8FBFF] px-4 py-3 ring-1 ring-[#E6EFF8]">
              <p className="text-[11px] font-medium leading-6 text-[#5F7FA3]">
                <span className="font-bold text-[#063B80]">حالة الإغلاق: </span>
                {accepted
                  ? 'تم قبول الشكوى وإغلاقها بعد إعداد التقرير.'
                  : 'تم رفض الشكوى وإغلاقها بعد إعداد التقرير.'}
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
