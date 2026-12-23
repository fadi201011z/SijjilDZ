import { AlertCircle, Check, QrCode } from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { createQrCode, updateQrCode } from '../../services/qrAccessService';
import type { QrAccessCode, QrAccessStatus } from '../../types/qrAccess';
import { sanitizeQrPayload } from '../../utils/qrCodeGenerator';
import { ModalShell } from './ModalShell';
import { QrCodeVisual } from './QrCodeVisual';

type Props = {
  open: boolean;
  editing: QrAccessCode | null;
  onClose: () => void;
  onSaved: (message: string) => void;
};

export function QrCodeFormModal({ open, editing, onClose, onSaved }: Props) {
  const [label, setLabel] = useState(editing?.label ?? '');
  const [department, setDepartment] = useState(editing?.department ?? '');
  const [customCode, setCustomCode] = useState(editing?.code ?? '');
  const [notes, setNotes] = useState(editing?.notes ?? '');
  const [status, setStatus] = useState<QrAccessStatus>(editing?.status ?? 'active');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      if (editing) {
        const saved = await updateQrCode(editing.id, {
          label,
          department,
          notes,
          code: customCode.trim() ? sanitizeQrPayload(customCode) : undefined,
          status,
        });
        onSaved(`تم حفظ تعديلات رمز QR ${saved.code} بنجاح.`);
      } else {
        const saved = await createQrCode({
          label,
          department,
          notes,
          customCode: customCode.trim() || undefined,
          status,
        });
        onSaved(`تم إنشاء رمز QR ${saved.code} بنجاح.`);
      }
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'تعذر حفظ رمز QR.');
    }
  };

  const previewCode = sanitizeQrPayload(customCode);

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title={editing ? 'تعديل رمز QR' : 'إنشاء رمز QR جديد'}
      description="هذا رمز QR الذي يمسحه المواطن عند تقديم شكوايته، ويرتبط به حسابان إداريان كحد أقصى."
      icon={<QrCode size={20} strokeWidth={1.9} />}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Field label="اسم رمز QR / المكتب" required>
          <input
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            placeholder="مثال: مكتب استقبال الشكاوى — المقر الرئيسي"
            className={inputClass}
            autoFocus
          />
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="الإدارة / الفرع">
            <input
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              placeholder="مثال: مديرية الشكاوى"
              className={inputClass}
            />
          </Field>

          <Field label="محتوى رمز QR (اختياري)">
            <input
              value={customCode}
              onChange={(e) => setCustomCode(sanitizeQrPayload(e.target.value))}
              placeholder="يُنشأ تلقائياً إن تُرك فارغاً"
              dir="ltr"
              className={`${inputClass} text-left font-mono tracking-wider`}
            />
          </Field>
        </div>

        {previewCode && (
          <div className="rounded-[14px] border border-[#DCEAFF] bg-[#F8FBFF] px-4 py-3">
            <p className="mb-2 text-[11px] font-bold text-[#5F7FA3]">معاينة رمز QR</p>
            <div className="flex justify-center rounded-[8px] bg-white px-3 py-2">
              <QrCodeVisual value={previewCode} compact />
            </div>
            <p dir="ltr" className="mt-1 text-center font-mono text-[12px] font-bold text-[#0756AD]">
              {previewCode}
            </p>
          </div>
        )}

        {editing && (
          <Field label="حالة رمز QR">
            <div className="grid grid-cols-2 gap-2">
              <StatusChoice
                active={status === 'active'}
                onClick={() => setStatus('active')}
                label="نشط — يقبل الشكاوى"
              />
              <StatusChoice
                active={status === 'paused'}
                onClick={() => setStatus('paused')}
                label="متوقف مؤقتاً"
              />
            </div>
          </Field>
        )}

        <Field label="ملاحظات (اختياري)">
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={2}
            placeholder="وصف مكان تعليق رمز QR أو الغرض منه..."
            className={`${inputClass} min-h-[72px] resize-y py-2.5`}
          />
        </Field>

        {error && (
          <div role="alert" className="flex items-start gap-2 rounded-[12px] border border-[#F3CACA] bg-[#FFF7F7] px-3.5 py-2.5 text-[12px] font-bold text-[#B42318]">
            <AlertCircle size={16} className="mt-0.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="flex items-center justify-end gap-2 border-t border-[#E6EFF8] pt-4">
          <button
            type="button"
            onClick={onClose}
            className="h-10 rounded-[11px] border border-[#D5E4F8] bg-white px-5 text-[13px] font-bold text-[#5F7FA3] transition hover:bg-[#F5F9FF]"
          >
            إلغاء
          </button>
          <button
            type="submit"
            className="inline-flex h-10 items-center gap-2 rounded-[11px] bg-[#0756AD] px-5 text-[13px] font-bold text-white shadow-[0_8px_18px_rgba(7,86,173,0.2)] transition hover:bg-[#063B80] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1674CC]"
          >
            <Check size={16} />
            <span>{editing ? 'حفظ التعديلات' : 'إنشاء رمز QR'}</span>
          </button>
        </div>
      </form>
    </ModalShell>
  );
}

export const inputClass =
  'h-11 w-full rounded-[11px] border border-[#D5E4F8] bg-[#F8FBFF] px-3.5 text-[13px] font-medium text-[#063B80] outline-none transition placeholder:text-[#94A8BE] focus:border-[#1674CC] focus:bg-white focus:ring-2 focus:ring-[#DCEAFF]';

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[12px] font-bold text-[#063B80]">
        {label} {required && <span className="text-[#D9534F]">*</span>}
      </span>
      {children}
    </label>
  );
}

function StatusChoice({ active, onClick, label }: { active: boolean; onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`h-10 rounded-[11px] border text-[12px] font-bold transition ${
        active
          ? 'border-[#7BC89A] bg-[#EAF8EF] text-[#1E7A3C] ring-2 ring-[#D7F0E1]'
          : 'border-[#D5E4F8] bg-white text-[#5F7FA3] hover:bg-[#F8FBFF]'
      }`}
    >
      {label}
    </button>
  );
}
