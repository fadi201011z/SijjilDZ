import { Menu } from 'lucide-react';
import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AdminDrawer, AdminSidebar } from './AdminSidebar';
import { AdminFooter } from './AdminFooter';
import { AdminTopBar } from './AdminTopBar';

export function AdminLayout() {
  const location = useLocation();
  // Keying the drawer to the current path closes it automatically on navigation.
  const [drawerPath, setDrawerPath] = useState<string | null>(null);
  const drawerOpen = drawerPath === location.pathname;

  return (
    <div dir="rtl" className="flex min-h-svh w-full gap-4 bg-[#F4F8FF] px-3 py-4 text-[#063B80] md:gap-5 md:px-5">
      <AdminSidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile drawer trigger — the desktop rail replaces it on larger screens */}
        <button
          type="button"
          onClick={() => setDrawerPath(location.pathname)}
          aria-label="فتح القائمة الجانبية"
          className="fixed right-4 top-4 z-40 flex h-11 w-11 items-center justify-center rounded-[12px] bg-[#0756AD] text-white shadow-[0_8px_20px_rgba(7,86,173,0.3)] ring-2 ring-white/70 transition hover:bg-[#063B80] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#DCEAFF] md:hidden"
        >
          <Menu size={22} strokeWidth={1.9} />
        </button>

        <div className="pt-14 md:pt-0">
          <AdminTopBar pathname={location.pathname} />
        </div>

        <main className="mt-5 flex min-w-0 flex-1 flex-col">
          <Outlet />
        </main>

        <AdminFooter />
      </div>

      <AdminDrawer open={drawerOpen} onClose={() => setDrawerPath(null)} />
    </div>
  );
}
