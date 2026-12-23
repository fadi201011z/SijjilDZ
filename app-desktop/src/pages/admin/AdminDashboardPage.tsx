
import {
  Activity,
  AlertTriangle,
  ArrowUpLeft,
  CheckCircle2,
  ClipboardList,
  Clock3,
  FileBarChart2,
  Megaphone,
  QrCode,
  Search,
  ShieldCheck,
  Sparkles,
  XCircle,
  Zap,
  TrendingUp,
  CircleDot,
  ArrowLeft,
} from 'lucide-react';

import { Link, Navigate } from 'react-router-dom';
import { ComplaintStatusBadge } from '../../components/complaints/ComplaintStatusBadge';
import { routes } from '../../constants/routes';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { useComplaints } from '../../hooks/useComplaints';

const numberFormatter = new Intl.NumberFormat('ar-DZ');

function MetricCard({
  title,
  value,
  description,
  icon: Icon,
  color,
  background,
  border,
  index,
}: {
  title: string;
  value: number;
  description: string;
  icon: React.ElementType;
  color: string;
  background: string;
  border: string;
  index: number;
}) {
  return (
    <div
      className="dashboard-card group relative min-w-0 overflow-hidden rounded-[22px] border bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(7,86,173,.11)]"
      style={{
        borderColor: border,
        animationDelay: `${index * 90}ms`,
      }}
    >
      <div
        className="pointer-events-none absolute -left-10 -top-10 h-32 w-32 rounded-full opacity-50 blur-3xl transition-all duration-500 group-hover:opacity-90"
        style={{ background }}
      />

      <div className="relative flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[12px] font-bold text-[#71839B]">{title}</p>
          <p className="mt-3 text-[34px] font-black leading-none tracking-tight text-[#103D70] tabular-nums">
            {numberFormatter.format(value)}
          </p>
        </div>

        <div
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[16px] shadow-sm transition duration-300 group-hover:rotate-[-6deg] group-hover:scale-110"
          style={{ background, color }}
        >
          <Icon size={22} strokeWidth={2} />
        </div>
      </div>

      <div className="relative mt-5 flex items-center gap-2 border-t border-[#EDF2F8] pt-3">
        <span
          className="h-1.5 w-1.5 shrink-0 rounded-full"
          style={{ background: color }}
        />
        <p className="text-[11px] font-medium text-[#8797AA]">
          {description}
        </p>
      </div>

      <div
        className="absolute bottom-0 right-0 h-[3px] w-0 transition-all duration-500 group-hover:w-full"
        style={{ background: color }}
      />
    </div>
  );
}

