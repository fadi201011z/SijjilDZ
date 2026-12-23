import { Link } from 'react-router-dom';
import { Monitor } from 'lucide-react';
import { BrandLogo } from '../../components/branding/BrandLogo';
import { routes } from '../../constants/routes';

export function AdminUnavailablePage() {
  return (
    <div dir="rtl" className="flex min-h-svh w-full flex-col items-center justify-center bg-[#F4F8FF] px-6 text-center text-[#063B80]">
      <BrandLogo dark showTagline />

      <div className="mt-9 w-full max-w-[460px] rounded-[24px] border border-[#D8E5F5] bg-white p-8 shadow-[0_16px_40px_rgba(7,86,173,0.08)]">
        <span className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-[20px] bg-[#DCEAFF] text-[#0756AD] ring-1 ring-[#CFE0F5]">
          <Monitor size={30} strokeWidth={1.8} aria-hidden="true" />
        </span>
        <h1 className="mt-6 text-[24px] font-extrabold leading-snug">القسم الإداري متاح على الكمبيوتر فقط</h1>
        <p className="mt-3 text-[15px] font-medium leading-7 text-[#64748B]">
          من فضلك افتح صفحة تسجيل الدخول الإداري من جهاز كمبيوتر للوصول إلى لوحة التحكم.
        </p>

        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            to={routes.home}
            className="inline-flex h-12 items-center justify-center rounded-[12px] border border-[#D8E5F5] bg-white px-6 text-[14px] font-bold text-[#0756AD] transition hover:bg-[#F0F7FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1674CC]"
          >
            العودة إلى الرئيسية
          </Link>
          <Link
            to={routes.adminLogin}
            className="hidden h-12 items-center justify-center rounded-[12px] bg-[#0756AD] px-6 text-[14px] font-bold text-white shadow-[0_8px_20px_rgba(7,86,173,0.2)] transition hover:bg-[#063B80] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#DCEAFF] md:inline-flex"
          >
            فتح تسجيل الدخول الإداري
          </Link>
        </div>
      </div>
    </div>
  );
}
