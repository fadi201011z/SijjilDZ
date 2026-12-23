import { ArrowLeft, CalendarClock, FileText, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { routes } from '../../constants/routes';
import { useReports } from '../../hooks/useReports';
import { formatDateTime } from '../../utils/complaints';

function OutcomeBadge({ outcome }: { outcome: 'accepted' | 'rejected' }) {
  const accepted = outcome === 'accepted';
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-extrabold ring-1 ${
        accepted
          ? 'bg-[#E8F7EE] text-[#1E7A3C] ring-[#BFE6CD]'
          : 'bg-[#FDECEC] text-[#B42318] ring-[#F3CACA]'
      }`}
    >
      {accepted ? 'مقبولة' : 'مرفوضة'}
    </span>
  );
}

export function ReportsPage() {
  const reports = useReports();
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return reports;
    return reports.filter((r) => `${r.complaintId} ${r.complaintTitle} ${r.reportText}`.toLowerCase().includes(q));
  }, [reports, query]);

  return (
    <div dir="rtl" className="w-full min-w-0 text-[#063B80]">
      <div className="mx-auto w-full max-w-[1240px] space-y-4">
        <section className="rounded-[20px] border border-[#D5E4F8] bg-white p-5 shadow-[0_10px_28px_rgba(7,86,173,0.06)]">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex items-start gap-3">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] bg-[#0756AD] text-white shadow-[0_8px_18px_rgba(7,86,173,0.2)]">
                <FileText size={22} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-[22px] font-extrabold text-[#063B80]">تقارير الشكاوى</h1>
                  <span className="inline-flex items-center rounded-full bg-[#EAF3FF] px-2.5 py-1 text-[11px] font-extrabold text-[#0756AD] ring-1 ring-[#CFE0F5]">
                    {reports.length} تقرير
                  </span>
                </div>
                <p className="mt-1.5 text-[13px] font-medium leading-6 text-[#4F7DAA]">
                  التقارير المرسلة للشكاوى المغلقة. اضغط على أي تقرير لعرض تفاصيله في صفحة مستقلة.
                </p>
              </div>
            </div>

            <div className="w-full lg:w-[360px]">
              <label htmlFor="report-search" className="sr-only">بحث في التقارير</label>
              <div className="relative">
                <Search size={17} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#7A93AF]" aria-hidden="true" />
                <input
                  id="report-search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="ابحث برقم الشكوى أو عنوانها..."
                  className="h-11 w-full rounded-[12px] border border-[#D5E4F8] bg-[#F8FBFF] pr-10 pl-3 text-[13px] font-medium text-[#063B80] outline-none transition placeholder:text-[#94A8BE] focus:border-[#1674CC] focus:ring-2 focus:ring-[#DCEAFF]"
                />
              </div>
            </div>
          </div>
        </section>

        {filtered.length === 0 ? (
          <section className="rounded-[20px] border border-[#D5E4F8] bg-white px-6 py-14 text-center shadow-[0_10px_28px_rgba(7,86,173,0.05)]">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F0F7FF] text-[#7A93AF] ring-1 ring-[#DCEAFF]">
              <FileText size={30} strokeWidth={1.6} aria-hidden="true" />
            </span>
            <h2 className="mt-4 text-[18px] font-extrabold text-[#063B80]">
              {reports.length === 0 ? 'لا توجد تقارير بعد' : 'لا توجد نتائج مطابقة'}
            </h2>
            <p className="mx-auto mt-2 max-w-[520px] text-[13px] font-medium leading-7 text-[#5F7FA3]">
              {reports.length === 0
                ? 'بعد إرسال تقرير الشكوى من صفحة التفاصيل سيظهر هنا.'
                : 'جرّب تغيير كلمة البحث.'}
            </p>
            {reports.length === 0 && (
              <Link
                to={routes.adminComplaints}
                className="mt-6 inline-flex h-10 items-center gap-2 rounded-[12px] bg-[#0756AD] px-5 text-[13px] font-bold text-white transition hover:bg-[#063B80]"
              >
                <span>الذهاب إلى قائمة الشكاوى</span>
                <ArrowLeft size={16} aria-hidden="true" />
              </Link>
            )}
          </section>
        ) : (
          <div className="space-y-3">
            {filtered.map((report) => (
              <Link
                key={report.id}
                to={`${routes.adminReports}/${report.id}`}
                className="group block rounded-[18px] border border-[#D5E4F8] bg-white p-4 shadow-[0_6px_18px_rgba(7,86,173,0.05)] transition hover:-translate-y-[1px] hover:shadow-[0_12px_28px_rgba(7,86,173,0.1)] hover:border-[#BFD6EE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1674CC]"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center rounded-full bg-[#F0F7FF] px-2.5 py-1 text-[10px] font-bold text-[#0756AD] ring-1 ring-[#DCEAFF]">
                        تقرير شكوى
                      </span>
                      <OutcomeBadge outcome={report.outcome} />
                      <span className="text-[11px] font-medium text-[#7A93AF]">رقم الشكوى</span>
                      <span dir="ltr" className="text-[13px] font-extrabold text-[#0756AD]">#{report.complaintId}</span>
                    </div>

                    <h3 className="mt-2 text-[16px] font-extrabold leading-7 text-[#063B80] group-hover:text-[#0756AD] transition">
                      {report.complaintTitle}
                    </h3>

                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-medium text-[#6A87A8]">
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarClock size={13} aria-hidden="true" />
                        <span>وقت الشكوى: {formatDateTime(report.complaintSubmittedAt)}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <FileText size={13} aria-hidden="true" />
                        <span>تاريخ التقرير: {formatDateTime(report.createdAt)}</span>
                      </span>
                    </div>
                  </div>

                  <span className="inline-flex h-9 shrink-0 items-center gap-1.5 self-start rounded-[10px] border border-[#C9DAEE] bg-[#F8FBFF] px-3 text-[12px] font-bold text-[#0756AD] group-hover:bg-[#0756AD] group-hover:text-white group-hover:border-[#0756AD] transition">
                    <span>فتح التقرير</span>
                    <ArrowLeft size={15} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
