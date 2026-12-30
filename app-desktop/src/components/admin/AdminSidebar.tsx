import { useEffect, useId, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { ChevronLeft, Search, X } from 'lucide-react';

import { ADMIN_NAV_ITEMS } from '../../constants/adminNav';
import { routes } from '../../constants/routes';

/** The single brand shown once, at the junction of the merged chrome. */
export function SidebarBrand() {
  return (
    <div className="flex items-center gap-3 px-4 pb-3 pt-5">
      <div className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-[14px] border border-white/25 bg-white/[0.10] shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_8px_20px_rgba(3,24,56,0.28)] ring-1 ring-white/10">
        <img
          src="/brand-mark.png"
          alt="شعار سجلك"
          className="h-full w-full object-cover"
          draggable={false}
        />
      </div>

      <div className="min-w-0">
        <p className="text-[20px] font-black leading-none tracking-tight text-white">سجلك</p>
        <p className="mt-1.5 text-[10px] font-semibold tracking-wide text-[#A9C9EC]">
          البوابة الإدارية
        </p>
      </div>
    </div>
  );
}

export function SidebarNavigation({ onNavigate }: { onNavigate?: () => void }) {
  const location = useLocation();
  const isComplaintDetails =
    location.pathname === routes.adminComplaintDetails ||
    (location.pathname.startsWith(`${routes.adminComplaints}/`) &&
      location.pathname !== routes.adminComplaints);

  return (
    <nav className="flex flex-col gap-2 px-3 pt-4" aria-label="القائمة الرئيسية">
      <div className="flex items-center gap-2 px-3 pb-2">
        <span className="h-1.5 w-1.5 rounded-full bg-[#6CC5FF] shadow-[0_0_8px_rgba(108,197,255,0.8)]" />
        <p className="text-[10px] font-bold tracking-[0.06em] text-[#9CBEE3]">
          القائمة الرئيسية
        </p>
      </div>

      {ADMIN_NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const isComplaints = item.to === routes.adminComplaints;
        return (
          <div key={item.to} className="flex flex-col gap-1.5">
            <NavLink
              to={item.to}
              end={item.end}
              onClick={onNavigate}
              className={({ isActive }) =>
                [
                  'group relative isolate flex min-h-[50px] items-center gap-3 overflow-hidden rounded-l-[14px] rounded-r-[18px] px-3 transition-all duration-300 ease-out',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8AC8FF]/80',
                  isActive
                    ? 'text-white'
                    : 'text-[#B8D2EE]/85 hover:-translate-x-0.5 hover:bg-white/[0.06] hover:text-white',
                ].join(' ')
              }
            >
              {({ isActive }) => (
                <>
                  {/* Active frame: soft organic pill that follows the sidebar flow */}
                  <span
                    aria-hidden="true"
                    className={[
                      'pointer-events-none absolute inset-0 rounded-l-[14px] rounded-r-[18px] border transition-all duration-300',
                      isActive
                        ? 'border-[#9AD8FF]/30 bg-[linear-gradient(135deg,rgba(122,217,255,0.22)_0%,rgba(58,147,255,0.18)_40%,rgba(255,255,255,0.06)_100%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.24),0_10px_24px_rgba(2,20,52,0.22)] opacity-100'
                        : 'border-transparent bg-transparent opacity-0',
                    ].join(' ')}
                  />
                  <span
                    aria-hidden="true"
                    className={[
                      'pointer-events-none absolute -right-6 top-1/2 h-14 w-14 -translate-y-1/2 rounded-full bg-[#7DD4FF]/20 blur-xl transition-opacity duration-300',
                      isActive ? 'opacity-100' : 'opacity-0',
                    ].join(' ')}
                  />
                  <span
                    aria-hidden="true"
                    className={[
                      'absolute right-1.5 top-1/2 h-7 w-[3px] -translate-y-1/2 rounded-full bg-gradient-to-b from-[#B8ECFF] via-[#6CC5FF] to-[#2F8DF2] shadow-[0_0_12px_rgba(111,182,255,0.9)] transition-all duration-300',
                      isActive ? 'scale-y-100 opacity-100' : 'scale-y-40 opacity-0',
                    ].join(' ')}
                  />

                  <span
                    className={[
                      'relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-[12px] transition-all duration-300',
                      isActive
                        ? 'bg-white/[0.14] text-[#DDF2FF] shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_6px_14px_rgba(4,28,66,0.18)] ring-1 ring-[#A9DEFF]/25'
                        : 'bg-white/[0.04] text-[#9EC0E3] ring-1 ring-white/[0.06] group-hover:bg-white/[0.10] group-hover:text-white group-hover:ring-white/15',
                    ].join(' ')}
                  >
                    <Icon size={18} strokeWidth={isActive ? 2.1 : 1.8} />
                  </span>

                  <span className="relative z-10 min-w-0 flex-1 text-right text-[13px] font-bold">
                    {item.label}
                  </span>

                  <ChevronLeft
                    size={15}
                    className={[
                      'relative z-10 shrink-0 transition-all duration-300',
                      isActive
                        ? 'translate-x-0 text-[#B9E4FF] opacity-100'
                        : 'translate-x-1 text-[#9CBEE3]/0 opacity-0 group-hover:translate-x-0 group-hover:text-[#9CBEE3]/70 group-hover:opacity-100',
                    ].join(' ')}
                  />
                </>
              )}
            </NavLink>

            {isComplaints && isComplaintDetails && (
              <div className="relative mr-6 overflow-hidden rounded-l-[12px] rounded-r-[16px] border border-[#9AD8FF]/28 bg-[linear-gradient(135deg,rgba(122,217,255,0.18)_0%,rgba(58,147,255,0.14)_50%,rgba(255,255,255,0.05)_100%)] px-3 py-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.20),0_8px_18px_rgba(2,20,52,0.16)]">
                <span
                  aria-hidden="true"
                  className="absolute right-1.5 top-1/2 h-6 w-[3px] -translate-y-1/2 rounded-full bg-gradient-to-b from-[#B8ECFF] via-[#6CC5FF] to-[#2F8DF2] shadow-[0_0_10px_rgba(111,182,255,0.9)]"
                />
                <div className="flex items-center gap-2.5 pr-2 text-white">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[9px] bg-white/[0.14] text-[#DDF2FF] ring-1 ring-[#A9DEFF]/25">
                    <Search size={14} strokeWidth={2} />
                  </span>
                  <span className="min-w-0 flex-1 text-right text-[12px] font-bold">
                    تفاصيل الشكوى
                  </span>
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#7FE3FF] shadow-[0_0_8px_rgba(127,227,255,0.9)]" />
                </div>
              </div>
            )}
          </div>
        );
      })}
    </nav>
  );
}

