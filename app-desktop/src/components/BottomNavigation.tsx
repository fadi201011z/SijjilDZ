import { Headset, Home, Settings } from 'lucide-react';
import type { ReactNode } from 'react';
import { NavLink } from 'react-router-dom';
import { routes } from '../constants/routes';

export function BottomNavigation() {
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-50 mx-auto w-full max-w-[520px] px-2 sm:static sm:px-5 sm:pb-6"
      aria-label="التنقل السفلي"
    >
      <div className="safe-bottom rounded-t-[28px] border border-b-0 border-[#DCEEFF] bg-white/98 px-2 pt-2 shadow-[0_-8px_24px_rgba(7,86,173,0.08)] backdrop-blur sm:rounded-[24px] sm:border-b sm:px-4">
        <div className="mx-auto flex max-w-[420px] items-end justify-around gap-1">
          <NavItem to={routes.settings} label="الإعدادات" icon={<Settings size={24} strokeWidth={1.8} />} />
          <HomeNavItem />
          <NavItem to={routes.help} label="المساعدة" icon={<Headset size={24} strokeWidth={1.8} />} />
        </div>
      </div>
    </nav>
  );
}

function NavItem({
  to,
  label,
  icon,
}: {
  to: string;
  label: string;
  icon: ReactNode;
}) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `group flex min-w-[72px] flex-1 flex-col items-center gap-1 px-1 py-2 transition-colors min-[390px]:min-w-[84px] ${
          isActive ? 'text-[#0756AD]' : 'text-[#3973A8] hover:text-[#0756AD]'
        }`
      }
    >
      {({ isActive }) => (
        <>
          <span className={`transition-transform duration-200 ${isActive ? '-translate-y-0.5' : ''}`}>{icon}</span>
          <span className="text-[11px] font-semibold leading-none min-[390px]:text-[12px]">{label}</span>
          <span
            className={`mt-1 h-[3px] w-7 rounded-full transition-all duration-300 min-[390px]:w-8 ${
              isActive ? 'bg-[#0756AD] opacity-100 scale-100' : 'bg-transparent opacity-0 scale-50'
            }`}
          />
        </>
      )}
    </NavLink>
  );
}

function HomeNavItem() {
  return (
    <NavLink to={routes.home} end className="group flex min-w-[84px] flex-1 flex-col items-center px-1 pb-2 min-[390px]:min-w-[96px]">
      {({ isActive }) => (
        <>
          <span className="-mt-7 mb-1 flex h-[58px] w-[58px] items-center justify-center rounded-full bg-[#0756AD] text-white shadow-[0_10px_22px_rgba(7,86,173,0.38)] ring-[5px] ring-white transition-transform duration-200 group-hover:-translate-y-0.5 min-[390px]:h-[62px] min-[390px]:w-[62px]">
            <Home size={26} strokeWidth={1.9} />
          </span>
          <span className={`text-[11px] font-bold leading-none min-[390px]:text-[12px] ${isActive ? 'text-[#0756AD]' : 'text-[#3973A8]'}`}>
            الرئيسية
          </span>
          <span
            className={`mt-1 h-[3px] w-7 rounded-full transition-all duration-300 min-[390px]:w-8 ${
              isActive ? 'bg-[#0756AD] opacity-100 scale-100' : 'bg-transparent opacity-0 scale-50'
            }`}
          />
        </>
      )}
    </NavLink>
  );
}
