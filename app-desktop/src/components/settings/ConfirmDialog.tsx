import { AlertTriangle } from 'lucide-react';
import { ModalShell } from './ModalShell';

type Props = {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  onConfirm: () => void;
  onClose: () => void;
};

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = 'تأكيد الحذف',
  onConfirm,
  onClose,
}: Props) {
  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title={title}
      icon={<AlertTriangle size={20} strokeWidth={1.9} />}
      maxWidth="max-w-[440px]"
    >
      <p className="text-[13px] font-medium leading-7 text-[#4F7DAA]">{description}</p>
      <div className="mt-5 flex items-center justify-end gap-2 border-t border-[#E6EFF8] pt-4">
        <button
          type="button"
          onClick={onClose}
          className="h-10 rounded-[11px] border border-[#D5E4F8] bg-white px-5 text-[13px] font-bold text-[#5F7FA3] transition hover:bg-[#F5F9FF]"
        >
          إلغاء
        </button>
        <button
          type="button"
          onClick={() => {
            onConfirm();
            onClose();
          }}
          className="h-10 rounded-[11px] bg-[#C0392B] px-5 text-[13px] font-bold text-white shadow-[0_8px_18px_rgba(192,57,43,0.2)] transition hover:bg-[#A93226] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A5A5]"
        >
          {confirmLabel}
        </button>
      </div>
    </ModalShell>
  );
}
