import { FileCheck, X } from 'lucide-react';
import { useEffect } from 'react';
import { ADMIN_NAV_ITEMS } from '../../constants/adminNav';
import { SidebarNavItem } from './SidebarNavItem';
import { JusticeScaleIllustration } from './JusticeScaleIllustration';

function SidebarBrand({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex flex-col items-center gap-1.5 border-b border-[#E3EDF9] pb-3 pt-1">
      <span
        className={`flex items-center justify-center rounded-[12px] bg-[#0756AD] text-white shadow-[0_6px_14px_rgba(7,86,173,0.22)] ${
          compact ? 'h-10 w-10' : 'h-11 w-11'
        }`}
      >
        <FileCheck size={compact ? 22 : 24} strokeWidth={1.8} aria-hidden="true" />
      </span>
      <span className="text-[14px] font-extrabold leading-none text-[#063B80]">سجلك</span>
      <span className="text-[9px] font-semibold text-[#7A97B8]">النظام الإداري</span>
    </div>
  );
}

export function AdminSidebar() {
  return (
    <aside
      className="sticky top-4 hidden h-[calc(100svh-2rem)] min-h-[520px] w-[112px] shrink-0 flex-col overflow-y-auto rounded-[22px] border border-[#D5E4F8] bg-[#F8FBFF] p-2 shadow-[0_10px_30px_rgba(7,86,173,0.06)] md:flex"
      aria-label="القائمة الجانبية الإدارية"
    >
      <SidebarBrand />
      <nav className="mt-3 flex flex-col gap-1.5" aria-label="التنقل الإداري">
        {ADMIN_NAV_ITEMS.map((item) => (
          <SidebarNavItem
            key={item.to}
            to={item.to}
            label={item.label}
            icon={<item.icon size={20} strokeWidth={1.9} />}
            end={item.end}
            compact
          />
        ))}
      </nav>

      <div className="mt-auto flex justify-center pt-5 pb-2">
        <JusticeScaleIllustration className="w-[54px] opacity-90" />
      </div>
    </aside>
  );
}

export function AdminDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] md:hidden">
      <button
        type="button"
        aria-label="إغلاق القائمة الجانبية"
        onClick={onClose}
        className="absolute inset-0 h-full w-full cursor-default bg-[#063B80]/30 backdrop-blur-[2px]"
      />
      <aside
        className="absolute inset-y-0 right-0 flex w-[268px] max-w-[84vw] flex-col rounded-l-[24px] border-l border-[#D5E4F8] bg-[#F8FBFF] p-4 shadow-[-12px_0_40px_rgba(6,59,128,0.18)]"
        aria-label="القائمة الجانبية الإدارية"
      >
        <div className="flex items-start justify-between gap-2">
          <SidebarBrand compact={false} />
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق القائمة"
            className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-white text-[#0756AD] ring-1 ring-[#D5E4F8] transition hover:bg-[#F0F7FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1674CC]"
          >
            <X size={18} strokeWidth={2} />
          </button>
        </div>
        <nav className="mt-5 flex flex-col gap-2" aria-label="التنقل الإداري">
          {ADMIN_NAV_ITEMS.map((item) => (
            <SidebarNavItem
              key={item.to}
              to={item.to}
              label={item.label}
              icon={<item.icon size={20} strokeWidth={1.9} />}
              end={item.end}
              onNavigate={onClose}
            />
          ))}
        </nav>

        <div className="mt-auto flex justify-center pt-6 pb-2">
          <JusticeScaleIllustration className="w-[60px] opacity-90" />
        </div>
      </aside>
    </div>
  );
}
