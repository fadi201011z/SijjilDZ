
import {
  ClipboardList,
  LogOut,
  QrCode,
  ShieldCheck,
  Home,
  Sparkles,
  ChevronLeft,
} from 'lucide-react';

import { useNavigate } from 'react-router-dom';
import { BrandLogo } from '../branding/BrandLogo';
import { ADMIN_NAV_ITEMS } from '../../constants/adminNav';
import { routes } from '../../constants/routes';
import { useAdminAuth } from '../../context/AdminAuthContext';

type Props = {
  pathname: string;
};

export function AdminTopBar({ pathname }: Props) {
  const { user, signOut } = useAdminAuth();
  const navigate = useNavigate();

  const activeItem = ADMIN_NAV_ITEMS.find(
    (item) => item.to === pathname
  );

  const isComplaintDetails =
    !activeItem &&
    pathname.startsWith(`${routes.adminComplaints}/`);

  const title =
    activeItem?.label ??
    (isComplaintDetails
      ? 'تفاصيل الشكوى'
      : 'لوحة التحكم الإدارية');

  const Icon =
    activeItem?.icon ??
    (isComplaintDetails ? ClipboardList : Home);

  function handleLogout() {
    signOut();
    navigate(routes.adminLogin, { replace: true });
  }

  return (
    <header
      dir="rtl"
      className="group/topbar relative isolate z-20 overflow-hidden rounded-[21px] border border-white/15 bg-gradient-to-l from-[#06336F] via-[#0756AD] to-[#1479CC] text-white shadow-[0_10px_35px_rgba(7,65,135,0.18)] transition-all duration-500 hover:shadow-[0_14px_42px_rgba(7,65,135,0.24)]"
    >
      {/* Background atmosphere */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-20 -top-32 h-72 w-72 rounded-full border border-white/[0.07] transition-transform duration-[1500ms] group-hover/top:scale-110" />

        <div className="absolute -left-10 -bottom-32 h-64 w-64 rounded-full bg-[#45B4FF]/15 blur-[65px]" />

        <div className="absolute right-[40%] -top-24 h-56 w-56 rounded-full bg-[#5CB9FF]/10 blur-[70px]" />

        <div className="absolute right-0 top-0 h-full w-full bg-[linear-gradient(115deg,transparent_25%,rgba(255,255,255,0.045)_50%,transparent_75%)] opacity-70" />

        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-l from-transparent via-white/25 to-transparent" />

        <div className="absolute right-0 top-0 h-full w-[3px] bg-gradient-to-b from-[#64C5FF] via-white/20 to-transparent opacity-70" />
      </div>

      <div className="relative flex min-h-[76px] items-center justify-between gap-3 px-3.5 py-3 sm:min-h-[82px] sm:px-5 lg:px-6">

        {/* Right: Brand and page title */}
        <div className="flex min-w-0 items-center gap-3 sm:gap-4">

          <div className="hidden shrink-0 transition-transform duration-300 hover:scale-105 sm:block">
            <BrandLogo compact />
          </div>

          <div className="hidden h-10 w-px shrink-0 bg-gradient-to-b from-transparent via-white/30 to-transparent sm:block" />

          {/* Page identity */}
          <div className="flex min-w-0 items-center gap-3">

            <div className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-[14px] border border-white/20 bg-white/[0.12] shadow-[inset_0_1px_0_rgba(255,255,255,0.15)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/[0.19] sm:h-11 sm:w-11">
              <div className="absolute inset-0 bg-gradient-to-br from-white/15 via-transparent to-transparent" />

              <Icon
                size={22}
                strokeWidth={1.8}
                className="relative z-10 text-white"
                aria-hidden="true"
              />
            </div>

            <div className="min-w-0">

              <div className="mb-1 flex items-center gap-2">
                <span className="text-[9px] font-bold tracking-[0.08em] text-blue-100/65 sm:text-[10px]">
                  النظام الإداري
                </span>

                <span className="hidden h-1 w-1 rounded-full bg-white/50 sm:block" />

                <span className="hidden text-[9px] font-medium text-blue-100/45 sm:block">
                  SAJJIL ADMIN
                </span>
              </div>

              <h1
                key={pathname}
                className="max-w-[155px] truncate text-[17px] font-black leading-tight tracking-tight text-white animate-in fade-in slide-in-from-right-2 duration-300 sm:max-w-[260px] sm:text-[21px] lg:text-[23px]"
              >
                {title}
              </h1>

              <div className="mt-1 hidden items-center gap-1.5 sm:flex">
                <Sparkles
                  size={10}
                  className="text-[#8CCEFF]"
                />

                <span className="text-[9px] font-medium text-blue-100/60">
                  إدارة ذكية، إجراءات أكثر كفاءة
                </span>
              </div>

            </div>
          </div>
        </div>

        {/* Left: Admin and logout */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">

          {/* Admin information */}
          {user && (
            <div className="group/admin hidden items-center gap-2.5 rounded-[13px] border border-white/10 bg-white/[0.07] px-2.5 py-2 transition-all duration-300 hover:border-white/20 hover:bg-white/[0.12] md:flex">

              <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-[11px] border border-white/15 bg-gradient-to-br from-white/20 to-white/[0.05] text-white shadow-inner">
                <ShieldCheck
                  size={19}
                  strokeWidth={1.8}
                />

                <span className="absolute -bottom-1 -right-1 h-2.5 w-2.5 rounded-full border-2 border-[#0756AD] bg-[#35DBA0]" />
              </div>

              <div className="min-w-0 max-w-[155px]">
                <p className="truncate text-[11px] font-extrabold text-white">
                  {user.displayName}
                </p>

                <p className="mt-0.5 truncate text-[9px] font-medium text-blue-100/65">
                  {user.role}
                </p>

                {user.qrCodePayload && (
                  <div className="mt-1.5 flex max-w-full items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.07] px-1.5 py-1">
                    <QrCode
                      size={11}
                      className="shrink-0 text-[#9DD6FF]"
                    />

                    <span
                      dir="ltr"
                      className="truncate text-[9px] font-bold text-blue-50/85"
                    >
                      {user.qrCodePayload}
                    </span>
                  </div>
                )}
              </div>

            </div>
          )}

          {/* Vertical separator */}
          <div className="hidden h-9 w-px bg-white/15 md:block" />

          {/* Logout */}
          <button
            type="button"
            onClick={handleLogout}
            className="group/logout relative inline-flex h-10 shrink-0 items-center justify-center gap-2 overflow-hidden rounded-[12px] border border-white/20 bg-white/[0.10] px-3 text-[11px] font-extrabold text-white shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/[0.19] hover:shadow-[0_7px_20px_rgba(0,0,0,0.15)] active:translate-y-0 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0756AD] sm:h-11 sm:px-4 sm:text-[12px]"
          >
            <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 group-hover/logout:translate-x-full" />

            <LogOut
              size={17}
              strokeWidth={1.9}
              className="relative transition-transform duration-300 group-hover/logout:-translate-x-1"
              aria-hidden="true"
            />

            <span className="relative hidden sm:inline">
              تسجيل الخروج
            </span>

            <span className="relative sm:hidden">
              خروج
            </span>
          </button>

        </div>
      </div>
    </header>
  );
}
