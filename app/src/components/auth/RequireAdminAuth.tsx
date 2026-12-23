import { Loader2 } from 'lucide-react';
import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { routes } from '../../constants/routes';
import { useAdminAuth } from '../../context/AdminAuthContext';

export function RequireAdminAuth({ children }: { children: ReactNode }) {
  const { user, initializing } = useAdminAuth();

  if (initializing) return <AuthBootScreen />;

  if (!user) {
    return <Navigate to={routes.adminLogin} replace />;
  }

  return <>{children}</>;
}

export function AuthBootScreen() {
  return (
    <div dir="rtl" className="flex min-h-[60vh] w-full items-center justify-center">
      <div className="flex items-center gap-3 rounded-[14px] border border-[#D5E4F8] bg-white px-6 py-4 shadow-[0_10px_28px_rgba(7,86,173,0.08)]">
        <Loader2 size={20} className="animate-spin text-[#0756AD]" aria-hidden="true" />
        <span className="text-[13px] font-bold text-[#063B80]">جارٍ التحقق من الجلسة...</span>
      </div>
    </div>
  );
}
