import { Search, X } from 'lucide-react';

type Props = {
  value: string;
  onChange: (value: string) => void;
  resultCount: number;
};

export function ComplaintsSearch({ value, onChange, resultCount }: Props) {
  return (
    <div className="flex min-w-0 flex-1 items-center gap-3">
      <div className="relative min-w-0 flex-1">
        <label className="sr-only" htmlFor="complaint-search">
          البحث في الشكاوى
        </label>
        <Search
          size={18}
          strokeWidth={2}
          aria-hidden="true"
          className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#1674CC]"
        />
        <input
          id="complaint-search"
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="ابحث برقم الشكوى أو العنوان..."
          className="h-11 w-full rounded-[14px] border border-[#D5E4F8] bg-white pr-10 pl-10 text-[13px] font-medium text-[#063B80] outline-none transition placeholder:text-[#8FA8C2] focus:border-[#1674CC] focus:ring-2 focus:ring-[#DCEAFF] sm:text-[14px]"
        />
        {value && (
          <button
            type="button"
            aria-label="مسح البحث"
            onClick={() => onChange('')}
            className="absolute left-3 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-[#F0F7FF] text-[#3973A8] transition hover:bg-[#DCEAFF] hover:text-[#0756AD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1674CC]"
          >
            <X size={14} strokeWidth={2.4} />
          </button>
        )}
      </div>
      <span className="shrink-0 whitespace-nowrap text-[12px] font-bold text-[#6E8BAE] sm:text-[13px]">
        {resultCount} نتيجة
      </span>
    </div>
  );
}
