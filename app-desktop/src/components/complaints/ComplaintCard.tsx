import { ChevronLeft, QrCode } from 'lucide-react';
import { Link } from 'react-router-dom';
import { routes } from '../../constants/routes';
import { useComplaintCountdown } from '../../hooks/useComplaintCountdown';
import type { AdminComplaint } from '../../types/complaint';
import { ComplaintCountdown } from './ComplaintCountdown';
import { ComplaintStatusBadge } from './ComplaintStatusBadge';

type Props = {
  complaint: AdminComplaint;
};

export function ComplaintCard({ complaint }: Props) {
  const { isExpired, isCompleted } = useComplaintCountdown(complaint);

  return (
    <Link
      to={`${routes.adminComplaintDetails}?id=${complaint.id}`}
      aria-label={`فتح تفاصيل الشكوى رقم ${complaint.id}: ${complaint.title}`}
      className={`group flex w-full min-w-0 items-center gap-3 rounded-[18px] border p-4 text-right shadow-[0_6px_18px_rgba(7,86,173,0.05)] transition duration-200 hover:-translate-y-[1px] hover:shadow-[0_12px_26px_rgba(7,86,173,0.11)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1674CC] focus-visible:ring-offset-2 sm:gap-5 sm:px-5 sm:py-4 ${
        isCompleted
          ? 'border-r-4 border-r-[#269D4D] border-y-[#BBE5C8] border-l-[#BBE5C8] bg-[#F7FDF9] ring-1 ring-[#D4F0DD]'
          : isExpired
            ? 'border-r-4 border-r-[#D9534F] border-y-[#F1C9C9] border-l-[#F1C9C9] bg-[#FFFBFB] ring-1 ring-[#F6DCDC]'
            : 'border-[#D5E4F8] bg-white ring-1 ring-transparent hover:ring-[#CFE0F5]'
      }`}
    >
      {/* Right: complaint number and dynamic title */}
      <div className="min-w-0 flex-1 sm:w-[34%] sm:flex-none">
        <span dir="ltr" className="block text-left text-[19px] font-extrabold leading-none text-[#063B80]">
          #{complaint.id}
        </span>
        <h3 className="mt-2 break-words text-[14px] font-bold leading-6 text-[#3973A8] transition group-hover:text-[#0756AD] sm:text-[15px]">
          {complaint.title}
        </h3>
        {complaint.qrCodePayload && (
          <span className="mt-2 inline-flex max-w-full items-center gap-1.5 rounded-full bg-[#F0F7FF] px-2.5 py-1 text-[10px] font-bold text-[#0756AD] ring-1 ring-[#DCEAFF]">
            <QrCode size={12} className="shrink-0" aria-hidden="true" />
            <span dir="ltr">{complaint.qrCodePayload}</span>
            {complaint.qrCodeLabel && (
              <span className="truncate text-[#5F7FA3]">· {complaint.qrCodeLabel}</span>
            )}
          </span>
        )}
      </div>

      {/* Middle: live countdown and administrative status */}
      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-4 gap-y-2 sm:justify-center">
        <ComplaintCountdown complaint={complaint} />
        <ComplaintStatusBadge status={complaint.status} />
      </div>

      {/* Left: forward chevron in RTL */}
      <span
        aria-hidden="true"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F0F7FF] text-[#0756AD] ring-1 ring-[#DCEAFF] transition group-hover:bg-[#0756AD] group-hover:text-white"
      >
        <ChevronLeft size={19} strokeWidth={2.2} />
      </span>
    </Link>
  );
}
