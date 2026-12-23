import type { AdminComplaintStatus } from '../types/complaint';

export const ADMIN_NAV_ITEMS = [
  { to: routes.adminDashboard, label: 'الرئيسية', icon: null },
  { to: routes.adminComplaints, label: 'قائمة الشكاوى', icon: null },
  { to: routes.adminReports, label: 'التقارير', icon: null },
  { to: routes.adminSettings, label: 'الإعدادات', icon: null },
] as const;

import { routes } from './routes';
