import { NavLink } from 'react-router-dom';
import type { ReactNode } from 'react';

type Props = {
  to: string;
  label: string;
  icon: ReactNode;
  onNavigate?: () => void;
  compact?: boolean;
  end?: boolean;
};

export function SidebarNavItem({ to, label, icon, onNavigate, compact = false, end = true }: Props) {
  return (
    <NavLink
      to={to}
      end={end}
      onClick={onNavigate}
      className={({ isActive }) =>
        [
          'group flex w-full flex-col items-center justify-center gap-1.5 rounded-[14px] border text-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1674CC]',
          compact ? 'min-h-[68px] px-1 py-2.5' : 'min-h-[70px] px-2 py-3',
          isActive
            ? 'border-[#C6DEFA] bg-[#DCEAFF] text-[#063B80] shadow-[0_5px_14px_rgba(7,86,173,0.10)]'
            : 'border-transparent bg-transparent text-[#3973A8] hover:bg-[#F0F7FF] hover:text-[#0756AD]',
        ].join(' ')
      }
    >
      {({ isActive }) => (
        <>
          <span
            className={[
              'flex items-center justify-center transition-transform duration-200 group-hover:-translate-y-0.5',
              compact ? 'h-6 w-6' : 'h-7 w-7',
              isActive ? 'text-[#063B80]' : 'text-[#1674CC]',
            ].join(' ')}
          >
            {icon}
          </span>
          <span
            className={[
              'font-bold leading-[1.25]',
              compact ? 'text-[10px]' : 'text-[11px] min-[900px]:text-[10.5px]',
              isActive ? 'text-[#063B80]' : 'text-[#3973A8] group-hover:text-[#0756AD]',
            ].join(' ')}
          >
            {label}
          </span>
          <span
            aria-hidden="true"
            className={[
              'h-[3px] rounded-full transition-all duration-300',
              compact ? 'w-6' : 'w-7',
              isActive ? 'bg-[#0756AD] opacity-100' : 'bg-transparent opacity-0',
            ].join(' ')}
          />
        </>
      )}
    </NavLink>
  );
}
