import { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { getCurrentWindow } from '@tauri-apps/api/window';
import { DesktopOnlyGuard } from './components/auth/DesktopOnlyGuard';
import { RequireAdminAuth } from './components/auth/RequireAdminAuth';
import { RequireSystemAdmin } from './components/auth/RequireSystemAdmin';
import { AdminLayout } from './components/admin/AdminLayout';
import { routes } from './constants/routes';
import { AdminLoginPage } from './pages/admin/AdminLoginPage';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { AdminComplaintDetailsPage } from './pages/admin/AdminComplaintDetailsPage';
import { AdminUnavailablePage } from './pages/admin/AdminUnavailablePage';
import { AdminSettingsPage } from './pages/admin/AdminSettingsPage';
import { ComplaintsPage } from './pages/admin/ComplaintsPage';
import { ReportsPage } from './pages/admin/ReportsPage';
import { AdminReportDetailsPage } from './pages/admin/AdminReportDetailsPage';

export default function App() {
  useEffect(() => {
    const handleKeyDown = async (e: KeyboardEvent) => {
      if (e.key === 'F11') {
        e.preventDefault();
        try {
          const win = getCurrentWindow();
          const isFull = await win.isFullscreen();
          await win.setFullscreen(!isFull);
        } catch {
          // Ignore when running in browser dev mode
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <Routes>
      <Route path="/" element={<Navigate to={routes.adminLogin} replace />} />
      <Route path={routes.admin} element={<Navigate to={routes.adminLogin} replace />} />
      <Route
        path={routes.adminLogin}
        element={
          <DesktopOnlyGuard>
            <AdminLoginPage />
          </DesktopOnlyGuard>
        }
      />

      <Route
        element={
          <DesktopOnlyGuard>
            <AdminLayout />
          </DesktopOnlyGuard>
        }
      >
        <Route
          path={routes.adminDashboard}
          element={
            <RequireAdminAuth>
              <AdminDashboardPage />
            </RequireAdminAuth>
          }
        />
        <Route
          path={routes.adminComplaints}
          element={
            <RequireAdminAuth>
              <ComplaintsPage />
            </RequireAdminAuth>
          }
        />
        <Route
          path={routes.adminComplaintDetails}
          element={
            <RequireAdminAuth>
              <AdminComplaintDetailsPage />
            </RequireAdminAuth>
          }
        />
        <Route
          path={`${routes.adminComplaints}/:complaintId`}
          element={
            <RequireAdminAuth>
              <AdminComplaintDetailsPage />
            </RequireAdminAuth>
          }
        />
        <Route
          path={routes.adminReports}
          element={
            <RequireAdminAuth>
              <ReportsPage />
            </RequireAdminAuth>
          }
        />
        <Route
          path={`${routes.adminReports}/:reportId`}
          element={
            <RequireAdminAuth>
              <AdminReportDetailsPage />
            </RequireAdminAuth>
          }
        />
        <Route
          path={routes.adminSettings}
          element={
            <RequireAdminAuth>
              <RequireSystemAdmin>
                <AdminSettingsPage />
              </RequireSystemAdmin>
            </RequireAdminAuth>
          }
        />
      </Route>

      <Route path={routes.adminUnavailable} element={<AdminUnavailablePage />} />
      <Route path="*" element={<Navigate to={routes.adminLogin} replace />} />
    </Routes>
  );
}