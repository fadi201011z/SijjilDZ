
import { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import {
  FileCheck,
  ShieldCheck,
  X,
  ChevronLeft,
  Scale,
  LockKeyhole,
} from 'lucide-react';

import { ADMIN_NAV_ITEMS } from '../../constants/adminNav';

function SidebarBrand({ mobile = false }: { mobile?: boolean }) {
  return (
    <div className="group relative flex flex-col items-center px-2 pb-5 pt-3">
      <div className="absolute inset-x-4 bottom-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

      <div className="relative">
        <div className="absolute -inset-3 rounded-[24px] bg-[#1688FF]/20 opacity-0 blur-xl transition-all duration-500 group-hover:opacity-100" />

        <div className="relative flex h-[54px] w-[54px] items-center justify-center overflow-hidden rounded-[18px] border border-white/20 bg-gradient-to-br from-[#299CFF] via-[#0874D5] to-[#06458E] shadow-[0_8px_25px_rgba(0,132,255,0.32)] transition-all duration-500 group-hover:-translate-y-1 group-hover:shadow-[0_12px_30px_rgba(0,132,255,0.45)]">
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent" />
          <div className="absolute -right-5 -top-5 h-12 w-12 rounded-full bg-white/10 blur-md" />

          <FileCheck
            size={27}
            strokeWidth={1.8}
            className="relative z-10 text-white"
          />
        </div>

        <span className="absolute -bottom-1 -right-1 h-3.5 w-3.5 rounded-full border-[3px] border-[#092C61] bg-[#23D69A] shadow-[0_0_12px_rgba(35,214,154,0.55)]" />
      </div>

      <div className="mt-3 flex flex-col items-center gap-1">
        <span className="text-[16px] font-black tracking-tight text-white">
          سجّل
        </span>

        <span className="text-[10px] font-medium tracking-wide text-blue-200/60">
          النظام الإداري
        </span>
      </div>

      {mobile && (
        <div className="mt-3 flex items-center gap-1.5 rounded-full border border-emerald-400/15 bg-emerald-400/10 px-3 py-1">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34D399]" />
          <span className="text-[9px] font-bold text-emerald-300">
            النظام يعمل
          </span>
        </div>
      )}
    </div>
  );
}

function SidebarNavigation({
  onNavigate,
}: {
  onNavigate?: () => void;
}) {
  return (
    <nav
      className="flex flex-col gap-2"
      aria-label="التنقل الإداري"
    >
      {ADMIN_NAV_ITEMS.map((item, index) => {
        const Icon = item.icon;

        return (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={onNavigate}
            style={{
              transitionDelay: `${index * 35}ms`,
            }}
            className={({ isActive }) =>
              [
                'group relative flex min-h-[49px] items-center gap-3 overflow-hidden rounded-[14px] px-3',
                'transition-all duration-300 ease-out',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#48A8FF]',
                isActive
                  ? 'border border-[#50AAFF]/25 bg-gradient-to-l from-[#168BEB]/30 via-[#0876D2]/20 to-[#1476CC]/10 text-white shadow-[0_5px_18px_rgba(0,130,255,0.15)]'
                  : 'border border-transparent text-blue-100/65 hover:translate-x-[-2px] hover:border-white/10 hover:bg-white/[0.07] hover:text-white',
              ].join(' ')
            }
          >
            {({ isActive }) => (
              <>
                {/* Active glow */}
                {isActive && (
                  <>
                    <span className="pointer-events-none absolute inset-0 bg-gradient-to-l from-white/[0.06] to-transparent" />

                    <span className="absolute right-0 top-2 bottom-2 w-[3px] rounded-l-full bg-[#56B7FF] shadow-[0_0_12px_#38A5FF]" />
                  </>
                )}

                {/* Icon */}
                <span
                  className={[
                    'relative z-10 flex h-[35px] w-[35px] shrink-0 items-center justify-center rounded-[11px]',
                    'transition-all duration-300',
                    isActive
                      ? 'bg-[#1689EF]/25 text-[#75C6FF] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]'
                      : 'bg-white/[0.045] text-blue-200/65 group-hover:bg-white/10 group-hover:text-white',
                  ].join(' ')}
                >
                  <Icon
                    size={19}
                    strokeWidth={isActive ? 2.2 : 1.8}
                    className="transition-transform duration-300 group-hover:scale-110"
                  />
                </span>

                {/* Label */}
                <span
                  className={[
                    'relative z-10 flex-1 text-right text-[12px] font-bold',
                    'transition-colors duration-300',
                    isActive ? 'text-white' : '',
                  ].join(' ')}
                >
                  {item.label}
                </span>

                {/* Active indicator */}
                {isActive && (
                  <ChevronLeft
                    size={15}
                    strokeWidth={2.2}
                    className="relative z-10 text-[#71C3FF] animate-in fade-in duration-300"
                  />
                )}

                {/* Hover light */}
                <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/[0.035] to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              </>
            )}
          </NavLink>
        );
      })}
    </nav>
  );
}

