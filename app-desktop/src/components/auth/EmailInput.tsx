import { Mail } from 'lucide-react';

type Props = {
  value: string;
  onChange: (value: string) => void;
  error?: string | null;
  disabled?: boolean;
};

export function EmailInput({ value, onChange, error, disabled = false }: Props) {
  const describedBy = error ? 'admin-email-error' : undefined;

  return (
    <div>
      <label htmlFor="admin-email" className="mb-2 block text-[13px] font-bold text-[#163B63]">
        البريد الإلكتروني
      </label>
      <div className="group relative">
        <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#6F8AAA] transition-colors group-focus-within:text-[#1A6FCF]">
          <Mail size={18} strokeWidth={1.8} aria-hidden="true" />
        </span>
        <input
          id="admin-email"
          type="email"
          name="email"
          dir="ltr"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="name@example.gov"
          autoComplete="username"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={`h-[52px] w-full rounded-[14px] border bg-[#FBFDFF] pr-11 pl-4 text-left text-[15px] text-[#0F2748] shadow-[inset_0_1px_2px_rgba(15,39,72,0.03)] outline-none transition-all duration-200 placeholder:text-[#9AA9BC] disabled:cursor-not-allowed disabled:bg-[#F7FAFD] disabled:text-[#7C8DA2] ${
            error
              ? 'border-[#E7C2C2] bg-[#FFF9F9] focus:border-[#D46A6A] focus:ring-4 focus:ring-[#D46A6A]/10'
              : 'border-[#D4E2F1] hover:border-[#AFCBE8] hover:bg-white focus:border-[#1A7AF2] focus:bg-white focus:ring-4 focus:ring-[#1A7AF2]/10'
          }`}
        />
      </div>
      {error && (
        <p id="admin-email-error" role="alert" className="mt-2 text-[12px] font-medium text-[#C45252]">
          {error}
        </p>
      )}
    </div>
  );
}
