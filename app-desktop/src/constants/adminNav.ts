import { ClipboardList, LayoutDashboard, Settings } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { routes } from './routes';

export type AdminNavItem = {
  to: string;
  label: string;
  icon: LucideIcon;
  end?: boolean;
};

export const ADMIN_NAV_ITEMS: AdminNavItem[] = [
  { to: routes.adminComplaints, label: 'قائمة الشكاوى', icon: ClipboardList, end: false },
  { to: routes.adminReports, label: 'التقارير', icon: LayoutDashboard },
  { to: routes.adminSettings, label: 'الإعدادات', icon: Settings },
];

