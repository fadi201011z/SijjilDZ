import { Mail } from 'lucide-react';

type Props = {
  value: string;
  onChange: (value: string) => void;
  error?: string | null;
  disabled?: boolean;
};

export function EmailInput({ value, onChange, error, disabled = false }: Props) {
  return (
    <div>
      <label htmlFor="admin-email" className="block text-[14px] font-bold text-[#063B80]">
        البريد الإلكتروني
      </label>
      <div
        className={`relative mt-2 rounded-[14px] border bg-white transition focus-within:ring-4 ${
          error
            ? 'border-[#E3A3A3] focus-within:border-[#D9534F] focus-within:ring-[#FBE9E9]'
            : 'border-[#D8E5F5] focus-within:border-[#1674CC] focus-within:ring-[#DCEAFF]/70'
        }`}
      >
        <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#1674CC]">
          <Mail size={20} strokeWidth={1.8} />
        </span>
        <input
          id="admin-email"
          type="email"
          dir="ltr"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="أدخل بريدك الإلكتروني"
          autoComplete="username"
          inputMode="email"
          spellCheck={false}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'admin-email-error' : undefined}
          className="h-[54px] w-full rounded-[14px] bg-transparent pr-12 pl-4 text-left text-[15px] text-[#063B80] outline-none placeholder:text-[#94A3B8] disabled:cursor-not-allowed disabled:opacity-70"
        />
      </div>
      {error && (
        <p id="admin-email-error" role="alert" className="mt-2 text-[13px] font-medium text-[#C0392B]">
          {error}
        </p>
      )}
    </div>
  );
}
