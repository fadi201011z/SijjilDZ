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
      <div className="relative">
        <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#6A86A6]">
          <Mail size={19} strokeWidth={1.8} aria-hidden="true" />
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
          className={`h-[52px] w-full rounded-xl border bg-white pr-11 pl-4 text-left text-[15px] text-[#0F2748] outline-none transition placeholder:text-[#9AA9BC] disabled:cursor-not-allowed disabled:bg-[#F7FAFD] disabled:text-[#7C8DA2] ${
            error
              ? 'border-[#E3B8B8] focus:border-[#D46A6A] focus:ring-4 focus:ring-[#D46A6A]/10'
              : 'border-[#D4E1F0] hover:border-[#9FBCD9] focus:border-[#0B5CAD] focus:ring-4 focus:ring-[#0B5CAD]/10'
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
