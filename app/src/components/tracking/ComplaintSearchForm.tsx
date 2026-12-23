import { AlertCircle, LoaderCircle, Search } from 'lucide-react';

type Props = {
  value: string;
  onChange: (v: string) => void;
  onSubmit: () => void;
  loading: boolean;
  error: string | null;
};

export function ComplaintSearchForm({ value, onChange, onSubmit, loading, error }: Props) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
      className="mt-7 space-y-4"
    >
      <div>
        <label htmlFor="complaint-code" className="sr-only">
          رقم الشكوى أو الكود
        </label>
        <div
          className={`relative rounded-[18px] border bg-white shadow-[0_6px_18px_rgba(7,86,173,0.06)] transition ${
            error
              ? 'border-[#E8A5A5] ring-2 ring-[#FCE4E4]'
              : 'border-[#CFE0F2] focus-within:border-[#1674CC] focus-within:ring-2 focus-within:ring-[#DCEEFF]'
          }`}
        >
          <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#1674CC]">
            <Search size={22} strokeWidth={1.8} />
          </span>
          <input
            id="complaint-code"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="أدخل رقم الشكوى أو الكود"
            autoComplete="off"
            inputMode="text"
            dir="rtl"
            className="h-[56px] w-full rounded-[18px] bg-transparent pr-12 pl-4 text-[16px] text-[#063B80] outline-none placeholder:text-[#8FA8C2] sm:h-[60px] sm:text-[17px]"
          />
        </div>
        {error && (
          <div className="mt-3 flex items-start gap-2 px-1 text-[#C0392B]">
            <AlertCircle size={16} className="mt-0.5 shrink-0" />
            <p className="text-[13px] font-medium leading-6">{error}</p>
          </div>
        )}
      </div>

      <button
        type="submit"
        disabled={loading}
        className="group flex h-[56px] w-full items-center justify-center gap-3 rounded-[18px] bg-[#0756AD] px-6 text-[18px] font-bold text-white shadow-[0_10px_24px_rgba(7,86,173,0.28)] ring-1 ring-[#0A63C7]/30 transition duration-200 hover:bg-[#064E9C] hover:shadow-[0_14px_30px_rgba(7,86,173,0.34)] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1674CC] focus-visible:ring-offset-2 sm:h-[60px] sm:text-[20px]"
      >
        {loading ? (
          <>
            <LoaderCircle size={22} className="animate-spin text-white" />
            <span className="text-white">جارٍ البحث...</span>
          </>
        ) : (
          <>
            <span className="text-white">متابعة الشكوى</span>
            <Search size={20} className="text-white" />
          </>
        )}
      </button>
    </form>
  );
}
