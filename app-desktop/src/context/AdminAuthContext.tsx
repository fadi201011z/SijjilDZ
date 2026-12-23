import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { fetchCurrentUser, logoutAdmin } from '../services/adminAuthService';
import type { AdminUser } from '../types/auth';

type AdminAuthContextValue = {
  user: AdminUser | null;
  /** True until the session cookie has been checked against the server once. */
  initializing: boolean;
  signIn: (user: AdminUser) => void;
  signOut: () => void;
};

const AdminAuthContext = createContext<AdminAuthContextValue | null>(null);

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [initializing, setInitializing] = useState(true);

  // Restore the session from the HttpOnly cookie on first load.
  useEffect(() => {
    let cancelled = false;
    void fetchCurrentUser().then((restored) => {
      if (!cancelled) {
        setUser(restored);
        setInitializing(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const signOut = useCallback(() => {
    setUser(null);
    void logoutAdmin();
  }, []);

  const value = useMemo<AdminAuthContextValue>(
    () => ({
      user,
      initializing,
      signIn: setUser,
      signOut,
    }),
    [user, initializing, signOut],
  );

  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>;
}

export function useAdminAuth() {
  const ctx = useContext(AdminAuthContext);
  if (ctx) return ctx;
  throw new Error('useAdminAuth must be used within AdminAuthProvider');
}
