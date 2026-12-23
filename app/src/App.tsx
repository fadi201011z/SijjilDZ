import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ComplaintFlowProvider } from './context/ComplaintFlowContext';
import { LanguageProvider } from './context/LanguageContext';
import { AdminAuthProvider } from './context/AdminAuthContext';
import { DesktopOnlyGuard } from './components/auth/DesktopOnlyGuard';
import { RequireAdminAuth } from './components/auth/RequireAdminAuth';
import { RequireSystemAdmin } from './components/auth/RequireSystemAdmin';
import { AdminLayout } from './components/admin/AdminLayout';
import { routes } from './constants/routes';
import { MainTabLayout } from './layouts/MainTabLayout';
import { Home } from './pages/Home';
import { TrackSearchPage } from './pages/TrackSearchPage';
import { TrackResultPage } from './pages/TrackResultPage';
import { GeneralInformation } from './pages/GeneralInformation';
import { Settings } from './pages/Settings';
import { Help } from './pages/Help';
import { Notifications } from './pages/Notifications';
import { QRWelcomePage } from './pages/complaints/QRWelcomePage';
import { QRScanPage } from './pages/complaints/QRScanPage';
import { ComplaintFormPage } from './pages/complaints/ComplaintFormPage';
import { ComplaintSuccessPage } from './pages/complaints/ComplaintSuccessPage';
import { AdminLoginPage } from './pages/admin/AdminLoginPage';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { AdminComplaintDetailsPage } from './pages/admin/AdminComplaintDetailsPage';
import { AdminUnavailablePage } from './pages/admin/AdminUnavailablePage';
import { AdminSettingsPage } from './pages/admin/AdminSettingsPage';
import { ComplaintsPage } from './pages/admin/ComplaintsPage';
import { ReportsPage } from './pages/admin/ReportsPage';
import { AdminReportDetailsPage } from './pages/admin/AdminReportDetailsPage';

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
      <ComplaintFlowProvider>
        <AdminAuthProvider>
          <Routes>
            <Route element={<MainTabLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/help" element={<Help />} />
            </Route>

            <Route path="/complaints/new" element={<QRWelcomePage />} />
            <Route path="/complaints/new/scan" element={<QRScanPage />} />
            <Route path="/complaints/new/form" element={<ComplaintFormPage />} />
            <Route path="/complaints/new/success" element={<ComplaintSuccessPage />} />
            <Route path="/complaints/track" element={<TrackSearchPage />} />
            <Route path="/complaints/track/:complaintId" element={<TrackResultPage />} />
            <Route path="/information" element={<GeneralInformation />} />
            <Route path="/notifications" element={<Notifications />} />

            {/* Admin portal: login is desktop-only and separate from the mobile app */}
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

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AdminAuthProvider>
      </ComplaintFlowProvider>
    </BrowserRouter>
    </LanguageProvider>
  );
}
