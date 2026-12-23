import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { routes } from '../../constants/routes';
import { useIsDesktop } from '../../hooks/useIsDesktop';

export function DesktopOnlyGuard({ children }: { children: ReactNode }) {
  const isDesktop = useIsDesktop();

  if (!isDesktop) {
    return <Navigate to={routes.adminUnavailable} replace />;
  }

  return <>{children}</>;
}