function SidebarFooter() {
  return (
    <div className="mt-auto px-4 pb-5 pt-3">
      <div className="mx-1 mb-3 h-px bg-gradient-to-l from-white/18 via-white/[0.07] to-transparent" />
      <p className="text-center text-[10px] font-medium tracking-wide text-[#8FAFCE]/85">
        © 2026 سجلك — جميع الحقوق محفوظة
      </p>
    </div>
  );
}

/** Right column of the merged chrome (desktop only). No separate background. */
export function AdminSidebar() {
  return (
    <aside
      className="hidden h-full w-[252px] shrink-0 flex-col md:flex"
      aria-label="القائمة الجانبية"
    >
      <SidebarBrand />
      <div className="mx-4 h-px bg-gradient-to-l from-white/20 via-white/[0.08] to-transparent" />
      <div className="min-h-0 flex-1 overflow-y-auto">
        <SidebarNavigation />
      </div>
      <SidebarFooter />
    </aside>
  );
}

/** Wavy glass surface for the mobile drawer, matching the unified chrome. */
function DrawerSurface({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const rawId = useId().replace(/:/g, '');
  const [height, setHeight] = useState(700);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const update = () => setHeight(Math.max(400, Math.round(node.getBoundingClientRect().height)));
    update();
    const observer = new ResizeObserver(update);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const clipId = `drawer-clip-${rawId}`;
  const gradId = `drawer-grad-${rawId}`;
  const wave = [
    'M 22,0',
    `C 10,${height * 0.26} 10,${height * 0.42} 22,${height * 0.55}`,
    `C 34,${height * 0.70} 34,${height * 0.86} 22,${height}`,
    'H 300',
  ].join(' ');
  const shape = `${wave} H 0 V 0 Z`;

  return (
    <div
      ref={ref}
      className="relative h-full overflow-hidden rounded-[26px] border border-white/15 bg-[linear-gradient(168deg,#0A3C7D_0%,#07306A_42%,#05234C_100%)] shadow-[0_20px_50px_rgba(6,32,70,0.35)]"
    >
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox={`0 0 300 ${height}`}
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <clipPath id={clipId} clipPathUnits="userSpaceOnUse">
            <path d={shape} />
          </clipPath>
          <linearGradient id={gradId} x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#062A58" />
            <stop offset="100%" stopColor="#0B4B96" />
          </linearGradient>
        </defs>
        <g clipPath={`url(#${clipId})`}>
          <rect width="300" height={height} fill={`url(#${gradId})`} />
          <circle cx="60" cy="80" r="170" fill="#58B4FF" fillOpacity="0.12" />
        </g>
        <path
          d={wave}
          fill="none"
          stroke="rgba(255,255,255,0.20)"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <div className="relative z-10 flex h-full flex-col">{children}</div>
    </div>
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
      if (event.key === 'Escape') onClose();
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
      className={`fixed inset-0 z-[60] md:hidden ${open ? 'visible pointer-events-auto' : 'invisible pointer-events-none'}`}
      aria-hidden={!open}
    >
      <button
        type="button"
        tabIndex={open ? 0 : -1}
        aria-label="إغلاق القائمة الجانبية"
        onClick={onClose}
        className={`absolute inset-0 h-full w-full bg-[#081A33]/45 backdrop-blur-[5px] transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`}
      />

      <div
        className={[
          'absolute inset-y-3 right-3 w-[292px] max-w-[86vw] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
          open ? 'translate-x-0' : 'translate-x-[120%]',
        ].join(' ')}
      >
        <DrawerSurface>
          <div className="flex items-start justify-between gap-2 pl-2">
            <div className="min-w-0 flex-1">
              <SidebarBrand />
            </div>
            <button
              type="button"
              tabIndex={open ? 0 : -1}
              onClick={onClose}
              aria-label="إغلاق القائمة"
              className="mt-5 ml-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.08] text-white/85 transition-all duration-200 hover:bg-white/[0.16] hover:text-white active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7FB5FF]/70"
            >
              <X size={18} strokeWidth={2} />
            </button>
          </div>

          <div className="mx-4 h-px bg-gradient-to-l from-white/20 via-white/[0.08] to-transparent" />

          <div className="min-h-0 flex-1 overflow-y-auto">
            <SidebarNavigation onNavigate={onClose} />
          </div>

          <SidebarFooter />
        </DrawerSurface>
      </div>
    </div>
  );
}
