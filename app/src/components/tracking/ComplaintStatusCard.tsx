import { ClipboardList } from 'lucide-react';

export function ComplaintStatusCard({ complaintId }: { complaintId: string }) {
  return (
    <div className="mx-auto mt-2 flex w-full max-w-[390px] items-center justify-center gap-3 rounded-full bg-[#DCEAFF] px-4 py-3.5 text-[#0756AD] shadow-[0_4px_10px_rgba(7,86,173,0.08)] ring-1 ring-[#CFE0F5]">
      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/70 text-[#1674CC]">
        <ClipboardList size={20} strokeWidth={1.8} />
      </span>
      <h1 className="m-0 text-[22px] font-bold leading-none text-[#0A5CAD] sm:text-[24px]">
        <span>متابعة الشكوى رقم </span>
        <span className="font-extrabold text-[#0756AD]" dir="ltr">#{complaintId}</span>
      </h1>
    </div>
  );
}
