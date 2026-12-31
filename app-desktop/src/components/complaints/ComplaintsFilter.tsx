import { Check, ChevronDown, SlidersHorizontal } from 'lucide-react';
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
    <div className="flex flex-wrap items-end gap-3">
      <div ref={containerRef} className="relative">
        <span className="mb-1.5 block text-[10px] font-bold tracking-wide text-[#7A93AF]">
          تصفية حسب الحالة
        </span>
        <button
          type="button"
          aria-haspopup="listbox"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="inline-flex h-11 min-w-[190px] items-center gap-2.5 rounded-[14px] border border-[#CFE0F3] bg-[linear-gradient(180deg,#F6FAFF_0%,#EDF5FF_100%)] px-4 text-[13px] font-extrabold text-[#0A4F9C] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] transition-all duration-200 hover:border-[#AFCBEA] hover:shadow-[0_6px_16px_rgba(11,79,156,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1674CC] focus-visible:ring-offset-2 sm:text-[13px]"
        >
          <SlidersHorizontal size={17} strokeWidth={2} aria-hidden="true" className="text-[#1674CC]" />
          <span className="max-w-[150px] truncate">{activeLabel}</span>
          <ChevronDown
            size={16}
            strokeWidth={2.2}
            aria-hidden="true"
            className={`mr-auto text-[#5C86B2] transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          />
        </button>

        {open && (
          <div
            role="listbox"
            aria-label="تصفية الشكاوى"
            className="absolute right-0 top-[calc(100%+8px)] z-30 max-h-[360px] w-[292px] max-w-[86vw] overflow-y-auto rounded-[16px] border border-[#D5E4F8] bg-white p-1.5 shadow-[0_18px_44px_rgba(6,59,128,0.16)]"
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
                      ? 'bg-[linear-gradient(135deg,#EDF5FF_0%,#E6F0FB_100%)] text-[#0756AD] ring-1 ring-[#D6E6F7]'
                      : 'text-[#3F6F9E] hover:bg-[#F6FAFF]'
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <Check
                      size={14}
                      strokeWidth={2.4}
                      aria-hidden="true"
                      className={selected ? 'text-[#1674CC]' : 'text-transparent'}
                    />
                    <span className="truncate">{option.label}</span>
                  </span>
                  <span className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-extrabold ring-1 ${
                    selected ? 'bg-white text-[#0756AD] ring-[#CFE0F5]' : 'bg-[#F4F8FD] text-[#5F7FA3] ring-[#E1EBF6]'
                  }`}>
                    {counts[option.value]}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="relative min-w-[190px] flex-1 sm:max-w-[240px]">
        <label className="mb-1.5 block text-[10px] font-bold tracking-wide text-[#7A93AF]" htmlFor="complaint-sort">
          ترتيب الشكاوى
        </label>
        <select
          id="complaint-sort"
          value={sort}
          onChange={(event) => onSortChange(event.target.value as ComplaintSortValue)}
          className="h-11 w-full appearance-none rounded-[14px] border border-[#D5E4F8] bg-white pr-3.5 pl-9 text-[12px] font-bold text-[#063B80] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] outline-none transition focus:border-[#1674CC] focus:ring-2 focus:ring-[#DCEAFF] sm:text-[13px]"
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
          className="pointer-events-none absolute left-3 top-[calc(50%+10px)] -translate-y-1/2 text-[#5C86B2]"
        />
      </div>
    </div>
  );
}
