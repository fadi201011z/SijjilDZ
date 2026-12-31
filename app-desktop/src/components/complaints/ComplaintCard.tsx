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
      className={`group flex w-full min-w-0 items-center gap-3 rounded-[18px] border p-4 text-right shadow-[0_6px_18px_rgba(7,45,96,0.05)] transition-all duration-200 hover:-translate-y-[2px] hover:shadow-[0_14px_30px_rgba(7,45,96,0.10)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1674CC] focus-visible:ring-offset-2 sm:gap-5 sm:px-5 sm:py-4 ${
        isCompleted
          ? 'border-r-4 border-r-[#269D4D] border-y-[#CBE8D5] border-l-[#CBE8D5] bg-[linear-gradient(180deg,#F8FDF9_0%,#F3FAF6_100%)] ring-1 ring-[#D9EFE1]'
          : isExpired
            ? 'border-r-4 border-r-[#D9534F] border-y-[#F1D2D2] border-l-[#F1D2D2] bg-[linear-gradient(180deg,#FFF9F9_0%,#FFF6F6_100%)] ring-1 ring-[#F6E0E0]'
            : 'border-[#D7E6F7] bg-white ring-1 ring-transparent hover:border-[#BFD6EE] hover:ring-[#DCEAF8]'
      }`}
    >
      {/* Right: complaint number and dynamic title */}
      <div className="min-w-0 flex-1 sm:w-[34%] sm:flex-none">
        <div className="flex items-center gap-2">
          <span dir="ltr" className="inline-flex items-center rounded-[8px] bg-[#F2F8FF] px-2 py-1 text-[15px] font-extrabold leading-none text-[#0A4F9C] ring-1 ring-[#DCEAF8]">
            #{complaint.id}
          </span>
        </div>
        <h3 className="mt-2.5 break-words text-[14px] font-bold leading-6 text-[#2E6698] transition-colors duration-200 group-hover:text-[#0A5CAD] sm:text-[15px]">
          {complaint.title}
        </h3>
        {complaint.qrCodePayload && (
          <span className="mt-2 inline-flex max-w-full items-center gap-1.5 rounded-full bg-[#F3F8FF] px-2.5 py-1 text-[10px] font-bold text-[#1E6BB8] ring-1 ring-[#DCEAFF]">
            <QrCode size={12} className="shrink-0" aria-hidden="true" />
            <span dir="ltr">{complaint.qrCodePayload}</span>
            {complaint.qrCodeLabel && (
              <span className="truncate text-[#5F7FA3]">• {complaint.qrCodeLabel}</span>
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
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F2F8FF] text-[#1674CC] ring-1 ring-[#DCEAF8] transition-all duration-200 group-hover:translate-x-[-2px] group-hover:bg-[linear-gradient(135deg,#0A4F9C_0%,#1674CC_100%)] group-hover:text-white group-hover:shadow-[0_6px_14px_rgba(11,79,156,0.25)] group-hover:ring-transparent"
      >
        <ChevronLeft size={19} strokeWidth={2.2} />
      </span>
    </Link>
  );
}
