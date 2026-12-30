import {
  ClipboardList,
  Home,
  LogOut,
  QrCode,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

import { useNavigate } from 'react-router-dom';
import { ADMIN_NAV_ITEMS } from '../../constants/adminNav';
import { routes } from '../../constants/routes';
import { useAdminAuth } from '../../context/AdminAuthContext';

type Props = {
  pathname: string;
};

export function AdminTopBar({ pathname }: Props) {
  const { user, signOut } = useAdminAuth();
  const navigate = useNavigate();

  const activeItem = ADMIN_NAV_ITEMS.find((item) => item.to === pathname);

  const isComplaintDetails =
    !activeItem && pathname.startsWith(`${routes.adminComplaints}/`);

  const title =
    activeItem?.label ??
    (isComplaintDetails ? 'تفاصيل الشكوى' : 'لوحة التحكم الإدارية');

  const Icon = activeItem?.icon ?? (isComplaintDetails ? ClipboardList : Home);

  function handleLogout() {
    signOut();
    navigate(routes.adminLogin, { replace: true });
  }

  return (
    <header
      dir="rtl"
      className="relative z-20 flex h-[76px] shrink-0 items-center justify-between gap-3 px-3.5 text-white md:h-[88px] md:px-5 lg:px-6"
    >
      {/* Right: page identity (the single brand sits at the top of the merged sidebar column) */}
      <div className="flex min-w-0 items-center gap-3 pr-12 md:pr-0">
        <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-[14px] border border-white/20 bg-white/[0.10] shadow-[inset_0_1px_0_rgba(255,255,255,0.20)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/[0.17] md:h-11 md:w-11">
          <Icon size={21} strokeWidth={1.85} className="text-white" aria-hidden="true" />
        </div>

        <div className="min-w-0">
          <div className="mb-0.5 flex items-center gap-2">
            <span className="text-[9px] font-bold tracking-[0.08em] text-[#A9CEF2]">
              النظام الإداري
            </span>
            <span className="hidden h-1 w-1 rounded-full bg-white/45 sm:block" />
            <span className="hidden text-[9px] font-medium text-[#90BAE4] sm:block">
              SAJJIL ADMIN
            </span>
          </div>

          <h1
            key={pathname}
            className="max-w-[160px] truncate text-[17px] font-black leading-tight tracking-tight text-white topbar-title-in sm:max-w-[280px] md:text-[21px]"
          >
            {title}
          </h1>

          <div className="mt-0.5 hidden items-center gap-1.5 md:flex">
            <Sparkles size={10} className="text-[#8CCEFF]" />
            <span className="text-[9px] font-medium text-[#9BC2E8]">
              إدارة ذكية، إجراءات أكثر كفاءة
            </span>
          </div>
        </div>
      </div>

      {/* Left: admin identity and logout */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        {user && (
          <div className="group/admin relative hidden items-center gap-3 overflow-hidden rounded-[16px] border border-white/14 bg-[linear-gradient(135deg,rgba(255,255,255,0.14)_0%,rgba(255,255,255,0.06)_100%)] px-3 py-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_8px_20px_rgba(3,24,56,0.16)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-white/28 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.26),0_12px_28px_rgba(3,24,56,0.22)] lg:flex">
            <div className="pointer-events-none absolute -left-6 -top-6 h-16 w-16 rounded-full bg-[#7DD4FF]/20 blur-2xl transition-opacity duration-300 group-hover/admin:opacity-100" />

            <div className="relative h-10 w-10 shrink-0">
              <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-[13px] border border-[#A9DEFF]/30 bg-white/[0.08] shadow-[inset_0_1px_0_rgba(255,255,255,0.28)] ring-1 ring-white/10">
                <img
                  src="/brand-mark.png"
                  alt="شعار سجلك"
                  className="h-full w-full object-cover"
                  draggable={false}
                />
              </div>
              <span className="absolute -bottom-0.5 -left-0.5 z-10 flex h-3.5 w-3.5 items-center justify-center">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#35DBA0]/45" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full border-[1.5px] border-[#0A3E7A] bg-[#35DBA0] shadow-[0_0_8px_rgba(53,219,160,0.85)]" />
              </span>
            </div>

            <div className="relative min-w-0">
              <div className="flex items-center gap-2">
                <p className="max-w-[150px] truncate text-[12px] font-extrabold tracking-tight text-white">
                  {user.displayName}
                </p>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/12 bg-white/[0.08] px-2 py-0.5 text-[9px] font-semibold text-[#CFE8FB]">
                  <ShieldCheck size={10} className="text-[#8DD8FF]" />
                  {user.role}
                </span>
              </div>

              <div className="mt-1 flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 text-[9px] font-medium text-[#9BC4E8]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#35DBA0] shadow-[0_0_8px_rgba(53,219,160,0.8)]" />
                  حساب نشط
                </span>

                {user.qrCodePayload && (
                  <span className="inline-flex max-w-[140px] items-center gap-1.5 rounded-md border border-white/10 bg-[#041B3D]/25 px-1.5 py-0.5">
                    <QrCode size={10} className="shrink-0 text-[#9DD6FF]" />
                    <span dir="ltr" className="truncate text-[9px] font-semibold text-blue-50/85">
                      {user.qrCodePayload}
                    </span>
                  </span>
                )}
              </div>
            </div>
          </div>
        )}

        <div className="hidden h-9 w-px bg-gradient-to-b from-transparent via-white/25 to-transparent lg:block" />

        <button
          type="button"
          onClick={handleLogout}
          className="group/logout relative inline-flex h-10 shrink-0 items-center justify-center gap-2 overflow-hidden rounded-[13px] border border-white/20 bg-white/[0.10] px-3 text-[11px] font-extrabold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FFB9C6]/35 hover:bg-[#FF5A76]/14 hover:shadow-[0_8px_22px_rgba(40,8,16,0.18)] active:translate-y-0 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:h-11 sm:px-4 sm:text-[12px]"
        >
          <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/12 to-transparent transition-transform duration-700 group-hover/logout:translate-x-full" />
          <LogOut
            size={17}
            strokeWidth={1.9}
            className="relative transition-transform duration-300 group-hover/logout:-translate-x-1"
            aria-hidden="true"
          />
          <span className="relative hidden sm:inline">تسجيل الخروج</span>
          <span className="relative sm:hidden">خروج</span>
        </button>
      </div>
    </header>
  );
}
