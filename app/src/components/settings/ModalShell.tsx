import { X } from 'lucide-react';
import { useEffect } from 'react';
import type { ReactNode } from 'react';

type Props = {
  open: boolean;
  title: string;
  description?: string;
  icon?: ReactNode;
  onClose: () => void;
  children: ReactNode;
  maxWidth?: string;
};

export function ModalShell({
  open,
  title,
  description,
  icon,
  onClose,
  children,
  maxWidth = 'max-w-[560px]',
}: Props) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      dir="rtl"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#063B80]/45 p-4 backdrop-blur-[3px]"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={`w-full ${maxWidth} overflow-hidden rounded-[22px] border border-[#D5E4F8] bg-white shadow-[0_28px_70px_rgba(6,59,128,0.24)]`}
      >
        <div className="flex items-start justify-between gap-3 border-b border-[#E6EFF8] bg-gradient-to-l from-[#F5F9FF] to-white px-6 py-4">
          <div className="flex items-start gap-3">
            {icon && (
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[#0756AD] text-white shadow-[0_6px_14px_rgba(7,86,173,0.2)]">
                {icon}
              </span>
            )}
            <div>
              <h2 className="text-[18px] font-extrabold text-[#063B80]">{title}</h2>
              {description && (
                <p className="mt-1 text-[12px] font-medium leading-6 text-[#5F7FA3]">{description}</p>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] text-[#5F7FA3] transition hover:bg-[#EAF3FF] hover:text-[#063B80] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1674CC]"
          >
            <X size={18} />
          </button>
        </div>
        <div className="px-6 py-5">{children}</div>
      </div>
    </div>
  );
}
