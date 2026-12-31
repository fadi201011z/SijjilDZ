import { ClipboardList, QrCode, Sparkles } from 'lucide-react';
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

function SummaryChip({
  label,
  value,
  tone,
  active,
  onClick,
}: {
  label: string;
  value: number;
  tone: string;
  active?: boolean;
  onClick?: () => void;
}) {
  const className = `inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[11px] font-bold ring-1 transition-all duration-200 ${
    active ? 'shadow-[0_6px_16px_rgba(7,45,96,0.10)]' : 'hover:-translate-y-0.5'
  } ${tone}`;
  const content = (
    <>
      <span className="whitespace-nowrap">{label}</span>
      <span className="inline-flex min-w-[22px] items-center justify-center rounded-full bg-white/75 px-1.5 py-0.5 text-[10px] font-extrabold tabular-nums shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]">
        {value}
      </span>
    </>
  );
  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={className}>
        {content}
      </button>
    );
  }
  return <span className={className}>{content}</span>;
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
      <div className="mx-auto w-full max-w-[1120px] space-y-4">
        <section className="relative overflow-hidden rounded-[20px] border border-[#D6E5F7] bg-[linear-gradient(180deg,#FFFFFF_0%,#F8FBFF_100%)] p-3.5 shadow-[0_10px_28px_rgba(7,45,96,0.06)] sm:p-4">
          <div className="pointer-events-none absolute -left-16 -top-16 h-36 w-36 rounded-full bg-[#7DD4FF]/10 blur-3xl" />
          <div className="pointer-events-none absolute left-24 top-0 h-20 w-44 rounded-full bg-[#2F8DF2]/[0.06] blur-2xl" />

          <div className="relative flex flex-col gap-3 border-b border-[#E6EFFA] pb-3 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex items-start gap-2.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[linear-gradient(135deg,#0A4F9C_0%,#1674CC_100%)] text-white shadow-[0_8px_18px_rgba(11,79,156,0.26),inset_0_1px_0_rgba(255,255,255,0.25)]">
                <ClipboardList size={18} strokeWidth={1.9} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-[16px] font-extrabold tracking-tight text-[#063B80] sm:text-[17px]">
                    قائمة الشكاوى الواردة
                  </h2>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D7E8FA] bg-[#F2F8FF] px-2.5 py-0.5 text-[10px] font-bold text-[#2E6EA8]">
                    <Sparkles size={11} className="text-[#3A93E6]" aria-hidden="true" />
                    متابعة مباشرة
                  </span>
                </div>
                <p className="mt-0.5 text-[11px] font-medium leading-5 text-[#6A87A8] sm:text-[12px]">
                  راجع الشكاوى، رتّبها، وتابع حالتها من مكان واحد.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 self-start rounded-[12px] border border-[#DCEAF8] bg-white/80 px-2.5 py-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]">
              <span className="text-[10px] font-bold text-[#6A87A8]">إجمالي المعروض</span>
              <span className="inline-flex min-w-[26px] items-center justify-center rounded-[8px] bg-[#EDF5FF] px-2 py-0.5 text-[12px] font-extrabold tabular-nums text-[#0756AD] ring-1 ring-[#D7E8FA]">
                {displayedComplaints.length}
              </span>
            </div>
          </div>

          <div className="relative mt-3 flex flex-col gap-3 xl:flex-row xl:items-end xl:justify-between">
            <div className="min-w-0 flex-1">
              <ComplaintsFilter
                filter={filter}
                onFilterChange={setFilter}
                sort={sort}
                onSortChange={setSort}
                counts={counts}
              />
            </div>
            <div className="w-full xl:max-w-[400px]">
              <ComplaintsSearch value={query} onChange={setQuery} resultCount={displayedComplaints.length} />
            </div>
          </div>

          {user?.qrCodePayload && (
            <div className="relative mt-3 flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-[#D3E6FA] bg-[linear-gradient(135deg,#F3F9FF_0%,#EEF6FF_100%)] px-3.5 py-2.5">
              <p className="flex min-w-0 flex-wrap items-center gap-2 text-[12px] font-bold text-[#063B80]">
                <span className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-white text-[#0B63B6] ring-1 ring-[#D7E8FA] shadow-sm">
                  <QrCode size={16} aria-hidden="true" />
                </span>
                <span>رمز QR المرتبط بك</span>
                <span dir="ltr" className="rounded-[8px] bg-white px-2.5 py-1 text-[12px] font-extrabold text-[#0756AD] ring-1 ring-[#DCEAFF]">
                  {user.qrCodePayload}
                </span>
                {user.qrCodeLabel && (
                  <span className="font-medium text-[#5F7FA3]">{user.qrCodeLabel}</span>
                )}
              </p>
              <button
                type="button"
                onClick={() => setOnlyMyQrCode((v) => !v)}
                className={`inline-flex h-9 items-center gap-1.5 rounded-[10px] px-3.5 text-[11px] font-bold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1674CC] focus-visible:ring-offset-2 ${
                  onlyMyQrCode
                    ? 'bg-[linear-gradient(135deg,#0A4F9C_0%,#1674CC_100%)] text-white shadow-[0_6px_16px_rgba(11,79,156,0.22)] hover:brightness-105'
                    : 'border border-[#C9DAEE] bg-white text-[#0756AD] hover:bg-[#F5FAFF] hover:border-[#AFCBEA]'
                }`}
              >
                {onlyMyQrCode ? 'عرض جميع الشكاوى' : 'عرض شكاوى رمز QR فقط'}
              </button>
            </div>
          )}

          <div className="relative mt-3 flex flex-wrap items-center gap-2 border-t border-[#E8F0F9] pt-3">
            <span className="ml-1 text-[10px] font-bold text-[#7A93AF]">ملخص الحالة:</span>
            <SummaryChip
              label="الكل"
              value={counts.all}
              tone="bg-[#EDF4FF] text-[#0A4F9C] ring-[#CFE0F6]"
              active={filter === 'all'}
              onClick={() => setFilter('all')}
            />
            <SummaryChip
              label="تم الاستلام"
              value={counts.received}
              tone="bg-[#F2F7FD] text-[#2E6EA8] ring-[#D6E6F7]"
              active={filter === 'received'}
              onClick={() => setFilter('received')}
            />
            <SummaryChip
              label="قيد الدراسة"
              value={counts.under_review}
              tone="bg-[#FFF8EE] text-[#A36200] ring-[#F2DDB8]"
              active={filter === 'under_review'}
              onClick={() => setFilter('under_review')}
            />
            <SummaryChip
              label="متأخرة"
              value={counts.overdue}
              tone="bg-[#FFF3F3] text-[#B23A3A] ring-[#F2D2D2]"
              active={filter === 'overdue'}
              onClick={() => setFilter('overdue')}
            />
            <SummaryChip
              label="مكتملة"
              value={counts.completed}
              tone="bg-[#F0FAF4] text-[#1F7A45] ring-[#CBE8D5]"
              active={filter === 'completed'}
              onClick={() => setFilter('completed')}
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
          تعرض هذه الصفحة الشكاوى الواردة وتتيح متابعتها ومعالجتها وفق الصلاحيات.
        </p>
      </div>
    </div>
  );
}
