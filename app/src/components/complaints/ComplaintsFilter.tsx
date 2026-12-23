import { Check, ChevronDown, Filter } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  COMPLAINT_FILTER_OPTIONS,
  COMPLAINT_SORT_OPTIONS,
} from '../../constants/complaints';
import type { ComplaintFilterValue, ComplaintSortValue } from '../../types/complaint';

type Props = {
  filter: ComplaintFilterValue;
  onFilterChange: (value: ComplaintFilterValue) => void;
  sort: ComplaintSortValue;
  onSortChange: (value: ComplaintSortValue) => void;
  counts: Record<ComplaintFilterValue, number>;
};

export function ComplaintsFilter({
  filter,
  onFilterChange,
  sort,
  onSortChange,
  counts,
}: Props) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const activeLabel =
    COMPLAINT_FILTER_OPTIONS.find((option) => option.value === filter)?.label ??
    'جميع الشكاوى';

  useEffect(() => {
    if (!open) return;

    const handleOutside = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };

    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div ref={containerRef} className="relative">
        <button
          type="button"
          aria-haspopup="listbox"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="inline-flex h-11 items-center gap-2 rounded-[14px] bg-[#DCEAFF] px-4 text-[13px] font-extrabold text-[#0756AD] ring-1 ring-[#C5DCF5] transition hover:bg-[#CFE3FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1674CC] focus-visible:ring-offset-2 sm:text-[14px]"
        >
          <Filter size={18} strokeWidth={2.1} aria-hidden="true" />
          <span className="max-w-[130px] truncate sm:max-w-none">{activeLabel}</span>
          <ChevronDown
            size={16}
            strokeWidth={2.2}
            aria-hidden="true"
            className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          />
        </button>

        {open && (
          <div
            role="listbox"
            aria-label="تصفية الشكاوى"
            className="absolute right-0 top-[calc(100%+8px)] z-30 max-h-[360px] w-[286px] max-w-[86vw] overflow-y-auto rounded-[16px] border border-[#D5E4F8] bg-white p-1.5 shadow-[0_18px_44px_rgba(6,59,128,0.18)]"
          >
            {COMPLAINT_FILTER_OPTIONS.map((option) => {
              const selected = option.value === filter;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => {
                    onFilterChange(option.value);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between gap-2 rounded-[10px] px-3 py-2.5 text-right text-[12px] font-bold transition sm:text-[13px] ${
                    selected
                      ? 'bg-[#E7F1FD] text-[#0756AD]'
                      : 'text-[#3973A8] hover:bg-[#F5F9FF]'
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <Check
                      size={14}
                      strokeWidth={2.4}
                      aria-hidden="true"
                      className={selected ? 'text-[#0756AD]' : 'text-transparent'}
                    />
                    <span className="truncate">{option.label}</span>
                  </span>
                  <span className="shrink-0 rounded-full bg-white px-2 py-0.5 text-[11px] font-extrabold text-[#0756AD] ring-1 ring-[#DCEAFF]">
                    {counts[option.value]}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="relative min-w-[180px] flex-1 sm:max-w-[230px]">
        <label className="sr-only" htmlFor="complaint-sort">
          ترتيب الشكاوى
        </label>
        <select
          id="complaint-sort"
          value={sort}
          onChange={(event) => onSortChange(event.target.value as ComplaintSortValue)}
          className="h-11 w-full appearance-none rounded-[14px] border border-[#D5E4F8] bg-white pr-3 pl-9 text-[12px] font-bold text-[#063B80] outline-none transition focus:border-[#1674CC] focus:ring-2 focus:ring-[#DCEAFF] sm:text-[13px]"
        >
          {COMPLAINT_SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          size={16}
          strokeWidth={2.2}
          aria-hidden="true"
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#1674CC]"
        />
      </div>
    </div>
  );
}
