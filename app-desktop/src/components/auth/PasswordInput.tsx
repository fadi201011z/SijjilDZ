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
  const describedBy = error ? 'admin-password-error' : undefined;

  return (
    <div>
      <label htmlFor="admin-password" className="mb-2 block text-[13px] font-bold text-[#163B63]">
        كلمة المرور
      </label>
      <div className="group relative">
        <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#6F8AAA] transition-colors group-focus-within:text-[#1A6FCF]">
          <Lock size={18} strokeWidth={1.8} aria-hidden="true" />
        </span>
        <input
          id="admin-password"
          type={visible ? 'text' : 'password'}
          name="password"
          dir="ltr"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="أدخل كلمة المرور"
          autoComplete="current-password"
          spellCheck={false}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={`h-[52px] w-full rounded-[14px] border bg-[#FBFDFF] pr-11 pl-12 text-left text-[15px] text-[#0F2748] shadow-[inset_0_1px_2px_rgba(15,39,72,0.03)] outline-none transition-all duration-200 placeholder:text-[#9AA9BC] disabled:cursor-not-allowed disabled:bg-[#F7FAFD] disabled:text-[#7C8DA2] ${
            error
              ? 'border-[#E7C2C2] bg-[#FFF9F9] focus:border-[#D46A6A] focus:ring-4 focus:ring-[#D46A6A]/10'
              : 'border-[#D4E2F1] hover:border-[#AFCBE8] hover:bg-white focus:border-[#1A7AF2] focus:bg-white focus:ring-4 focus:ring-[#1A7AF2]/10'
          }`}
        />
        <button
          type="button"
          onClick={() => setVisible((current) => !current)}
          aria-label={visible ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
          aria-pressed={visible}
          disabled={disabled}
          className="absolute left-2.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-[10px] text-[#70859D] transition hover:bg-[#F0F6FF] hover:text-[#1A6FCF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A7AF2]/30 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {visible ? <EyeOff size={18} strokeWidth={1.8} /> : <Eye size={18} strokeWidth={1.8} />}
        </button>
      </div>
      {error && (
        <p id="admin-password-error" role="alert" className="mt-2 text-[12px] font-medium text-[#C45252]">
          {error}
        </p>
      )}
    </div>
  );
}
