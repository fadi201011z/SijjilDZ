import { BellRing, X } from 'lucide-react';

type Props = {
  complaintId: string;
  onView: () => void;
  onDismiss: () => void;
};

export function NewComplaintNotification({ complaintId, onView, onDismiss }: Props) {
  return (
    <div
      role="status"
      className="complaint-notification-in flex flex-wrap items-center gap-3 rounded-[16px] border border-[#BFE6CD] bg-[#EAF7F0] px-4 py-3 text-[#1E7A3C] shadow-[0_8px_20px_rgba(38,157,77,0.10)]"
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#269D4D] ring-1 ring-[#BFE6CD]">
        <BellRing size={18} strokeWidth={2} aria-hidden="true" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[13px] font-extrabold sm:text-[14px]">تم استلام شكوى جديدة</p>
        <p className="mt-0.5 text-[12px] font-bold text-[#3973A8]">
          رقم الشكوى <span dir="ltr">#{complaintId}</span>
        </p>
      </div>
      <button
        type="button"
        onClick={onView}
        className="inline-flex h-9 items-center rounded-[10px] bg-[#269D4D] px-3.5 text-[12px] font-bold text-white transition hover:bg-[#1E7A3C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#269D4D] focus-visible:ring-offset-2"
      >
        عرض الشكوى
      </button>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="إخفاء الإشعار"
        className="flex h-8 w-8 items-center justify-center rounded-full text-[#3973A8] transition hover:bg-white/70 hover:text-[#063B80] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#269D4D]"
      >
        <X size={16} strokeWidth={2.2} />
      </button>
    </div>
  );
}
