import {
  Building2,
  CalendarClock,
  CheckCircle,
  Copy,
  Download,
  LockKeyhole,
  Mail,
  Pencil,
  Plus,
  Printer,
  PauseCircle,
  PlayCircle,
  QrCode as QrCodeIcon,
  Search,
  Settings2,
  ShieldCheck,
  Trash2,
  UserCheck,
  UserPlus,
  UsersRound,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { ConfirmDialog } from '../../components/settings/ConfirmDialog';
import { EmployeeFormModal } from '../../components/settings/EmployeeFormModal';
import { QrCodeFormModal } from '../../components/settings/QrCodeFormModal';
import { QrCodeVisual } from '../../components/settings/QrCodeVisual';
import { useQrAccessDirectory } from '../../hooks/useQrAccessDirectory';
import {
  deleteEmployee,
  deleteQrCode,
  loadQrAccessDirectory,
  updateEmployee,
  updateQrCode,
} from '../../services/qrAccessService';
import {
  EMPLOYEE_ROLE_LABELS,
  MAX_EMPLOYEES_PER_QR,
} from '../../types/qrAccess';
import type {
  EmployeeRole,
  QrAccessCode,
  QrAccessStatus,
  QrEmployee,
} from '../../types/qrAccess';
import { formatDateTime } from '../../utils/complaints';
import QRCode from 'qrcode';

type ConfirmState = {
  title: string;
  description: string;
  onConfirm: () => void;
};

export function AdminSettingsPage() {
  const { qrCodes, employees } = useQrAccessDirectory();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [qrQuery, setQrQuery] = useState('');
  const [qrFilter, setQrFilter] = useState<'all' | QrAccessStatus>('all');
  const [employeeQuery, setEmployeeQuery] = useState('');

  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [editingQrCode, setEditingQrCode] = useState<QrAccessCode | null>(null);
  const [employeeModalOpen, setEmployeeModalOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<QrEmployee | null>(null);
  const [confirm, setConfirm] = useState<ConfirmState | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    };
  }, []);

  useEffect(() => {
    loadQrAccessDirectory();
  }, []);

  const showToast = (message: string) => {
    setToast(message);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 3600);
  };

  const selectedQr = useMemo(
    () => qrCodes.find((q) => q.id === selectedId) ?? qrCodes[0] ?? null,
    [qrCodes, selectedId],
  );

  const filteredQrCodes = useMemo(() => {
    const q = qrQuery.trim().toLowerCase();
    return qrCodes.filter((code) => {
      if (qrFilter !== 'all' && code.status !== qrFilter) return false;
      if (!q) return true;
      return `${code.label} ${code.code} ${code.department}`.toLowerCase().includes(q);
    });
  }, [qrCodes, qrQuery, qrFilter]);

  const qrEmployees = useMemo(
    () => (selectedQr ? employees.filter((e) => e.qrCodeId === selectedQr.id) : []),
    [employees, selectedQr],
  );

  const filteredEmployees = useMemo(() => {
    const q = employeeQuery.trim().toLowerCase();
    if (!q) return qrEmployees;
    return qrEmployees.filter((e) =>
      `${e.fullName} ${e.email} ${EMPLOYEE_ROLE_LABELS[e.role as EmployeeRole]}`
        .toLowerCase()
        .includes(q),
    );
  }, [qrEmployees, employeeQuery]);

  const activeQrCodes = qrCodes.filter((q) => q.status === 'active').length;
  const activeEmployees = employees.filter(
    (e) => e.active && qrCodes.some((q) => q.id === e.qrCodeId && q.status === 'active'),
  ).length;
  const canAddEmployee = Boolean(selectedQr) && qrEmployees.length < MAX_EMPLOYEES_PER_QR;

  const handleCopy = async (text: string, message: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(message);
    } catch {
      showToast('تعذر النسخ تلقائياً، يمكنك نسخ الرمز يدوياً.');
    }
  };

  const buildQrDataUrl = async (qr: QrAccessCode): Promise<string> => {
    return QRCode.toDataURL(qr.code, {
      errorCorrectionLevel: 'M',
      margin: 2,
      width: 1024,
      color: { dark: '#0B2447', light: '#FFFFFF' },
    });
  };

  const handleDownloadQr = async (qr: QrAccessCode) => {
    try {
      const dataUrl = await buildQrDataUrl(qr);
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = `sajjalek-qr-${qr.code}.png`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      showToast(`تم تحميل رمز QR ${qr.code} بنجاح.`);
    } catch {
      showToast('تعذر تحميل رمز QR، حاول مرة أخرى.');
    }
  };

  const handlePrintQr = async (qr: QrAccessCode) => {
    try {
      const dataUrl = await buildQrDataUrl(qr);
      const printWindow = window.open('', '_blank', 'width=700,height=700');
      if (!printWindow) {
        showToast('يرجى السماح بالنوافذ المنبثقة لطباعة رمز QR.');
        return;
      }
      const safeCode = qr.code.replace(/[<>&"']/g, '');
      printWindow.document.write(`<!doctype html>
<html dir="rtl">
<head>
  <meta charset="utf-8" />
  <title>رمز QR ${safeCode}</title>
  <style>
    @page { size: auto; margin: 10mm; }
    html, body { height: 100%; }
    body { margin: 0; display: flex; align-items: center; justify-content: center; background: #ffffff; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    img { width: 72mm; height: 72mm; max-width: 90vw; max-height: 90vh; object-fit: contain; display: block; }
  </style>
</head>
<body>
  <img src="${dataUrl}" alt="رمز QR ${safeCode}" />
  <script>
    (function () {
      var img = document.querySelector('img');
      function doPrint() { setTimeout(function () { window.focus(); window.print(); }, 120); }
      if (!img) return;
      if (img.complete) { doPrint(); } else { img.onload = doPrint; img.onerror = doPrint; }
      window.onafterprint = function () { window.close(); };
    })();
  </script>
</body>
</html>`);
      printWindow.document.close();
    } catch {
      showToast('تعذر تجهيز رمز QR للطباعة، حاول مرة أخرى.');
    }
  };

  const openNewQr = () => {
    setEditingQrCode(null);
    setQrModalOpen(true);
  };

  const openEditQr = (qr: QrAccessCode) => {
    setEditingQrCode(qr);
    setQrModalOpen(true);
  };

  const openNewEmployee = () => {
    if (!selectedQr || !canAddEmployee) return;
    setEditingEmployee(null);
    setEmployeeModalOpen(true);
  };

  const openEditEmployee = (employee: QrEmployee) => {
    setEditingEmployee(employee);
    setEmployeeModalOpen(true);
  };

  const handleToggleQr = (qr: QrAccessCode) => {
    const nextStatus: QrAccessStatus = qr.status === 'active' ? 'paused' : 'active';
    updateQrCode(qr.id, { status: nextStatus });
    showToast(
      nextStatus === 'active'
        ? `تم تفعيل رمز QR ${qr.code} لاستقبال الشكاوى.`
        : `تم إيقاف رمز QR ${qr.code} مؤقتاً.`,
    );
  };

  const handleToggleEmployee = (employee: QrEmployee) => {
    updateEmployee(employee.id, { active: !employee.active });
    showToast(
      employee.active
        ? `تم تعطيل حساب ${employee.fullName}.`
        : `تم تفعيل حساب ${employee.fullName}.`,
    );
  };

  return (
    <div dir="rtl" className="w-full min-w-0 text-[#063B80]">
      <div className="mx-auto w-full max-w-[1440px] space-y-4">
        {/* Hero */}
        <section className="relative overflow-hidden rounded-[22px] bg-gradient-to-l from-[#0756AD] via-[#0A63C7] to-[#063B80] px-6 py-6 text-white shadow-[0_16px_36px_rgba(7,86,173,0.18)] ring-1 ring-[#0A63C7]/20">
          <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -left-10 -bottom-16 h-52 w-52 rounded-full bg-white/5" />
          <div className="pointer-events-none absolute left-1/3 top-0 h-24 w-24 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 leading-none opacity-60">
            <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="block h-[46px] w-full" aria-hidden="true">
              <path d="M0,58 C200,90 420,86 640,58 C860,30 1100,20 1440,62 L1440,90 L0,90 Z" fill="#1674CC" fillOpacity="0.35" />
            </svg>
          </div>

          <div className="relative flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex items-start gap-4">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[16px] bg-white/12 text-white ring-1 ring-white/20 shadow-[0_8px_18px_rgba(6,59,128,0.2)]">
                <Settings2 size={26} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <div>
                <p className="text-[11px] font-bold tracking-wide text-[#DCEAFF]/90">إعدادات النظام الإداري</p>
                <h1 className="mt-1 text-[24px] font-extrabold leading-tight sm:text-[27px]">
                  أكواد QR وحسابات موظفي الشكاوى
                </h1>
                <p className="mt-2 max-w-[680px] text-[13px] font-medium leading-6 text-[#DCEAFF]">
                  أنشئ أكواد QR لتقديم الشكاوى للمواطنين، واربط بكل رمز حسابين إداريين كحد أقصى لإدارة شكاواه.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <HeroStat label="إجمالي أكواد QR" value={qrCodes.length} />
              <HeroStat label="حسابات الموظفين" value={employees.length} />
              <HeroStat label="حسابات نشطة" value={activeEmployees} />
              <HeroStat label="أكواد نشطة" value={activeQrCodes} />
              <button
                type="button"
                onClick={openNewQr}
                className="inline-flex h-11 items-center gap-2 rounded-[12px] bg-white px-5 text-[13px] font-extrabold text-[#0756AD] shadow-[0_10px_22px_rgba(6,59,128,0.2)] transition hover:-translate-y-[1px] hover:bg-[#F0F7FF] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Plus size={18} strokeWidth={2.4} />
                <span>إنشاء رمز QR جديد</span>
              </button>
            </div>
          </div>
        </section>

        {/* Main two-column workspace */}
        <div className="grid items-start gap-4 xl:grid-cols-[390px_minmax(0,1fr)]">
          {/* QR codes list */}
          <section className="overflow-hidden rounded-[20px] border border-[#D5E4F8] bg-white shadow-[0_10px_28px_rgba(7,86,173,0.06)]">
            <div className="border-b border-[#E6EFF8] bg-gradient-to-l from-[#F5F9FF] to-white px-4 py-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-[#0756AD] text-white shadow-[0_6px_14px_rgba(7,86,173,0.18)]">
                    <QrCodeIcon size={18} strokeWidth={1.9} />
                  </span>
                  <div>
                    <h2 className="text-[15px] font-extrabold text-[#063B80]">قائمة أكواد QR</h2>
                    <p className="text-[10px] font-medium text-[#7A93AF]">عدد غير محدود من أكواد QR</p>
                  </div>
                </div>
                <span className="rounded-full bg-[#EAF3FF] px-2.5 py-1 text-[11px] font-extrabold text-[#0756AD] ring-1 ring-[#CFE0F5]">
                  {qrCodes.length}
                </span>
              </div>

              <div className="relative mt-3">
                <Search size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#7A93AF]" />
                <input
                  value={qrQuery}
                  onChange={(e) => setQrQuery(e.target.value)}
                  placeholder="ابحث باسم رمز QR أو محتواه..."
                  className="h-10 w-full rounded-[10px] border border-[#D5E4F8] bg-[#F8FBFF] pr-9 pl-3 text-[12px] font-medium text-[#063B80] outline-none transition placeholder:text-[#94A8BE] focus:border-[#1674CC] focus:ring-2 focus:ring-[#DCEAFF]"
                />
              </div>

              <div className="mt-2.5 flex items-center gap-1.5">
                {(['all', 'active', 'paused'] as const).map((value) => {
                  const label = value === 'all' ? 'الكل' : value === 'active' ? 'نشط' : 'متوقف';
                  return (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setQrFilter(value)}
                      className={`h-8 rounded-[9px] px-3 text-[11px] font-bold transition ${
                        qrFilter === value
                          ? 'bg-[#0756AD] text-white shadow-[0_4px_10px_rgba(7,86,173,0.2)]'
                          : 'bg-[#F2F7FD] text-[#5F7FA3] hover:bg-[#E6F0FC]'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="max-h-[760px] space-y-2.5 overflow-y-auto p-3">
              {filteredQrCodes.length === 0 ? (
                <div className="px-3 py-10 text-center">
                  <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F0F7FF] text-[#7A93AF] ring-1 ring-[#DCEAFF]">
                    <QrCodeIcon size={22} />
                  </span>
                  <p className="mt-3 text-[13px] font-extrabold text-[#063B80]">
                    {qrCodes.length === 0 ? 'لا توجد أكواد QR بعد' : 'لا توجد نتائج مطابقة'}
                  </p>
                  <p className="mt-1 text-[11px] font-medium text-[#7A93AF]">
                    {qrCodes.length === 0 ? 'ابدأ بإنشاء أول رمز QR للمواطنين.' : 'جرّب تغيير البحث أو الفلتر.'}
                  </p>
                </div>
              ) : (
                filteredQrCodes.map((qr) => {
                  const count = employees.filter((e) => e.qrCodeId === qr.id).length;
                  const isSelected = selectedQr?.id === qr.id;
                  return (
                    <button
                      key={qr.id}
                      type="button"
                      onClick={() => {
                        setSelectedId(qr.id);
                        setEmployeeQuery('');
                      }}
                      className={`block w-full rounded-[14px] border p-3 text-right transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1674CC] ${
                        isSelected
                          ? 'border-[#1674CC] bg-[#F2F8FF] shadow-[0_8px_20px_rgba(7,86,173,0.1)] ring-1 ring-[#CFE3FA]'
                          : 'border-[#E2ECF8] bg-white hover:border-[#C9DAEE] hover:bg-[#FAFCFF]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-bold ring-1 ${
                            qr.status === 'active'
                              ? 'bg-[#E8F7EE] text-[#1E7A3C] ring-[#BFE6CD]'
                              : 'bg-[#F2F4F7] text-[#6A7F96] ring-[#DCE3EB]'
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              qr.status === 'active' ? 'bg-[#269D4D]' : 'bg-[#94A8BE]'
                            }`}
                          />
                          {qr.status === 'active' ? 'نشط' : 'متوقف'}
                        </span>
                        <span dir="ltr" className="rounded-[6px] bg-[#EAF3FF] px-2 py-0.5 font-mono text-[11px] font-extrabold text-[#0756AD]">
                          {qr.code}
                        </span>
                      </div>

                      <div className="mt-2 flex items-center gap-3 rounded-[10px] bg-white px-3 py-2 ring-1 ring-[#EBF2FA]">
                        <QrCodeVisual value={qr.code} compact paused={qr.status === 'paused'} />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[13px] font-extrabold text-[#063B80]">
                            {qr.label}
                          </p>
                          <p className="mt-1 inline-flex items-center gap-1 text-[10px] font-bold text-[#0756AD]">
                            <UsersRound size={12} aria-hidden="true" />
                            <span>
                              {count} / {MAX_EMPLOYEES_PER_QR} حساب موظف
                            </span>
                          </p>
                          {qr.department && (
                            <p className="mt-0.5 inline-flex max-w-full items-center gap-1 truncate text-[10px] font-medium text-[#6A87A8]">
                              <Building2 size={12} aria-hidden="true" />
                              <span className="truncate">{qr.department}</span>
                            </p>
                          )}
                        </div>
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            <div className="border-t border-[#E6EFF8] bg-[#F8FBFF] px-4 py-3">
              <button
                type="button"
                onClick={openNewQr}
                className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-[10px] border border-dashed border-[#9DC3EC] bg-white text-[12px] font-bold text-[#0756AD] transition hover:border-[#0756AD] hover:bg-[#F0F7FF]"
              >
                <Plus size={15} />
                <span>إضافة رمز QR آخر</span>
              </button>
            </div>
          </section>

          {/* Selected QR details + linked employees */}
          <div className="min-w-0 space-y-4">
            {!selectedQr ? (
              <section className="rounded-[20px] border border-[#D5E4F8] bg-white px-6 py-16 text-center shadow-[0_10px_28px_rgba(7,86,173,0.05)]">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#EAF3FF] text-[#0756AD] ring-1 ring-[#D5E4F8]">
                  <QrCodeIcon size={30} strokeWidth={1.7} />
                </span>
                <h2 className="mt-4 text-[18px] font-extrabold text-[#063B80]">ابدأ بإنشاء رمز QR لتقديم الشكاوى</h2>
                <p className="mx-auto mt-2 max-w-[460px] text-[13px] font-medium leading-7 text-[#5F7FA3]">
                  سيُعرض رمز QR للمواطنين لمسحه عند تقديم شكواكهم، وستتمكن من ربط حسابين إداريين خاصين به.
                </p>
                <button
                  type="button"
                  onClick={openNewQr}
                  className="mt-6 inline-flex h-10 items-center gap-2 rounded-[11px] bg-[#0756AD] px-5 text-[13px] font-bold text-white transition hover:bg-[#063B80]"
                >
                  <Plus size={17} />
                  <span>إنشاء أول رمز QR</span>
                </button>
              </section>
            ) : (
              <>
                {/* QR showcase */}
                <section className="overflow-hidden rounded-[20px] border border-[#D5E4F8] bg-white shadow-[0_10px_28px_rgba(7,86,173,0.06)]">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DCEAFF] bg-gradient-to-l from-[#F5F9FF] to-white px-5 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-[#0756AD] text-white shadow-[0_6px_14px_rgba(7,86,173,0.18)]">
                        <QrCodeIcon size={18} strokeWidth={1.9} />
                      </span>
                      <div>
                        <h2 className="text-[15px] font-extrabold text-[#063B80]">رمز QR لتقديم الشكاوى</h2>
                        <p className="text-[10px] font-medium text-[#7A93AF]">
                          يُمسح من قِبل المواطن عبر الكاميرا قبل تعبئة الشكوى
                        </p>
                      </div>
                      <span
                        className={`mr-1 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-extrabold ring-1 ${
                          selectedQr.status === 'active'
                            ? 'bg-[#E8F7EE] text-[#1E7A3C] ring-[#BFE6CD]'
                            : 'bg-[#F2F4F7] text-[#6A7F96] ring-[#DCE3EB]'
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            selectedQr.status === 'active' ? 'bg-[#269D4D]' : 'bg-[#94A8BE]'
                          }`}
                        />
                        {selectedQr.status === 'active' ? 'نشط' : 'متوقف'}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <ActionButton icon={<Copy size={14} />} label="نسخ الرمز" onClick={() => void handleCopy(selectedQr.code, `تم نسخ محتوى رمز QR ${selectedQr.code}.`)} />
                      <ActionButton icon={<Download size={14} />} label="تحميل" onClick={() => handleDownloadQr(selectedQr)} />
                      <ActionButton icon={<Printer size={14} />} label="طباعة" onClick={() => handlePrintQr(selectedQr)} />
                      <ActionButton icon={<Pencil size={14} />} label="تعديل" onClick={() => openEditQr(selectedQr)} />
                      <ActionButton
                        icon={selectedQr.status === 'active' ? <PauseCircle size={14} /> : <PlayCircle size={14} />}
                        label={selectedQr.status === 'active' ? 'إيقاف' : 'تفعيل'}
                        onClick={() => handleToggleQr(selectedQr)}
                      />
                      <ActionButton
                        icon={<Trash2 size={14} />}
                        label="حذف"
                        danger
                        onClick={() =>
                          setConfirm({
                            title: 'حذف رمز QR',
                            description: `سيتم حذف رمز QR ${selectedQr.code} وجميع الحسابات المرتبطة به (${qrEmployees.length} حساب). لا يمكن التراجع عن هذا الإجراء في هذه الجلسة.`,
                            onConfirm: () => {
                              deleteQrCode(selectedQr.id);
                              setSelectedId(null);
                              showToast(`تم حذف رمز QR ${selectedQr.code} وحساباته.`);
                            },
                          })
                        }
                      />
                    </div>
                  </div>

                  <div className="p-5">
                    <div className="relative overflow-hidden rounded-[16px] border border-dashed border-[#BDD4EE] bg-gradient-to-b from-[#FBFDFF] to-[#F5F9FF] px-5 py-6">
                      <div className="pointer-events-none absolute -left-8 -top-8 h-24 w-24 rounded-full border border-[#D5E4F8]" />
                      <div className="pointer-events-none absolute -right-8 -bottom-8 h-24 w-24 rounded-full border border-[#D5E4F8]" />

                      <div className="relative flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <p className="text-[11px] font-bold text-[#6A87A8]">اسم المكتب / رمز QR</p>
                          <h3 className="mt-1 text-[18px] font-extrabold text-[#063B80]">
                            {selectedQr.label}
                          </h3>
                          <p className="mt-1 flex items-center gap-1.5 text-[11px] font-medium text-[#5F7FA3]">
                            <Building2 size={13} />
                            <span>{selectedQr.department || 'غير محدد الإدارة'}</span>
                          </p>
                        </div>
                        <div className="text-left">
                          <p className="text-[10px] font-bold text-[#7A93AF]">تاريخ الإنشاء</p>
                          <p className="mt-1 flex items-center gap-1.5 text-[11px] font-bold text-[#4F7DAA]">
                            <CalendarClock size={13} />
                            <span>{formatDateTime(selectedQr.createdAt)}</span>
                          </p>
                        </div>
                      </div>

                      <div className="relative mx-auto mt-5 max-w-[720px] rounded-[14px] border border-[#DCEAFF] bg-white px-6 py-5 shadow-[0_8px_22px_rgba(7,86,173,0.05)]">
                        <QrCodeVisual
                          value={selectedQr.code}
                          paused={selectedQr.status === 'paused'}
                          className="mx-auto"
                        />
                        <div className="mt-3 flex flex-col items-center gap-1 border-t border-dashed border-[#E6EFF8] pt-3">
                          <span dir="ltr" className="font-mono text-[18px] font-extrabold tracking-[0.18em] text-[#0756AD]">
                            {selectedQr.code}
                          </span>
                          <span className="text-[10px] font-semibold text-[#7A93AF]">
                            QR Code · امسح الرمز من تطبيق سجلك لتقديم الشكوى
                          </span>
                        </div>
                      </div>

                      {selectedQr.notes && (
                        <p className="relative mt-4 rounded-[10px] bg-white/80 px-3.5 py-2.5 text-[11px] font-medium leading-6 text-[#5F7FA3] ring-1 ring-[#E6EFF8]">
                          <span className="font-bold text-[#063B80]">ملاحظات: </span>
                          {selectedQr.notes}
                        </p>
                      )}
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-2 rounded-[11px] bg-[#EAF3FF] px-4 py-2.5 text-[11px] font-bold text-[#0756AD] ring-1 ring-[#CFE0F5]">
                      <ShieldCheck size={15} className="shrink-0" aria-hidden="true" />
                      <span>
                        كل شكوى تُقدَّم عبر هذا الرمز تُربط به تلقائياً، وتظهر لحسابَي الموظفين المرتبطين به.
                      </span>
                    </div>
                  </div>
                </section>

                {/* Linked employee accounts (max 2) */}
                <section className="overflow-hidden rounded-[20px] border border-[#D5E4F8] bg-white shadow-[0_10px_28px_rgba(7,86,173,0.06)]">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6EFF8] bg-gradient-to-l from-[#F5F9FF] to-white px-5 py-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-[#0756AD] text-white shadow-[0_6px_14px_rgba(7,86,173,0.18)]">
                        <UsersRound size={20} strokeWidth={1.8} />
                      </span>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h2 className="text-[16px] font-extrabold text-[#063B80]">حسابات الموظفين</h2>
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ring-1 ${
                              qrEmployees.length >= MAX_EMPLOYEES_PER_QR
                                ? 'bg-[#FFF2DE] text-[#A05F00] ring-[#F5D9A8]'
                                : 'bg-[#EAF3FF] text-[#0756AD] ring-[#CFE0F5]'
                            }`}
                          >
                            {qrEmployees.length} / {MAX_EMPLOYEES_PER_QR} حساب
                          </span>
                        </div>
                        <p className="mt-0.5 text-[11px] font-medium text-[#6A87A8]">
                          قائمة مستقلة خاصة بالرمز{' '}
                          <span dir="ltr" className="font-mono font-bold text-[#0756AD]">{selectedQr.code}</span>
                          {' '}· حسابان كحد أقصى لكل رمز QR
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={openNewEmployee}
                      disabled={!canAddEmployee}
                      title={canAddEmployee ? 'إضافة حساب موظف' : 'بلغت الحد الأقصى: حسابان لكل رمز QR'}
                      className="inline-flex h-10 items-center gap-2 rounded-[11px] bg-[#0756AD] px-4 text-[12px] font-extrabold text-white shadow-[0_8px_18px_rgba(7,86,173,0.2)] transition hover:bg-[#063B80] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1674CC] disabled:cursor-not-allowed disabled:bg-[#C6D8EC] disabled:text-[#5F7FA3] disabled:shadow-none"
                    >
                      <UserPlus size={16} />
                      <span>{canAddEmployee ? 'إضافة حساب موظف' : 'اكتمل الحد (2/2)'}</span>
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EDF4FC] px-5 py-3">
                    <div className="relative w-full max-w-[340px]">
                      <Search size={15} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#7A93AF]" />
                      <input
                        value={employeeQuery}
                        onChange={(e) => setEmployeeQuery(e.target.value)}
                        placeholder="ابحث باسم الموظف أو بريده أو دوره..."
                        className="h-9 w-full rounded-[10px] border border-[#D5E4F8] bg-[#F8FBFF] pr-9 pl-3 text-[12px] font-medium text-[#063B80] outline-none transition placeholder:text-[#94A8BE] focus:border-[#1674CC] focus:ring-2 focus:ring-[#DCEAFF]"
                      />
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#269D4D]">
                      <UserCheck size={14} />
                      <span>{qrEmployees.filter((e) => e.active).length} حساب نشط</span>
                    </span>
                  </div>

                  {filteredEmployees.length === 0 ? (
                    <div className="px-6 py-12 text-center">
                      <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#F0F7FF] text-[#7A93AF] ring-1 ring-[#DCEAFF]">
                        <UserPlus size={24} strokeWidth={1.7} />
                      </span>
                      <h3 className="mt-3 text-[15px] font-extrabold text-[#063B80]">
                        {qrEmployees.length === 0 ? 'لا توجد حسابات مرتبطة بهذا الرمز' : 'لا توجد نتائج مطابقة'}
                      </h3>
                      <p className="mx-auto mt-1.5 max-w-[440px] text-[12px] font-medium leading-6 text-[#5F7FA3]">
                        {qrEmployees.length === 0
                          ? 'أضف حسابات الموظفين المخصصين لمعالجة الشكاوى المقدمة عبر هذا الرمز؛ يمكنهم تسجيل الدخول ببياناتهم مباشرة.'
                          : 'جرّب تغيير كلمة البحث.'}
                      </p>
                      {qrEmployees.length === 0 && canAddEmployee && (
                        <button
                          type="button"
                          onClick={openNewEmployee}
                          className="mt-5 inline-flex h-10 items-center gap-2 rounded-[11px] bg-[#0756AD] px-5 text-[12px] font-bold text-white transition hover:bg-[#063B80]"
                        >
                          <Plus size={16} />
                          <span>إضافة أول حساب موظف</span>
                        </button>
                      )}
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[820px] border-collapse text-right">
                        <thead>
                          <tr className="border-b border-[#E6EFF8] bg-[#FAFCFF] text-[10px] font-extrabold text-[#6A87A8]">
                            <th className="px-5 py-3">الموظف</th>
                            <th className="px-4 py-3">البريد الإلكتروني</th>
                            <th className="px-4 py-3">الدور الإداري</th>
                            <th className="px-4 py-3">الحالة</th>
                            <th className="px-4 py-3">تاريخ الإضافة</th>
                            <th className="px-5 py-3 text-left">الإجراءات</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#EDF4FC]">
                          {filteredEmployees.map((employee) => (
                            <tr key={employee.id} className="transition hover:bg-[#F8FBFF]">
                              <td className="px-5 py-3.5">
                                <div className="flex items-center gap-3">
                                  <span
                                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] text-[13px] font-extrabold ${
                                      employee.active
                                        ? 'bg-[#DCEAFF] text-[#0756AD]'
                                        : 'bg-[#EEF2F6] text-[#8CA0B5]'
                                    }`}
                                  >
                                    {employee.fullName.trim().charAt(0)}
                                  </span>
                                  <span className="text-[13px] font-extrabold text-[#063B80]">
                                    {employee.fullName}
                                  </span>
                                </div>
                              </td>
                              <td className="px-4 py-3.5">
                                <span dir="ltr" className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-[#3973A8]">
                                  <Mail size={13} className="text-[#7A93AF]" />
                                  {employee.email}
                                </span>
                              </td>
                              <td className="px-4 py-3.5">
                                <span className="inline-flex rounded-full bg-[#EEF5FD] px-2.5 py-1 text-[10px] font-bold text-[#0756AD] ring-1 ring-[#DCEAFF]">
                                  {EMPLOYEE_ROLE_LABELS[employee.role]}
                                </span>
                              </td>
                              <td className="px-4 py-3.5">
                                <span
                                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-extrabold ring-1 ${
                                    employee.active
                                      ? 'bg-[#E8F7EE] text-[#1E7A3C] ring-[#BFE6CD]'
                                      : 'bg-[#F2F4F7] text-[#6A7F96] ring-[#DCE3EB]'
                                  }`}
                                >
                                  <span
                                    className={`h-1.5 w-1.5 rounded-full ${
                                      employee.active ? 'bg-[#269D4D]' : 'bg-[#94A8BE]'
                                    }`}
                                  />
                                  {employee.active ? 'نشط' : 'معطّل'}
                                </span>
                              </td>
                              <td className="px-4 py-3.5 text-[11px] font-medium text-[#6A87A8]">
                                {formatDateTime(employee.createdAt)}
                              </td>
                              <td className="px-5 py-3.5">
                                <div className="flex items-center justify-end gap-1.5">
                                  <IconButton
                                    label="نسخ بيانات الدخول"
                                    onClick={() =>
                                      void handleCopy(
                                        `البريد: ${employee.email}`,
                                        `تم نسخ بريد ${employee.fullName}.`,
                                      )
                                    }
                                    icon={<LockKeyhole size={15} />}
                                  />
                                  <IconButton
                                    label="تعديل الحساب"
                                    onClick={() => openEditEmployee(employee)}
                                    icon={<Pencil size={15} />}
                                  />
                                  <IconButton
                                    label={employee.active ? 'تعطيل الحساب' : 'تفعيل الحساب'}
                                    onClick={() => handleToggleEmployee(employee)}
                                    icon={employee.active ? <PauseCircle size={15} /> : <PlayCircle size={15} />}
                                  />
                                  <IconButton
                                    label="حذف الحساب"
                                    danger
                                    onClick={() =>
                                      setConfirm({
                                        title: 'حذف حساب الموظف',
                                        description: `سيتم حذف حساب ${employee.fullName} (${employee.email}) من قائمة حسابات هذا الرمز.`,
                                        onConfirm: () => {
                                          deleteEmployee(employee.id);
                                          showToast(`تم حذف حساب ${employee.fullName}.`);
                                        },
                                      })
                                    }
                                    icon={<Trash2 size={15} />}
                                  />
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  <div className="border-t border-[#E6EFF8] bg-[#F8FBFF] px-5 py-2.5 text-[10px] font-medium text-[#7A93AF]">
                    الحد الأقصى حسابان لكل رمز QR. الحسابات تجريبية ومحفوظة في ذاكرة الجلسة فقط، ويمكن لموظفيها تسجيل الدخول إلى بوابة الإدارة دون صلاحية الوصول إلى الإعدادات.
                  </div>
                </section>
              </>
            )}
          </div>
        </div>
      </div>

      {qrModalOpen && (
        <QrCodeFormModal
          key={editingQrCode?.id ?? 'new-qr-code'}
          open
          editing={editingQrCode}
          onClose={() => setQrModalOpen(false)}
          onSaved={showToast}
        />
      )}

      {employeeModalOpen && selectedQr && (
        <EmployeeFormModal
          key={`${selectedQr.id}-${editingEmployee?.id ?? 'new-employee'}`}
          open
          qrCode={selectedQr}
          editing={editingEmployee}
          onClose={() => setEmployeeModalOpen(false)}
          onSaved={showToast}
        />
      )}

      <ConfirmDialog
        open={Boolean(confirm)}
        title={confirm?.title ?? ''}
        description={confirm?.description ?? ''}
        onConfirm={() => confirm?.onConfirm()}
        onClose={() => setConfirm(null)}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-5 z-50 flex max-w-[420px] items-center gap-2.5 rounded-[13px] border border-[#BFE6CD] bg-[#E8F7EE] px-4 py-3 text-[12px] font-bold text-[#1E7A3C] shadow-[0_14px_32px_rgba(6,59,128,0.16)]"
        >
          <CheckCircle size={18} className="shrink-0" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}

function HeroStat({ label, value }: { label: string; value: number }) {
  return (
    <div className="min-w-[108px] rounded-[13px] bg-white/10 px-3.5 py-2.5 ring-1 ring-white/15 backdrop-blur-[2px]">
      <p className="text-[10px] font-semibold text-[#DCEAFF]/90">{label}</p>
      <p className="mt-0.5 text-[20px] font-extrabold leading-none text-white">{value}</p>
    </div>
  );
}

function ActionButton({
  icon,
  label,
  onClick,
  danger = false,
}: {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  danger?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={label}
      className={`inline-flex h-8 items-center gap-1.5 rounded-[9px] border px-2.5 text-[11px] font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1674CC] ${
        danger
          ? 'border-[#F1C9C9] bg-[#FFF8F8] text-[#B42318] hover:bg-[#FDECEC]'
          : 'border-[#D5E4F8] bg-white text-[#0756AD] hover:bg-[#EAF3FF]'
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}

function IconButton({
  icon,
  label,
  onClick,
  danger = false,
}: {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  danger?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={label}
      aria-label={label}
      className={`flex h-8 w-8 items-center justify-center rounded-[9px] border transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1674CC] ${
        danger
          ? 'border-[#F1C9C9] bg-white text-[#C0392B] hover:bg-[#FDECEC]'
          : 'border-[#DCEAFF] bg-white text-[#0756AD] hover:bg-[#EAF3FF]'
      }`}
    >
      {icon}
    </button>
  );
}
