import { AlertTriangle, CheckCircle2, Clock } from 'lucide-react';
import { useComplaintCountdown } from '../../hooks/useComplaintCountdown';
import type { AdminComplaint } from '../../types/complaint';

type Props = {
  complaint: AdminComplaint;
};

export function ComplaintCountdown({ complaint }: Props) {
  const { timer, isCompleted, isExpired, timeLabel, completedAtLabel } =
    useComplaintCountdown(complaint);

  if (isCompleted) {
    return (
      <div className="flex min-w-0 flex-col gap-1.5">
        <div className="flex items-center gap-2 text-[#269D4D]">
          <CheckCircle2 size={19} strokeWidth={2} aria-hidden="true" />
          <span className="text-[15px] font-extrabold">تمت المعالجة</span>
        </div>
        {completedAtLabel && (
          <p className="text-[11px] font-semibold text-[#3973A8]">
            تاريخ الإكمال: {completedAtLabel}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <div
        className={`flex items-center gap-2 ${
          isExpired ? 'text-[#B42318]' : 'text-[#063B80]'
        }`}
      >
        <Clock size={19} strokeWidth={2} aria-hidden="true" />
        <span
          dir="ltr"
          className="font-mono text-[21px] font-extrabold leading-none tabular-nums tracking-tight sm:text-[23px]"
        >
          {timer}
        </span>
        {isExpired && (
          <AlertTriangle size={16} strokeWidth={2.2} className="text-[#D9534F]" aria-hidden="true" />
        )}
      </div>
      <p
        className={`text-[12px] font-bold ${
          isExpired ? 'text-[#B42318]' : 'text-[#3973A8]'
        }`}
      >
        {timeLabel}
      </p>
    </div>
  );
}
