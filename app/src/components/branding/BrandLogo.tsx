import { FileCheck } from 'lucide-react';

export function BrandLogo({
  dark = false,
  compact = false,
  showTagline = false,
}: {
  dark?: boolean;
  compact?: boolean;
  showTagline?: boolean;
}) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex items-center gap-3">
        <span
          className={`inline-flex items-center justify-center rounded-[14px] ${
            compact ? 'h-10 w-10' : 'h-12 w-12'
          } ${
            dark
              ? 'bg-[#0756AD]/10 text-[#0756AD] ring-1 ring-[#DCEAFF]'
              : 'bg-white/12 text-white ring-1 ring-white/20'
          }`}
        >
          <FileCheck size={compact ? 22 : 28} strokeWidth={1.8} />
        </span>
        <span
          className={`font-extrabold leading-none tracking-tight ${
            compact ? 'text-[28px]' : 'text-[38px]'
          } ${dark ? 'text-[#063B80]' : 'text-white'}`}
        >
          سجلك
        </span>
      </div>
      {showTagline && (
        <p className={`text-[15px] font-medium ${dark ? 'text-[#64748B]' : 'text-[#DCEAFF]'}`}>
          شكايتك .. تتابعها بسهولة
        </p>
      )}
    </div>
  );
}
