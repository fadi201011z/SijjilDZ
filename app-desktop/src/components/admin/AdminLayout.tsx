import { Menu } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AdminDrawer, AdminSidebar } from './AdminSidebar';
import { AdminTopBar } from './AdminTopBar';
import { UnifiedChromeBackground } from './UnifiedChromeBackground';

export function AdminLayout() {
  const location = useLocation();
  const [drawerPath, setDrawerPath] = useState<string | null>(null);
  const drawerOpen = drawerPath === location.pathname;
  const scrollRef = useRef<HTMLDivElement>(null);

  // Start each page at the top before its entrance animation plays
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [location.pathname, location.search]);

  return (
    <div
      dir="rtl"
      className="relative flex h-svh w-full overflow-hidden bg-[#EDF3F9] text-[#063B80]"
    >
      {/* Ambient light behind the glass chrome */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-20 top-14 h-72 w-72 rounded-full bg-[#DCEEFF]/35 blur-3xl" />
        <div className="absolute bottom-8 right-[32%] h-72 w-72 rounded-full bg-[#E6EFF8]/45 blur-3xl" />
      </div>

      <div className="relative z-10 flex h-full w-full flex-col">
        {/* One continuous wavy chrome: sidebar + top bar + footer share one surface */}
        <div className="relative isolate flex min-h-0 flex-1 overflow-hidden">
          <UnifiedChromeBackground />

          <div className="relative z-10 flex min-w-0 flex-1">
            <AdminSidebar />

            <div className="flex min-w-0 flex-1 flex-col">
              <AdminTopBar pathname={location.pathname} />

              <div
                ref={scrollRef}
                className="admin-scroll min-h-0 flex-1 overflow-y-auto overflow-x-hidden"
              >
                <main className="mt-6 flex min-w-0 flex-col px-4 pb-6 md:px-6">
                  <div key={`${location.pathname}${location.search}`} className="route-view">
                    <Outlet />
                  </div>
                </main>
              </div>
            </div>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setDrawerPath(location.pathname)}
        aria-label="فتح القائمة الجانبية"
        className="fixed right-4 top-4 z-40 flex h-11 w-11 items-center justify-center rounded-[14px] border border-white/35 bg-white/[0.14] text-white shadow-[0_8px_22px_rgba(3,24,56,0.22),inset_0_1px_0_rgba(255,255,255,0.30)] backdrop-blur-xl transition hover:bg-white/[0.24] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#9AD4FF] md:hidden"
      >
        <Menu size={22} strokeWidth={1.9} />
      </button>

      <AdminDrawer open={drawerOpen} onClose={() => setDrawerPath(null)} />
    </div>
  );
}
