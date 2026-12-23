import { House, LockKeyhole, ShieldAlert } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { routes } from '../../constants/routes';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { AuthBootScreen } from './RequireAdminAuth';

const REDIRECT_SECONDS = 5;

/**
 * Settings are reserved for the main system administrator.
 * Employees linked to a QR code see an explicit no-permissions notice and are
 * redirected to the admin home page after 5 seconds.
 */
export function RequireSystemAdmin({ children }: { children: ReactNode }) {
  const { user, initializing } = useAdminAuth();
  const navigate = useNavigate();

  if (initializing) return <AuthBootScreen />;

  return <NoPermissionGate user={user} navigate={navigate}>{children}</NoPermissionGate>;
}

function NoPermissionGate({
  user,
  navigate,
  children,
}: {
  user: ReturnType<typeof useAdminAuth>['user'];
  navigate: ReturnType<typeof useNavigate>;
  children: ReactNode;
}) {
  const [secondsLeft, setSecondsLeft] = useState(REDIRECT_SECONDS);

  useEffect(() => {
    if (user?.isSystemAdmin || secondsLeft === 0) return;
    const timer = window.setTimeout(() => setSecondsLeft((prev) => Math.max(0, prev - 1)), 1000);
    return () => window.clearTimeout(timer);
  }, [user?.isSystemAdmin, secondsLeft]);

  useEffect(() => {
    if (!user?.isSystemAdmin && secondsLeft === 0) {
      navigate(routes.adminDashboard, { replace: true });
    }
  }, [user?.isSystemAdmin, secondsLeft, navigate]);

  if (user?.isSystemAdmin) return <>{children}</>;

  return (
    <div dir="rtl" className="flex min-h-[68vh] w-full items-center justify-center px-4 py-8">
      <div className="w-full max-w-[540px] overflow-hidden rounded-[24px] border border-[#D5E4F8] bg-white shadow-[0_18px_46px_rgba(7,86,173,0.11)]">
        <div className="relative overflow-hidden bg-gradient-to-l from-[#0756AD] via-[#0A63C7] to-[#063B80] px-6 py-7 text-center text-white">
          <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -left-12 -bottom-16 h-44 w-44 rounded-full bg-white/5" />
          <span className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-[18px] bg-white/14 ring-1 ring-white/25">
            <LockKeyhole size={32} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <h1 className="relative mt-4 text-[24px] font-extrabold">لا تتمتلك صلاحيات</h1>
          <p className="relative mt-2 text-[13px] font-medium leading-6 text-[#DCEAFF]">
            هذا القسم مخصص لمدير النظام فقط، وحساب الموظف المرتبط برمز QR لا يملك صلاحية الدخول إلى الإعدادات.
          </p>
        </div>

        <div className="space-y-4 px-6 py-6 text-center">
          <div className="flex items-center justify-center gap-2 rounded-[12px] bg-[#FFF7EC] px-4 py-3 text-[12px] font-bold text-[#A05F00] ring-1 ring-[#F5D9A8]">
            <ShieldAlert size={17} className="shrink-0" aria-hidden="true" />
            <span>جارٍ تحويلك إلى الصفحة الرئيسية خلال {secondsLeft} ثوانٍ...</span>
          </div>

          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#EAF3FF]">
            <div
              className="h-full rounded-full bg-[#0756AD] transition-all duration-1000 ease-linear"
              style={{ width: `${((REDIRECT_SECONDS - secondsLeft) / REDIRECT_SECONDS) * 100}%` }}
            />
          </div>

          <button
            type="button"
            onClick={() => navigate(routes.adminDashboard, { replace: true })}
            className="inline-flex h-11 items-center gap-2 rounded-[12px] bg-[#0756AD] px-6 text-[13px] font-extrabold text-white shadow-[0_8px_18px_rgba(7,86,173,0.2)] transition hover:bg-[#063B80] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1674CC]"
          >
            <House size={17} />
            <span>العودة إلى الصفحة الرئيسية الآن</span>
          </button>
        </div>
      </div>
    </div>
  );
}
