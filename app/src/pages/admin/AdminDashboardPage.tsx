import { ShieldCheck } from 'lucide-react';
import { Navigate } from 'react-router-dom';
import { routes } from '../../constants/routes';
import { useAdminAuth } from '../../context/AdminAuthContext';

export function AdminDashboardPage() {
  const { user } = useAdminAuth();

  if (!user) {
    return <Navigate to={routes.adminLogin} replace />;
  }

  return (
    <div dir="rtl" className="w-full text-[#063B80]">
      <div className="mx-auto w-full max-w-[1100px]">
        <div className="rounded-[24px] border border-[#D8E5F5] bg-white p-7 shadow-[0_16px_40px_rgba(7,86,173,0.08)] sm:p-10">
          <div className="flex items-start gap-4">
            <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-[16px] bg-[#DCEAFF] text-[#0756AD] ring-1 ring-[#CFE0F5]">
              <ShieldCheck size={28} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-[28px] font-extrabold leading-snug text-[#063B80] sm:text-[32px]">
                مرحباً بك في لوحة التحكم
              </h2>
              <p className="mt-2 text-[16px] font-medium text-[#64748B]">
                يمكنك من هنا متابعة الشكاوى وإدارة النظام.
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-4 rounded-[20px] border border-[#DCEAFF] bg-[#F4F8FF] p-6 sm:grid-cols-3">
            <div>
              <p className="text-[13px] font-semibold text-[#64748B]">اسم المستخدم</p>
              <p className="mt-2 text-[17px] font-bold text-[#063B80]">{user.displayName}</p>
            </div>
            <div>
              <p className="text-[13px] font-semibold text-[#64748B]">الصلاحية</p>
              <p className="mt-2 text-[17px] font-bold text-[#063B80]">{user.role}</p>
            </div>
            <div className="sm:text-left">
              <p className="text-[13px] font-semibold text-[#64748B]">البريد الإلكتروني</p>
              <p className="mt-2 text-[15px] font-bold text-[#063B80]" dir="ltr">
                {user.email}
              </p>
            </div>
          </div>

          <p className="mt-8 text-[13px] font-medium leading-6 text-[#94A3B8]">
            هذه لوحة تجريبية لاختبار عملية الدخول والخروج فقط. لم يتم بناء صلاحيات إدارية أو ربط بخادم حقيقي بعد.
          </p>
        </div>
      </div>
    </div>
  );
}
