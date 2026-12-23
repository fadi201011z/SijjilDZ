import { ClipboardList, LogOut, QrCode } from 'lucide-react';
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

  const activeItem = ADMIN_NAV_ITEMS.find((item) => item.to === pathname);
  const isComplaintDetails =
    !activeItem && pathname.startsWith(`${routes.adminComplaints}/`);
  const title = activeItem?.label ?? (isComplaintDetails ? 'تفاصيل الشكوى' : 'لوحة التحكم الإدارية');
  const Icon = activeItem?.icon ?? (isComplaintDetails ? ClipboardList : undefined);

  function handleLogout() {
    signOut();
    navigate(routes.adminLogin, { replace: true });
  }

  return (
    <header className="relative overflow-hidden rounded-[20px] bg-gradient-to-l from-[#0756AD] via-[#0A63C7] to-[#063B80] text-white shadow-[0_14px_34px_rgba(7,86,173,0.18)] ring-1 ring-[#0A63C7]/20">
      {/* Decorative shapes for a professional admin header */}
      <div className="pointer-events-none absolute -left-10 -top-14 h-44 w-44 rounded-full border border-white/10" />
      <div className="pointer-events-none absolute left-24 top-1/2 h-20 w-20 -translate-y-1/2 rounded-full bg-white/5" />
      <div className="pointer-events-none absolute -right-8 -bottom-10 h-36 w-36 rounded-[36px] rotate-12 border border-white/10 bg-white/5" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-white/15" />

      <div className="relative flex min-h-[76px] flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-7">
        <div className="flex min-w-0 items-center gap-4">
          <div className="hidden sm:block">
            <BrandLogo compact />
          </div>
          <span className="hidden h-10 w-px bg-white/20 sm:block" aria-hidden="true" />

          <div className="flex min-w-0 items-center gap-3">
            {Icon && (
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-white/12 text-white ring-1 ring-white/15">
                <Icon size={20} strokeWidth={1.9} aria-hidden="true" />
              </span>
            )}
            <div className="min-w-0">
              <p className="text-[11px] font-semibold text-[#DCEAFF]/90">النظام الإداري</p>
              <h1 className="truncate text-[20px] font-extrabold leading-tight text-white sm:text-[22px]">
                {title}
              </h1>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {user && (
            <div className="hidden text-left md:block">
              <p className="text-[13px] font-bold text-white">{user.displayName}</p>
              <p className="text-[11px] font-medium text-[#DCEAFF]/85">{user.role}</p>
              {user.qrCodePayload && (
                <p className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-white/12 px-2.5 py-0.5 text-[10px] font-bold text-[#DCEAFF] ring-1 ring-white/20">
                  <QrCode size={12} aria-hidden="true" />
                  <span dir="ltr">{user.qrCodePayload}</span>
                </p>
              )}
            </div>
          )}
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex h-11 items-center gap-2 rounded-[12px] bg-white/10 px-4 text-[14px] font-bold text-white ring-1 ring-white/20 transition hover:bg-white/18 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:px-5"
          >
            <LogOut size={18} strokeWidth={1.9} aria-hidden="true" />
            <span>تسجيل الخروج</span>
          </button>
        </div>
      </div>
    </header>
  );
}
