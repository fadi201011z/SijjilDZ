import { Outlet, useLocation } from 'react-router-dom';
import { BottomNavigation } from '../components/BottomNavigation';
import { routes } from '../constants/routes';
import { useEffect, useRef } from 'react';

const TAB_ORDER: string[] = [routes.settings, routes.home, routes.help];

function getTabIndex(path: string) {
  return TAB_ORDER.indexOf(path);
}

export function MainTabLayout() {
  const location = useLocation();
  const prevIndexRef = useRef(getTabIndex(location.pathname));
  const currIndex = getTabIndex(location.pathname);

  let dir: 'left' | 'right' = 'right';
  const prev = prevIndexRef.current;
  if (currIndex !== -1 && prev !== -1 && currIndex !== prev) {
    dir = currIndex > prev ? 'left' : 'right';
  }

  useEffect(() => {
    prevIndexRef.current = currIndex;
  }, [currIndex]);

  return (
    <div className="min-h-svh overflow-x-hidden bg-[#EAF2FA]">
      <div key={location.pathname} className="page-slide-in" data-dir={dir}>
        <Outlet />
      </div>
      <BottomNavigation />
    </div>
  );
}
