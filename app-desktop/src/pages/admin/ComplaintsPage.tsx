import { QrCode } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ComplaintCard } from '../../components/complaints/ComplaintCard';
import { ComplaintsFilter } from '../../components/complaints/ComplaintsFilter';
import { ComplaintsSearch } from '../../components/complaints/ComplaintsSearch';
import { EmptyComplaintsState } from '../../components/complaints/EmptyComplaintsState';
import { NewComplaintNotification } from '../../components/complaints/NewComplaintNotification';
import { routes } from '../../constants/routes';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { useComplaints } from '../../hooks/useComplaints';

function SummaryChip({ label, value, tone }: { label: string; value: number; tone: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-bold ring-1 ${tone}`}
    >
      <span>{label}</span>
      <span className="rounded-full bg-white/70 px-1.5 text-[11px] font-extrabold">{value}</span>
    </span>
  );
}

export function ComplaintsPage() {
  const navigate = useNavigate();
  const { user } = useAdminAuth();
  const [onlyMyQrCode, setOnlyMyQrCode] = useState(false);
  const {
    visibleComplaints,
    counts,
    filter,
    setFilter,
    sort,
    setSort,
    query,
    setQuery,
    newComplaintId,
    dismissNewComplaint,
  } = useComplaints();

  const displayedComplaints =
    user?.qrCodePayload && onlyMyQrCode
      ? visibleComplaints.filter((c) => c.qrCodePayload === user.qrCodePayload)
      : visibleComplaints;

  return (
    <div dir="rtl" className="w-full min-w-0 text-[#063B80]">
      <div className="mx-auto w-full max-w-[1100px] space-y-4">
        <section className="rounded-[20px] border border-[#D5E4F8] bg-white p-4 shadow-[0_10px_28px_rgba(7,86,173,0.06)] sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <ComplaintsFilter
              filter={filter}
              onFilterChange={setFilter}
              sort={sort}
              onSortChange={setSort}
              counts={counts}
            />
            <ComplaintsSearch value={query} onChange={setQuery} resultCount={displayedComplaints.length} />
          </div>

          {user?.qrCodePayload && (
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-[#CFE3FA] bg-[#F2F8FF] px-4 py-2.5">
              <p className="flex items-center gap-2 text-[12px] font-bold text-[#063B80]">
                <QrCode size={16} className="text-[#0756AD]" aria-hidden="true" />
                <span>حساب مرتبط برمز QR</span>
                <span dir="ltr" className="rounded-[6px] bg-white px-2 py-0.5 text-[12px] font-extrabold text-[#0756AD] ring-1 ring-[#DCEAFF]">
                  {user.qrCodePayload}
                </span>
                <span className="font-medium text-[#5F7FA3]">{user.qrCodeLabel}</span>
              </p>
              <button
                type="button"
                onClick={() => setOnlyMyQrCode((v) => !v)}
                className={`inline-flex h-8 items-center gap-1.5 rounded-[9px] px-3 text-[11px] font-bold transition ${
                  onlyMyQrCode
                    ? 'bg-[#0756AD] text-white hover:bg-[#063B80]'
                    : 'border border-[#C9DAEE] bg-white text-[#0756AD] hover:bg-[#F0F7FF]'
                }`}
              >
                {onlyMyQrCode ? 'عرض جميع الشكاوى' : 'شكاوى رمزي QR فقط'}
              </button>
            </div>
          )}

          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#EDF4FC] pt-4">
            <SummaryChip
              label="الإجمالي"
              value={counts.all}
              tone="bg-[#DCEAFF] text-[#063B80] ring-[#C5DCF5]"
            />
            <SummaryChip
              label="تم الاستلام"
              value={counts.received}
              tone="bg-[#EAF2FC] text-[#0756AD] ring-[#C5DCF5]"
            />
            <SummaryChip
              label="قيد الدراسة"
              value={counts.under_review}
              tone="bg-[#FFF2DE] text-[#A05F00] ring-[#F5D9A8]"
            />
            <SummaryChip
              label="متأخرة"
              value={counts.overdue}
              tone="bg-[#FDE9E9] text-[#A12B2B] ring-[#F3CACA]"
            />
            <SummaryChip
              label="مكتملة"
              value={counts.completed}
              tone="bg-[#E5F6EB] text-[#1E7A3C] ring-[#BFE6CD]"
            />
          </div>
        </section>

        {newComplaintId && (
          <NewComplaintNotification
            complaintId={newComplaintId}
            onView={() => navigate(`${routes.adminComplaintDetails}?id=${newComplaintId}`)}
            onDismiss={dismissNewComplaint}
          />
        )}

        {displayedComplaints.length === 0 ? (
          <EmptyComplaintsState />
        ) : (
          <div className="space-y-3">
            {displayedComplaints.map((complaint) => (
              <ComplaintCard key={complaint.id} complaint={complaint} />
            ))}
          </div>
        )}

        <p className="px-1 pb-2 text-center text-[11px] font-medium leading-6 text-[#7A93AF]">
          بيانات تجريبية للواجهة الأمامية فقط. لا يوجد استقبال فوري من مستخدمين حقيقيين قبل ربط النظام بـ Backend.
        </p>
      </div>
    </div>
  );
}
