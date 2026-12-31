import { Link } from 'react-router-dom';
import { Monitor } from 'lucide-react';
import { routes } from '../../constants/routes';

export function AdminUnavailablePage() {
  return (
    <div dir="rtl" className="flex min-h-svh w-full flex-col items-center justify-center bg-[#EDF3F9] px-6 text-center text-[#0B2447] shell-fade-in">
      <div className="mb-8 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-[#DCE8F5]">
          <img src="/brand-mark.png" alt="سجلك" className="h-full w-full object-cover" />
        </div>
        <div className="text-right">
          <p className="text-[22px] font-extrabold leading-none text-[#062B5B]">سجلك</p>
          <p className="mt-1 text-[12px] font-medium text-[#64748B]">منصة إدارة الشكاوى الحكومية</p>
        </div>
      </div>

      <div className="w-full max-w-[480px] rounded-[24px] border border-[#DCE8F5] bg-white p-8 shadow-[0_20px_60px_rgba(11,36,71,0.08)]">
        <span className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EEF5FF] text-[#0B5CAD] ring-1 ring-[#D9E9FB]">
          <Monitor size={30} strokeWidth={1.8} aria-hidden="true" />
        </span>
        <h1 className="mt-6 text-[24px] font-extrabold leading-snug text-[#082C5C]">لوحة الإدارة متاحة على سطح المكتب</h1>
        <p className="mt-3 text-[14px] font-medium leading-7 text-[#6B7C90]">
          للوصول إلى لوحة التحكم يرجى فتح التطبيق من جهاز سطح مكتب أو نافذة أكبر.
        </p>

        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            to={routes.adminLogin}
            className="inline-flex h-11 items-center justify-center rounded-xl border border-[#D4E1F0] bg-white px-6 text-[14px] font-bold text-[#0B5CAD] transition hover:bg-[#F6FAFF] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0B5CAD]/10"
          >
            العودة لتسجيل الدخول
          </Link>
          <Link
            to={routes.adminLogin}
            className="hidden h-11 items-center justify-center rounded-xl bg-[#0B5CAD] px-6 text-[14px] font-bold text-white shadow-[0_8px_20px_rgba(11,92,173,0.2)] transition hover:bg-[#094E95] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0B5CAD]/15 md:inline-flex"
          >
            الدخول إلى الإدارة
          </Link>
        </div>
      </div>
    </div>
  );
}
