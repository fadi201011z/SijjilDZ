import { Bell, Globe, Info, Moon, Send, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import { routes } from '../constants/routes';

export function Settings() {
  return (
    <div className="min-h-svh bg-[#F0F7FF] font-['Tajawal'] text-[#063B80]" dir="rtl">
      <div className="mx-auto max-w-[520px] px-5 pb-28 pt-[calc(24px+env(safe-area-inset-top))]">
        <div className="mb-6 flex items-center justify-between">
          <Link
            to={routes.home}
            className="group inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/85 bg-white/70 text-[#0756AD] shadow-[0_8px_20px_rgba(7,86,173,0.10)] backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 active:scale-95"
            aria-label="رجوع"
          >
            <Send size={19} strokeWidth={2} className="transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <h1 className="text-[22px] font-extrabold text-[#063B80]">الإعدادات</h1>
          <div className="h-10 w-10" />
        </div>

        <div className="space-y-3">
          <SettingRow icon={<Bell size={20} />} label="الإشعارات" value="مفعّلة" />
          <SettingRow icon={<Moon size={20} />} label="الوضع الليلي" value="قيد التطوير" />
          <SettingRow icon={<Globe size={20} />} label="اللغة" value="تحت الصيانة" />
          <SettingRow icon={<Shield size={20} />} label="الخصوصية" />
          <SettingRow icon={<Info size={20} />} label="حول التطبيق" value="v1.0" />
        </div>
      </div>
    </div>
  );
}

function SettingRow({ icon, label, value }: { icon: React.ReactNode; label: string; value?: string }) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-white/85 bg-white/65 px-4 py-4 shadow-[0_10px_28px_rgba(7,86,173,0.08)] backdrop-blur-xl">
      <div className="flex items-center gap-3">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF3FF] text-[#1674CC]">{icon}</span>
        <span className="text-[16px] font-bold text-[#063B80]">{label}</span>
      </div>
      {value ? <span className="text-[13px] font-medium text-[#3973A8]">{value}</span> : <span className="text-[#9AB0C8]">‹</span>}
    </div>
  );
}
