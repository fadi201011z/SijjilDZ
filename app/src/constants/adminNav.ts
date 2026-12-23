import { ChartNoAxesColumnIncreasing, ClipboardList, House, Search, Settings } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { routes } from './routes';

export const ADMIN_NAV_ITEMS: Array<{
  to: string;
  label: string;
  icon: LucideIcon;
  end?: boolean;
}> = [
  { to: routes.adminDashboard, label: 'الرئيسية', icon: House },
  { to: routes.adminComplaints, label: 'قائمة الشكاوى', icon: ClipboardList, end: false },
  { to: routes.adminComplaintDetails, label: 'تفاصيل الشكاوى', icon: Search },
  { to: routes.adminReports, label: 'التقارير', icon: ChartNoAxesColumnIncreasing },
  { to: routes.adminSettings, label: 'الإعدادات', icon: Settings },
];
