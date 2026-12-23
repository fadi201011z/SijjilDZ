import { Eye, EyeOff, Lock } from 'lucide-react';
import { useState } from 'react';

type Props = {
  value: string;
  onChange: (value: string) => void;
  error?: string | null;
  disabled?: boolean;
};

export function PasswordInput({ value, onChange, error, disabled = false }: Props) {
  const [visible, setVisible] = useState(false);

  return (
    <div>
      <label htmlFor="admin-password" className="block text-[14px] font-bold text-[#063B80]">
        كلمة المرور
      </label>
      <div
        className={`relative mt-2 rounded-[14px] border bg-white transition focus-within:ring-4 ${
          error
            ? 'border-[#E3A3A3] focus-within:border-[#D9534F] focus-within:ring-[#FBE9E9]'
            : 'border-[#D8E5F5] focus-within:border-[#1674CC] focus-within:ring-[#DCEAFF]/70'
        }`}
      >
        <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#1674CC]">
          <Lock size={20} strokeWidth={1.8} />
        </span>
        <input
          id="admin-password"
          type={visible ? 'text' : 'password'}
          dir="ltr"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="أدخل كلمة المرور"
          autoComplete="current-password"
          spellCheck={false}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'admin-password-error' : undefined}
          className="h-[54px] w-full rounded-[14px] bg-transparent pr-12 pl-12 text-left text-[15px] text-[#063B80] outline-none placeholder:text-[#94A3B8] disabled:cursor-not-allowed disabled:opacity-70"
        />
        <button
          type="button"
          onClick={() => setVisible((current) => !current)}
          aria-label={visible ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
          aria-pressed={visible}
          disabled={disabled}
          className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-[10px] text-[#64748B] transition hover:bg-[#F0F7FF] hover:text-[#0756AD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1674CC] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {visible ? <EyeOff size={19} strokeWidth={1.8} /> : <Eye size={19} strokeWidth={1.8} />}
        </button>
      </div>
      {error && (
        <p id="admin-password-error" role="alert" className="mt-2 text-[13px] font-medium text-[#C0392B]">
          {error}
        </p>
      )}
    </div>
  );
}
