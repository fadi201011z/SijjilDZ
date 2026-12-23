import { AlertCircle, Check, Eye, EyeOff, KeyRound, RefreshCw, UserPlus } from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { createEmployee, updateEmployee } from '../../services/qrAccessService';
import {
  EMPLOYEE_ROLE_LABELS,
  MAX_EMPLOYEES_PER_QR,
} from '../../types/qrAccess';
import type { EmployeeRole, QrAccessCode, QrEmployee } from '../../types/qrAccess';
import { generateSuggestedEmail, generateSuggestedPassword } from '../../utils/demoGenerators';
import { inputClass } from './QrCodeFormModal';
import { ModalShell } from './ModalShell';

type Props = {
  open: boolean;
  qrCode: QrAccessCode;
  editing: QrEmployee | null;
  onClose: () => void;
  onSaved: (message: string) => void;
};

const ROLES: EmployeeRole[] = ['intake_officer', 'complaint_reviewer', 'supervisor'];

export function EmployeeFormModal({ open, qrCode, editing, onClose, onSaved }: Props) {
  const [fullName, setFullName] = useState(editing?.fullName ?? '');
  const [email, setEmail] = useState(editing?.email ?? '');
  const [emailTouched, setEmailTouched] = useState(Boolean(editing));
  const [password, setPassword] = useState(editing ? '' : generateSuggestedPassword());
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState<EmployeeRole>(editing?.role ?? 'intake_officer');
  const [active, setActive] = useState(editing?.active ?? true);
  const [error, setError] = useState<string | null>(null);

  const handleNameChange = (value: string) => {
    setFullName(value);
    if (!editing && !emailTouched) {
      setEmail(value.trim().length >= 3 ? generateSuggestedEmail(value) : '');
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      if (editing) {
        const saved = await updateEmployee(editing.id, {
          fullName,
          email,
          ...(password ? { newPassword: password } : {}),
          role,
          active,
        });
        onSaved(`تم تحديث حساب الموظف ${saved.fullName}.`);
      } else {
        const saved = await createEmployee({
          qrCodeId: qrCode.id,
          fullName,
          email,
          password,
          role,
          active,
        });
        onSaved(
          `تمت إضافة حساب ${saved.employee.fullName} إلى رمز QR ${qrCode.code}. كلمة المرور: ${saved.initialPassword}`,
        );
      }
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'تعذر حفظ حساب الموظف.');
    }
  };

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title={editing ? 'تعديل حساب الموظف' : 'إضافة حساب موظف جديد'}
      description={`يُربط هذا الحساب برمز QR المحدد (بحد أقصى ${MAX_EMPLOYEES_PER_QR} حسابين لكل رمز) ويمكنه تسجيل الدخول إلى النظام الإداري.`}
      icon={<UserPlus size={20} strokeWidth={1.9} />}
      maxWidth="max-w-[600px]"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-[12px] border border-[#CFE3FA] bg-[#F2F8FF] px-4 py-2.5">
          <div className="flex items-center gap-2 text-[12px] font-bold text-[#063B80]">
            <span className="h-2 w-2 rounded-full bg-[#269D4D]" aria-hidden="true" />
            <span>رمز QR المرتبط:</span>
            <span dir="ltr" className="rounded-[6px] bg-white px-2 py-0.5 font-mono text-[12px] font-extrabold text-[#0756AD] ring-1 ring-[#DCEAFF]">
              {qrCode.code}
            </span>
          </div>
          <span className="text-[11px] font-medium text-[#5F7FA3]">{qrCode.label}</span>
        </div>

        <Field label="الاسم واللقب" required>
          <input
            value={fullName}
            onChange={(e) => handleNameChange(e.target.value)}
            placeholder="مثال: عبدالرحمان بن علية"
            className={inputClass}
            autoFocus
          />
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="البريد الإلكتروني (لتسجيل الدخول)" required>
            <input
              type="text"
              value={email}
              onChange={(e) => {
                setEmailTouched(true);
                setEmail(e.target.value.trim().toLowerCase());
              }}
              placeholder="name@sajjalek.test"
              dir="ltr"
              className={`${inputClass} text-left`}
            />
          </Field>

          <Field label="الدور الإداري" required>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as EmployeeRole)}
              className={inputClass}
            >
              {ROLES.map((r) => (
                <option key={r} value={r}>
                  {EMPLOYEE_ROLE_LABELS[r]}
                </option>
              ))}
            </select>
          </Field>
        </div>

        <Field label="كلمة المرور (لتسجيل الدخول)" required>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <KeyRound size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#7A93AF]" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                dir="ltr"
                className={`${inputClass} pr-9 text-left font-mono`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
                className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#7A93AF] transition hover:text-[#0756AD]"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            <button
              type="button"
              onClick={() => setPassword(generateSuggestedPassword())}
              title="توليد كلمة مرور"
              className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-[11px] border border-[#D5E4F8] bg-white px-3.5 text-[12px] font-bold text-[#0756AD] transition hover:bg-[#F0F7FF]"
            >
              <RefreshCw size={15} />
              <span>توليد</span>
            </button>
          </div>
        </Field>

        <label className="flex cursor-pointer items-center gap-2.5 select-none rounded-[11px] border border-[#E6EFF8] bg-[#F8FBFF] px-3.5 py-3">
          <input
            type="checkbox"
            checked={active}
            onChange={(e) => setActive(e.target.checked)}
            className="h-[17px] w-[17px] accent-[#0756AD]"
          />
          <span className="text-[12px] font-bold text-[#063B80]">
            الحساب نشط (يسمح له بتسجيل الدخول ومعالجة شكاوى هذا الرمز)
          </span>
        </label>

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
            <span>{editing ? 'حفظ التعديلات' : 'إضافة الحساب'}</span>
          </button>
        </div>
      </form>
    </ModalShell>
  );
}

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
