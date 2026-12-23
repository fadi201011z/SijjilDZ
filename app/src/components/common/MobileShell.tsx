import type { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';

export function MobileShell({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`min-h-svh bg-[#EAF2FA] text-[#063B80] ${className}`}>
      <div className="mx-auto flex min-h-svh w-full max-w-[520px] flex-col bg-[#F5F9FF] shadow-[0_0_0_1px_rgba(7,86,173,0.04)] sm:my-4 sm:min-h-[900px] sm:rounded-[34px] sm:shadow-[0_20px_60px_rgba(7,86,173,0.12)]">
        {children}
      </div>
    </div>
  );
}

export function BackIconButton({
  onClick,
  label = 'رجوع',
}: {
  onClick?: () => void;
  label?: string;
}) {
  const navigate = useNavigate();
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick ?? (() => navigate(-1))}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#0756AD] shadow-[0_6px_16px_rgba(6,59,128,0.18)] ring-1 ring-[#DCEEFF] transition hover:bg-[#F0F7FF] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
