import { CalendarDays, Clock3, Hash, UserRound } from 'lucide-react';
import { ComplaintStatusBadge } from './ComplaintStatusBadge';
import type { AdminComplaint } from '../../types/complaint';
import { formatDate, formatRemainingHuman } from '../../utils/complaints';
import { useNow } from '../../hooks/useComplaintCountdown';

type Props = {
  complaint: AdminComplaint;
};

export function ComplaintInfoCard({ complaint }: Props) {
  const now = useNow();
  const remainingMs = Math.max(0, complaint.dueAt - now);
  const isOverdue = complaint.status !== 'completed' && now >= complaint.dueAt;
  const isDone = complaint.status === 'completed' || complaint.status === 'action_taken' || complaint.status === 'rejected';

  return (
    <section className="rounded-[18px] border border-[#D5E4F8] bg-white p-4 shadow-[0_8px_22px_rgba(7,86,173,0.05)]">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] font-bold text-[#5F7FA3]">ملخص الشكوى</p>
          <h2 className="mt-1 text-[20px] font-extrabold leading-snug text-[#063B80] sm:text-[22px]">
            {complaint.title}
          </h2>
        </div>
        <ComplaintStatusBadge status={complaint.status} />
      </div>

      <div className="mt-4 grid gap-2.5 sm:grid-cols-2 xl:grid-cols-5">
        <InfoItem icon={<Hash size={15} />} label="رقم الشكوى" value={`#${complaint.id}`} valueDir="ltr" />
        <InfoItem icon={<UserRound size={15} />} label="مقدم الشكوى" value={complaint.fullName} />
        <InfoItem icon={<CalendarDays size={15} />} label="تاريخ التقديم" value={formatDate(complaint.submittedAt)} />
        <div className="rounded-[12px] border border-[#DCEAFF] bg-[#F8FBFF] p-3">
          <div className="flex items-center gap-2 text-[#3973A8]">
            <Clock3 size={15} aria-hidden="true" />
            <p className="text-[11px] font-bold">الوقت المتبقي</p>
          </div>
          <p className={`mt-1.5 text-[13px] font-extrabold ${isOverdue ? 'text-[#B42318]' : isDone ? 'text-[#269D4D]' : 'text-[#063B80]'}`}>
            {isDone ? 'تمت معالجة الشكوى' : isOverdue ? 'انتهت المهلة' : formatRemainingHuman(remainingMs)}
          </p>
          {!isDone && !isOverdue && (
            <p className="mt-0.5 text-[10px] font-medium text-[#64748B]">من أصل 48 ساعة</p>
          )}
        </div>
        <div className="rounded-[12px] border border-[#DCEAFF] bg-[#F8FBFF] p-3">
          <p className="text-[11px] font-bold text-[#3973A8]">الحالة الحالية</p>
          <div className="mt-1.5">
            <ComplaintStatusBadge status={complaint.status} />
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoItem({
  icon,
  label,
  value,
  valueDir,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  valueDir?: 'ltr' | 'rtl';
}) {
  return (
    <div className="rounded-[12px] border border-[#DCEAFF] bg-[#F8FBFF] p-3">
      <div className="flex items-center gap-2 text-[#3973A8]">
        <span aria-hidden="true">{icon}</span>
        <p className="text-[11px] font-bold">{label}</p>
      </div>
      <p dir={valueDir} className="mt-1.5 text-[13px] font-extrabold text-[#063B80]">
        {value}
      </p>
    </div>
  );
}