function SidebarFooter() {
  return (
    <div className="relative mt-auto overflow-hidden rounded-[17px] border border-white/[0.10] bg-gradient-to-b from-[#10447F]/65 to-[#072957]/90 px-2 pb-3 pt-3">
      {/* Background decorations */}
      <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#168BEB]/15 blur-2xl" />

      <div className="pointer-events-none absolute -bottom-10 -left-8 h-20 w-20 rounded-full bg-blue-400/10 blur-2xl" />

      <div className="relative flex flex-col items-center">
        <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-blue-300/15 bg-blue-400/10 text-[#72BFFF]">
          <ShieldCheck size={18} strokeWidth={1.8} />
        </div>

        <div className="relative mt-2 flex h-[82px] w-full items-center justify-center overflow-hidden">
          <div className="absolute h-16 w-16 rounded-full border border-blue-300/10 bg-blue-400/[0.05] blur-sm" />

          <Scale
            size={65}
            strokeWidth={1.05}
            className="relative text-[#63B8FF] drop-shadow-[0_0_10px_rgba(56,160,255,0.25)] transition-all duration-500 hover:scale-110 hover:text-white"
          />
        </div>

        <span className="mt-1 text-[10px] font-bold text-white/75">
          سجّلك
        </span>

        <span className="mt-1 text-center text-[9px] font-medium leading-relaxed text-blue-200/45">
          نظام إداري آمن
          <br />
          نحو إدارة أفضل
        </span>

        <div className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg border border-emerald-400/10 bg-emerald-400/[0.06] py-2">
          <LockKeyhole size={11} className="text-emerald-400" />
          <span className="text-[9px] font-bold text-emerald-300/80">
            اتصال آمن ومشفّر
          </span>
        </div>
      </div>
    </div>
  );
}

export function AdminSidebar() {
  return (
    <aside
      className="sticky top-4 hidden h-[calc(100svh-2rem)] w-[184px] shrink-0 flex-col overflow-hidden rounded-[23px] border border-[#1D5DA0]/30 bg-gradient-to-b from-[#0B3674] via-[#082D64] to-[#061F4C] p-2.5 shadow-[0_15px_45px_rgba(4,35,83,0.20)] md:flex"
      aria-label="القائمة الجانبية الإدارية"
    >
      {/* Ambient lighting */}
      <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#168BEB]/15 blur-[65px]" />

      <div className="pointer-events-none absolute -bottom-20 -left-16 h-48 w-48 rounded-full bg-[#0876D2]/10 blur-[65px]" />

      {/* Subtle grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.8) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <div className="relative z-10 flex min-h-0 flex-1 flex-col">
        <SidebarBrand />

        <div className="mb-3 mt-5 flex items-center gap-2 px-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[#3AA9FF] shadow-[0_0_8px_#3AA9FF]" />

          <span className="text-[9px] font-extrabold tracking-[0.08em] text-blue-200/50">
            القائمة الرئيسية
          </span>
        </div>

        <SidebarNavigation />

        <SidebarFooter />
      </div>
    </aside>
  );
}

export function AdminDrawer({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    window.addEventListener('keydown', handleKey);

    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  return (
    <div
      className={`fixed inset-0 z-[60] md:hidden ${
        open
          ? 'visible pointer-events-auto'
          : 'invisible pointer-events-none'
      }`}
      aria-hidden={!open}
    >
      {/* Overlay */}
      <button
        type="button"
        tabIndex={open ? 0 : -1}
        aria-label="إغلاق القائمة الجانبية"
        onClick={onClose}
        className={`absolute inset-0 h-full w-full bg-[#031A3D]/65 backdrop-blur-[5px] transition-opacity duration-300 ${
          open ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Drawer */}
      <aside
        className={[
          'absolute inset-y-0 right-0 flex w-[280px] max-w-[86vw] flex-col overflow-hidden',
          'border-l border-white/10 bg-gradient-to-b from-[#0B3674] via-[#082D64] to-[#061F4C]',
          'rounded-l-[24px] p-3.5',
          'shadow-[-20px_0_60px_rgba(0,15,45,0.35)]',
          'transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
          open ? 'translate-x-0' : 'translate-x-full',
        ].join(' ')}
        aria-label="القائمة الجانبية الإدارية"
      >
        <div className="pointer-events-none absolute -left-16 top-24 h-40 w-40 rounded-full bg-[#168BEB]/15 blur-[65px]" />

        <div className="relative z-10 flex items-start justify-between gap-3">
          <div className="flex-1">
            <SidebarBrand mobile />
          </div>

          <button
            type="button"
            tabIndex={open ? 0 : -1}
            onClick={onClose}
            aria-label="إغلاق القائمة"
            className="mt-2 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.07] text-white/80 transition-all duration-300 hover:rotate-90 hover:border-white/20 hover:bg-white/15 hover:text-white active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#48A8FF]"
          >
            <X size={18} strokeWidth={2} />
          </button>
        </div>

        <div className="relative z-10 mb-3 mt-6 flex items-center gap-2 px-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[#3AA9FF] shadow-[0_0_8px_#3AA9FF]" />

          <span className="text-[10px] font-extrabold tracking-wide text-blue-200/55">
            القائمة الرئيسية
          </span>
        </div>

        <div className="relative z-10">
          <SidebarNavigation onNavigate={onClose} />
        </div>

        <SidebarFooter />
      </aside>
    </div>
  );
}