export function AdminDashboardPage() {
  const { user } = useAdminAuth();
  const { complaints, counts } = useComplaints();

  if (!user) {
    return <Navigate to={routes.adminLogin} replace />;
  }

  const total = counts.all;
  const completedCount = counts.completed;
  const activeCount =
    counts.received + counts.under_review + counts.review_completed;

  const overdueCount = counts.overdue;
  const rejectedCount = counts.rejected;

  const completionRate =
    total > 0 ? Math.round((completedCount / total) * 100) : 0;

  const onTimeRate =
    total > 0
      ? Math.max(0, Math.round(((total - overdueCount) / total) * 100))
      : 100;

  const overallPerformance = Math.round(
    (completionRate + onTimeRate) / 2,
  );

  const recentComplaints = complaints.slice(0, 5);

  const todayFormatted = new Intl.DateTimeFormat('ar-DZ', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date());

  const distribution = [
    {
      label: 'تم الاستلام',
      count: counts.received,
      color: '#1674CC',
      icon: ClipboardList,
      background: '#EAF3FF',
    },
    {
      label: 'قيد الدراسة',
      count: counts.under_review,
      color: '#0284C7',
      icon: Search,
      background: '#E0F2FE',
    },
    {
      label: 'تمت الدراسة',
      count: counts.review_completed,
      color: '#635BDB',
      icon: CheckCircle2,
      background: '#EFEEFF',
    },
    {
      label: 'مكتملة',
      count: completedCount,
      color: '#269D61',
      icon: CheckCircle2,
      background: '#EAF8F0',
    },
    {
      label: 'مرفوضة',
      count: rejectedCount,
      color: '#D9534F',
      icon: XCircle,
      background: '#FFF0F0',
    },
  ];

  const radius = 43;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference - (overallPerformance / 100) * circumference;

  const metrics = [
    {
      title: 'إجمالي الشكاوى',
      value: total,
      description: 'جميع الشكاوى المسجلة في النظام',
      icon: ClipboardList,
      color: '#5965D9',
      background: '#EEF0FF',
      border: '#E1E4FF',
    },
    {
      title: 'قيد المعالجة',
      value: activeCount,
      description: 'بانتظار المراجعة أو الإجراء',
      icon: Clock3,
      color: '#1674CC',
      background: '#EAF3FF',
      border: '#D6E8FC',
    },
    {
      title: 'الشكاوى المكتملة',
      value: completedCount,
      description: 'تم إنهاء معالجتها بنجاح',
      icon: CheckCircle2,
      color: '#269D61',
      background: '#EAF8F0',
      border: '#D3EFDF',
    },
    {
      title: 'الشكاوى المتأخرة',
      value: overdueCount,
      description: 'تجاوزت المهلة المحددة',
      icon: AlertTriangle,
      color: '#D9534F',
      background: '#FFF0F0',
      border: '#F7DCDC',
    },
  ];

  return (
    <div dir="rtl" className="admin-dashboard w-full min-w-0 text-[#103D70]">
      <style>{`
        .admin-dashboard {
          --dashboard-blue: #0756AD;
          --dashboard-navy: #063B80;
        }

        .dashboard-card {
          animation: dashboardEnter .55s cubic-bezier(.2,.8,.2,1) both;
        }

        .dashboard-enter {
          animation: dashboardEnter .65s cubic-bezier(.2,.8,.2,1) both;
        }

        .dashboard-delay-1 { animation-delay: .08s; }
        .dashboard-delay-2 { animation-delay: .16s; }
        .dashboard-delay-3 { animation-delay: .24s; }

        .dashboard-hero-glow {
          animation: heroGlow 9s ease-in-out infinite alternate;
        }

        .dashboard-orbit {
          animation: dashboardOrbit 35s linear infinite;
        }

        .dashboard-progress {
          transition: width 1s cubic-bezier(.2,.8,.2,1);
        }

        .dashboard-ring {
          transition: stroke-dashoffset 1.4s cubic-bezier(.2,.8,.2,1);
        }

        .dashboard-action {
          transition: transform .25s ease, background .25s ease, box-shadow .25s ease;
        }

        .dashboard-action:hover {
          transform: translateY(-2px);
        }

        .dashboard-row {
          transition: background .2s ease, transform .2s ease;
        }

        .dashboard-row:hover {
          background: #F5F9FF;
        }

        @keyframes dashboardEnter {
          from {
            opacity: 0;
            transform: translateY(14px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes heroGlow {
          from {
            transform: translate3d(-3%, 2%, 0) scale(.9);
            opacity: .35;
          }
          to {
            transform: translate3d(3%, -2%, 0) scale(1.15);
            opacity: .8;
          }
        }

        @keyframes dashboardOrbit {
          to { transform: rotate(360deg); }
        }

        @media (prefers-reduced-motion: reduce) {
          .admin-dashboard *,
          .admin-dashboard *::before,
          .admin-dashboard *::after {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>

      <div className="mx-auto flex w-full max-w-[1450px] flex-col gap-6">

        {/* Hero */}
        <section className="dashboard-enter relative isolate overflow-hidden rounded-[26px] border border-white/10 bg-gradient-to-l from-[#052B60] via-[#0756AD] to-[#1478D1] p-5 text-white shadow-[0_18px_55px_rgba(7,86,173,.20)] sm:p-7 lg:p-8">

          <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_10%_0%,rgba(90,190,255,.22),transparent_45%),radial-gradient(ellipse_at_90%_100%,rgba(20,140,255,.24),transparent_40%)]" />

            <div className="dashboard-hero-glow absolute -left-24 -top-32 h-72 w-72 rounded-full bg-[#6BCBFF]/20 blur-[80px]" />

            <div className="dashboard-hero-glow absolute -bottom-40 right-[35%] h-80 w-80 rounded-full bg-[#5B9DFF]/20 blur-[90px]" />

            <div className="dashboard-orbit absolute -left-24 -top-32 h-[430px] w-[430px] rounded-full border border-white/[0.07]" />

            <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.5)_1px,transparent_1px)] [background-size:38px_38px]" />
          </div>

          <div className="relative flex flex-col justify-between gap-7 xl:flex-row xl:items-center">

            <div className="flex min-w-0 items-start gap-4 sm:items-center sm:gap-5">
              <div className="relative flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-[18px] border border-white/25 bg-white/15 shadow-[0_8px_30px_rgba(0,0,0,.12)] backdrop-blur-xl sm:h-[68px] sm:w-[68px]">
                <div className="absolute inset-0 rounded-[18px] bg-gradient-to-br from-white/15 to-transparent" />
                <ShieldCheck size={30} strokeWidth={1.7} className="relative text-white sm:h-9 sm:w-9" />
              </div>

              <div className="min-w-0">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-400/15 px-3 py-1 text-[10px] font-bold text-emerald-100">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-40" />
                      <span className="relative h-2 w-2 rounded-full bg-emerald-300" />
                    </span>
                    لوحة الإدارة
                  </span>

                  <span className="text-[11px] font-medium text-blue-100/75">
                    {todayFormatted}
                  </span>
                </div>

                <h1 className="text-[23px] font-black tracking-tight sm:text-[30px]">
                  مرحباً، {user.displayName}
                </h1>

                <p className="mt-2 max-w-[600px] text-[12px] leading-6 text-blue-100/80 sm:text-[13px]">
                  نظرة شاملة على أداء المنصة ومتابعة الشكاوى والإجراءات الإدارية.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Link
                to={routes.adminComplaints}
                className="dashboard-action inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-[12px] font-extrabold text-[#0756AD] shadow-lg shadow-[#002B60]/15 hover:bg-[#F0F7FF]"
              >
                <ClipboardList size={16} />
                إدارة الشكاوى
                <ArrowLeft size={14} />
              </Link>

              <Link
                to={routes.adminReports}
                className="dashboard-action inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-[12px] font-bold text-white backdrop-blur-xl hover:bg-white/20"
              >
                <FileBarChart2 size={16} />
                التقارير
              </Link>

              {user.role === 'system_admin' && (
                <Link
                  to={routes.adminSettings}
                  className="dashboard-action inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-[12px] font-bold text-white backdrop-blur-xl hover:bg-white/20"
                >
                  <QrCode size={16} />
                  رموز QR
                </Link>
              )}
            </div>
          </div>
        </section>

        {/* KPI Cards */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {metrics.map((metric, index) => (
            <MetricCard key={metric.title} {...metric} index={index} />
          ))}
        </section>

        {/* Analytics */}
        <section className="grid grid-cols-1 gap-5 xl:grid-cols-[1.55fr_1fr]">

          {/* Distribution */}
          <div className="dashboard-enter dashboard-delay-1 min-w-0 rounded-[24px] border border-[#E1EAF5] bg-white p-5 shadow-[0_8px_30px_rgba(7,86,173,.045)] sm:p-6">

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF3FF] text-[#0756AD]">
                  <Activity size={20} />
                </div>

                <div>
                  <h2 className="text-[15px] font-black text-[#103D70]">
                    توزيع حالات الشكاوى
                  </h2>
                  <p className="mt-1 text-[10px] font-medium text-[#92A1B4]">
                    نظرة تفصيلية على الحالة الحالية
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-[#DCEAFF] bg-[#F5F9FF] px-3 py-2">
                <p className="text-[10px] font-semibold text-[#8295AD]">
                  إجمالي السجلات
                </p>
                <p className="mt-0.5 text-[16px] font-black text-[#0756AD] tabular-nums">
                  {numberFormatter.format(total)}
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-5">
              {distribution.map((item, index) => {
                const percentage =
                  total > 0
                    ? Math.round((item.count / total) * 100)
                    : 0;

                const Icon = item.icon;

                return (
                  <div
                    key={item.label}
                    className="group flex items-center gap-3"
                    style={{ animationDelay: `${index * 80}ms` }}
                  >
                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[13px] transition-transform duration-300 group-hover:scale-110"
                      style={{
                        background: item.background,
                        color: item.color,
                      }}
                    >
                      <Icon size={18} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="mb-2 flex items-center justify-between gap-3">
                        <span className="text-[12px] font-bold text-[#244B78]">
                          {item.label}
                        </span>

                        <div className="flex shrink-0 items-center gap-2">
                          <span className="text-[12px] font-extrabold text-[#244B78] tabular-nums">
                            {numberFormatter.format(item.count)}
                          </span>
                          <span className="min-w-[38px] rounded-md bg-[#F2F6FB] px-1.5 py-0.5 text-center text-[10px] font-bold text-[#8193A9]">
                            {percentage}%
                          </span>
                        </div>
                      </div>

                      <div className="h-[8px] overflow-hidden rounded-full bg-[#EFF4FA]">
                        <div
                          className="dashboard-progress h-full rounded-full"
                          style={{
                            width: `${percentage}%`,
                            background: `linear-gradient(90deg, ${item.color}CC, ${item.color})`,
                          }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-7 flex items-center gap-2 rounded-xl border border-[#E6EFF9] bg-[#F8FBFF] px-4 py-3">
              <CircleDot size={15} className="shrink-0 text-[#1674CC]" />
              <p className="text-[10px] font-medium leading-5 text-[#7187A1]">
                تمثل النسب توزيع الحالات المسجلة مقارنة بإجمالي الشكاوى.
              </p>
            </div>
          </div>

          {/* Performance */}
          <div className="dashboard-enter dashboard-delay-2 relative overflow-hidden rounded-[24px] border border-[#DCE8F5] bg-white p-5 shadow-[0_8px_30px_rgba(7,86,173,.045)] sm:p-6">

            <div className="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full bg-[#E6F2FF] opacity-80 blur-[55px]" />

            <div className="relative">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF2FF] text-[#5965D9]">
                  <Sparkles size={20} />
                </div>

                <div>
                  <h2 className="text-[15px] font-black text-[#103D70]">
                    مؤشر الكفاءة
                  </h2>
                  <p className="mt-1 text-[10px] font-medium text-[#92A1B4]">
                    مؤشرات الإنجاز والالتزام
                  </p>
                </div>
              </div>

              <div className="mt-7 flex flex-col items-center gap-6 sm:flex-row sm:items-center">
                <div className="relative flex h-[145px] w-[145px] shrink-0 items-center justify-center">
                  <svg
                    className="h-full w-full -rotate-90 overflow-visible"
                    viewBox="0 0 110 110"
                    role="img"
                    aria-label={`مؤشر الأداء ${overallPerformance}%`}
                  >
                    <defs>
                      <linearGradient id="performanceGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#1674CC" />
                        <stop offset="100%" stopColor="#269D61" />
                      </linearGradient>
                    </defs>

                    <circle
                      cx="55"
                      cy="55"
                      r={radius}
                      stroke="#EDF2F8"
                      strokeWidth="9"
                      fill="none"
                    />

                    <circle
                      className="dashboard-ring"
                      cx="55"
                      cy="55"
                      r={radius}
                      stroke="url(#performanceGradient)"
                      strokeWidth="9"
                      strokeLinecap="round"
                      fill="none"
                      strokeDasharray={circumference}
                      strokeDashoffset={strokeDashoffset}
                    />
                  </svg>

                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-[29px] font-black tracking-tight text-[#103D70] tabular-nums">
                      {overallPerformance}%
                    </span>
                    <span className="mt-1 text-[10px] font-bold text-[#91A0B2]">
                      الأداء العام
                    </span>
                  </div>
                </div>

                <div className="w-full min-w-0 flex-1 space-y-4">
                  <div>
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="flex items-center gap-2 text-[11px] font-bold text-[#60758F]">
                        <span className="h-2 w-2 rounded-full bg-[#269D61]" />
                        نسبة الإنجاز
                      </span>
                      <span className="text-[13px] font-black text-[#269D61] tabular-nums">
                        {completionRate}%
                      </span>
                    </div>

                    <div className="h-[7px] overflow-hidden rounded-full bg-[#EDF4F0]">
                      <div
                        className="dashboard-progress h-full rounded-full bg-gradient-to-l from-[#269D61] to-[#65C995]"
                        style={{ width: `${completionRate}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="flex items-center gap-2 text-[11px] font-bold text-[#60758F]">
                        <span className="h-2 w-2 rounded-full bg-[#1674CC]" />
                        الالتزام بالمهلة
                      </span>
                      <span className="text-[13px] font-black text-[#1674CC] tabular-nums">
                        {onTimeRate}%
                      </span>
                    </div>

                    <div className="h-[7px] overflow-hidden rounded-full bg-[#EDF3FA]">
                      <div
                        className="dashboard-progress h-full rounded-full bg-gradient-to-l from-[#0756AD] to-[#55A8F2]"
                        style={{ width: `${onTimeRate}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-3">
                <div className="rounded-[16px] border border-[#DCEAFF] bg-[#F5F9FF] p-3">
                  <div className="flex items-center gap-2 text-[#7890AA]">
                    <CheckCircle2 size={15} />
                    <span className="text-[10px] font-bold">المكتملة</span>
                  </div>
                  <p className="mt-2 text-[22px] font-black text-[#269D61] tabular-nums">
                    {numberFormatter.format(completedCount)}
                  </p>
                </div>

                <div className="rounded-[16px] border border-[#F7DEDE] bg-[#FFF7F7] p-3">
                  <div className="flex items-center gap-2 text-[#B77D7A]">
                    <XCircle size={15} />
                    <span className="text-[10px] font-bold">المرفوضة</span>
                  </div>
                  <p className="mt-2 text-[22px] font-black text-[#D9534F] tabular-nums">
                    {numberFormatter.format(rejectedCount)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Recent complaints */}
        <section className="dashboard-enter dashboard-delay-3 overflow-hidden rounded-[24px] border border-[#E1EAF5] bg-white shadow-[0_8px_30px_rgba(7,86,173,.045)]">

          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EDF2F8] px-5 py-5 sm:px-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF3FF] text-[#0756AD]">
                <ClipboardList size={20} />
              </div>

              <div>
                <h2 className="text-[15px] font-black text-[#103D70]">
                  أحدث الشكاوى الواردة
                </h2>
                <p className="mt-1 text-[10px] font-medium text-[#92A1B4]">
                  آخر الشكاوى المسجلة في المنصة
                </p>
              </div>
            </div>

            <Link
              to={routes.adminComplaints}
              className="dashboard-action inline-flex items-center gap-2 rounded-xl border border-[#DCEAFF] bg-[#F5F9FF] px-3.5 py-2.5 text-[11px] font-extrabold text-[#0756AD] hover:bg-[#EAF3FF]"
            >
              عرض جميع الشكاوى
              <ArrowUpLeft size={14} />
            </Link>
          </div>

          {recentComplaints.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-5 py-14 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-[22px] border border-[#E0EBF8] bg-[#F5F9FF] text-[#8BA8C7]">
                <ClipboardList size={28} strokeWidth={1.5} />
              </div>

              <p className="mt-4 text-[13px] font-bold text-[#526D8C]">
                لا توجد شكاوى مسجلة حالياً
              </p>

              <p className="mt-2 text-[11px] text-[#9AAABD]">
                ستظهر الشكاوى الجديدة هنا فور تسجيلها.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#EEF3F8]">
              {recentComplaints.map((complaint, index) => (
                <Link
                  key={complaint.id}
                  to={`${routes.adminComplaintDetails}?id=${complaint.id}`}
                  className="dashboard-row group flex min-w-0 items-center justify-between gap-3 px-5 py-4 sm:px-6"
                >
                  <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E2ECF8] bg-[#F4F8FD] text-[#6D91B9] transition group-hover:border-[#BBD9F8] group-hover:bg-[#EAF3FF] group-hover:text-[#0756AD]">
                      <span className="text-[12px] font-black tabular-nums">
                        {index + 1}
                      </span>
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-[12px] font-extrabold text-[#244B78] transition group-hover:text-[#0756AD] sm:text-[13px]">
                        {complaint.title}
                      </p>

                      <p
                        dir="ltr"
                        className="mt-1 w-fit text-[10px] font-bold text-[#91A1B5] tabular-nums"
                      >
                        #{complaint.id}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <ComplaintStatusBadge status={complaint.status} />

                    <div className="hidden h-8 w-8 items-center justify-center rounded-lg bg-[#F1F6FC] text-[#8CA5C1] transition group-hover:bg-[#E5F1FF] group-hover:text-[#0756AD] sm:flex">
                      <ArrowLeft size={15} />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* Bottom banner */}
        <section className="dashboard-enter relative isolate overflow-hidden rounded-[20px] border border-[#DCEAFF] bg-gradient-to-l from-[#EDF5FF] via-white to-[#F3F8FF] px-5 py-4">
          <div className="pointer-events-none absolute -left-10 -top-16 -z-10 h-32 w-32 rounded-full bg-[#80BFFF]/20 blur-3xl" />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D7E8FB] bg-white text-[#1674CC] shadow-sm">
                <Megaphone size={19} />
              </div>

              <div>
                <p className="text-[12px] font-extrabold text-[#0756AD]">
                  معاً نحو خدمة رقمية أفضل
                </p>
                <p className="mt-1 text-[10px] font-medium text-[#8195AE]">
                  نحن هنا لخدمتكم دائماً، شكراً لثقتكم في منصة سجلك.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-full border border-[#D8E9FB] bg-white/80 px-3 py-2">
              <Zap size={14} className="text-[#269D61]" />
              <span className="text-[10px] font-bold text-[#52769B]">
                سجلك — إدارة أكثر كفاءة
              </span>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
