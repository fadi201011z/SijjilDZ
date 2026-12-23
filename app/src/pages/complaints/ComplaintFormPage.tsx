
import {
  AlertCircle,
  ChevronLeft,
  FileText,
  LoaderCircle,
  LockKeyhole,
  Mail,
  MessageSquareText,
  Phone,
  Send,
  ShieldCheck,
  UserRound,
} from 'lucide-react';

import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { FlowHeader } from '../../components/common/FlowHeader';
import { MobileShell } from '../../components/common/MobileShell';
import { routes } from '../../constants/routes';
import { useComplaintFlow } from '../../context/ComplaintFlowContext';
import { submitComplaint } from '../../services/complaintService';

type FieldErrors = {
  fullName?: string;
  phone?: string;
  email?: string;
  details?: string;
};

function validate(values: {
  fullName: string;
  phone: string;
  email: string;
  details: string;
}): FieldErrors {
  const errors: FieldErrors = {};

  const fullName = values.fullName.trim();
  const phone = values.phone.trim();
  const email = values.email.trim();
  const details = values.details.trim();

  if (!fullName) {
    errors.fullName = 'يرجى إدخال الاسم واللقب.';
  } else if (fullName.length < 3) {
    errors.fullName = 'الاسم المدخل قصير جداً.';
  }

  if (!phone) {
    errors.phone = 'رقم الهاتف مطلوب.';
  } else if (!/^0[567][0-9]{8}$/.test(phone)) {
    errors.phone = 'يرجى إدخال رقم هاتف جزائري صحيح.';
  }

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'البريد الإلكتروني غير صحيح.';
  }

  if (!details) {
    errors.details = 'يرجى كتابة تفاصيل الشكوى.';
  } else if (details.length < 10) {
    errors.details = 'يرجى تقديم تفاصيل أكثر عن المشكلة.';
  }

  return errors;
}

const glassCard =
  'border border-white/80 bg-white/65 shadow-[0_12px_40px_rgba(42,91,148,0.075),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-2xl';

export function ComplaintFormPage() {
  const navigate = useNavigate();

  const {
    state,
    updateForm,
    setSubmitting,
    setSubmitSuccess,
    setSubmitError,
  } = useComplaintFlow();

  const [touched, setTouched] = useState<Record<keyof FieldErrors, boolean>>({
    fullName: false,
    phone: false,
    email: false,
    details: false,
  });

  const [submitAttempted, setSubmitAttempted] = useState(false);

  const errors = useMemo(() => validate(state.form), [state.form]);

  const hasErrors = Object.keys(errors).length > 0;
  const isSubmitting = state.status === 'submitting';

  const showError = (key: keyof FieldErrors) =>
    submitAttempted || touched[key] ? errors[key] : undefined;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setSubmitAttempted(true);

    if (hasErrors || isSubmitting) return;

    if (!state.qrCodeValue) {
      navigate(routes.newComplaintScan, { replace: true });
      return;
    }

    try {
      setSubmitting();

      const result = await submitComplaint({
        qrCodeValue: state.qrCodeValue,
        form: {
          fullName: state.form.fullName.trim(),
          phone: state.form.phone.trim(),
          email: state.form.email.trim(),
          details: state.form.details.trim(),
        },
      });

      setSubmitSuccess(result.referenceId);

      navigate(routes.newComplaintSuccess, { replace: true });
    } catch {
      setSubmitError();
    }
  };

  return (
    <MobileShell>
      <div
        dir="rtl"
        className="relative flex min-h-svh w-full flex-1 flex-col overflow-x-hidden bg-[#EDF5FF] sm:min-h-0"
      >

        {/* =====================================
            HEADER
            Seamless background integration
        ===================================== */}

        <div className="relative z-30 shrink-0 bg-transparent">
          <FlowHeader
            showBack
            onBack={() => navigate(routes.newComplaintScan)}
          />
        </div>

        {/* =====================================
            MAIN CONTENT
        ===================================== */}

        <main className="relative isolate mx-auto flex w-full max-w-[520px] flex-1 flex-col overflow-hidden px-5 pb-8 pt-5">

          {/* Liquid Glass Background */}

          <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">

            <div className="absolute -right-28 -top-20 h-[280px] w-[280px] rounded-full bg-[#9BCBFF]/25 blur-[80px]" />

            <div className="absolute -left-32 top-[35%] h-[250px] w-[250px] rounded-full bg-[#B5D9FF]/25 blur-[85px]" />

            <div className="absolute -bottom-24 right-[20%] h-[260px] w-[260px] rounded-full bg-white/60 blur-[85px]" />

            <div
              className="absolute inset-0 opacity-[0.10]"
              style={{
                backgroundImage:
                  'radial-gradient(#8BAFD8 0.7px, transparent 0.7px)',
                backgroundSize: '22px 22px',
              }}
            />

          </div>

          {/* =====================================
              PAGE HEADING
          ===================================== */}

          <header className="relative mb-6">

            <div className="mb-3 flex items-center gap-2">
              <span className="h-[3px] w-7 rounded-full bg-[#2678CF]" />

              <span className="text-[11px] font-bold tracking-wide text-[#2678CF]">
                بوابة الخدمات الحكومية
              </span>
            </div>

            <div className="flex items-center justify-between gap-3">

              <div>
                <h1 className="text-[26px] font-extrabold tracking-tight text-[#173858]">
                  تقديم شكوى
                </h1>

                <p className="mt-2 max-w-[300px] text-[12px] leading-6 text-[#7189A4]">
                  أدخل بياناتك وتفاصيل المشكلة لنتمكن من متابعة طلبك.
                </p>
              </div>

              {/* Refined Glass Icon */}

              <div className="relative flex h-[58px] w-[58px] shrink-0 items-center justify-center overflow-hidden rounded-[21px] border border-white/90 bg-gradient-to-br from-white/90 via-white/60 to-[#DCEBFC]/80 shadow-[0_8px_24px_rgba(47,112,181,0.09),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-2xl">

                <div className="pointer-events-none absolute inset-[4px] rounded-[17px] border border-white/70" />

                <div className="pointer-events-none absolute -right-4 -top-5 h-12 w-12 rounded-full bg-white/70 blur-xl" />

                <FileText
                  size={26}
                  strokeWidth={1.65}
                  className="relative z-10 text-[#2878C8]"
                />

              </div>

            </div>
          </header>

          {/* =====================================
              QR WARNING
          ===================================== */}

          {!state.qrCodeValue && (
            <div className="relative mb-5 flex items-start gap-3 rounded-[18px] border border-[#F0D9AA]/90 bg-[#FFF9EB]/85 p-4 shadow-sm backdrop-blur-xl">

              <AlertCircle
                size={20}
                className="mt-0.5 shrink-0 text-[#C28A26]"
              />

              <div className="flex-1">

                <p className="text-[13px] font-bold text-[#805A19]">
                  لم يتم التحقق من رمز QR
                </p>

                <p className="mt-1 text-[11px] leading-6 text-[#927342]">
                  يجب مسح رمز المنشأة قبل متابعة تقديم الشكوى.
                </p>

                <button
                  type="button"
                  onClick={() => navigate(routes.newComplaintScan)}
                  className="mt-2 flex items-center gap-1 text-[12px] font-bold text-[#1769C2]"
                >
                  الانتقال إلى المسح
                  <ChevronLeft size={15} />
                </button>

              </div>
            </div>
          )}

          {/* =====================================
              FORM
          ===================================== */}

          <form
            onSubmit={handleSubmit}
            noValidate
            className="relative space-y-4"
          >

            {/* Personal Information */}

            <section className={`overflow-hidden rounded-[24px] ${glassCard}`}>

              <div className="flex items-center gap-3 border-b border-white/80 bg-white/25 px-4 py-4">

                <div className="flex h-[42px] w-[42px] items-center justify-center rounded-[15px] border border-white/90 bg-gradient-to-br from-white/90 to-[#DDEBFC]/80 text-[#2878C8] shadow-[0_4px_12px_rgba(39,111,183,0.08)]">
                  <UserRound size={20} strokeWidth={1.8} />
                </div>

                <div>
                  <h2 className="text-[15px] font-bold text-[#203B59]">
                    المعلومات الشخصية
                  </h2>

                  <p className="mt-1 text-[10px] text-[#8296AC]">
                    معلومات التواصل مع صاحب الشكوى
                  </p>
                </div>

                <span className="mr-auto rounded-full border border-white bg-white/60 px-3 py-1 text-[10px] font-bold text-[#4381BC]">
                  مطلوب
                </span>

              </div>

              <div className="space-y-5 p-4">

                <FormField
                  label="الاسم واللقب"
                  placeholder="أدخل اسمك الكامل"
                  icon={<UserRound size={18} />}
                  value={state.form.fullName}
                  onChange={(v) => updateForm({ fullName: v })}
                  onBlur={() =>
                    setTouched(t => ({ ...t, fullName: true }))
                  }
                  error={showError('fullName')}
                  autoComplete="name"
                  required
                />

                <FormField
                  label="رقم الهاتف"
                  placeholder="05 XX XX XX XX"
                  icon={<Phone size={18} />}
                  value={state.form.phone}
                  onChange={(v) => updateForm({ phone: v })}
                  onBlur={() =>
                    setTouched(t => ({ ...t, phone: true }))
                  }
                  error={showError('phone')}
                  inputMode="tel"
                  autoComplete="tel"
                  required
                  dir="ltr"
                />

                <FormField
                  label="البريد الإلكتروني"
                  placeholder="example@email.com"
                  icon={<Mail size={18} />}
                  value={state.form.email}
                  onChange={(v) => updateForm({ email: v })}
                  onBlur={() =>
                    setTouched(t => ({ ...t, email: true }))
                  }
                  error={showError('email')}
                  inputMode="email"
                  autoComplete="email"
                  type="email"
                  optional
                  dir="ltr"
                />

              </div>
            </section>

            {/* Complaint Details */}

            <section className={`overflow-hidden rounded-[24px] ${glassCard}`}>

              <div className="flex items-center gap-3 border-b border-white/80 bg-white/25 px-4 py-4">

                <div className="flex h-[42px] w-[42px] items-center justify-center rounded-[15px] border border-white/90 bg-gradient-to-br from-white/90 to-[#DDEBFC]/80 text-[#2878C8] shadow-[0_4px_12px_rgba(39,111,183,0.08)]">
                  <MessageSquareText size={20} strokeWidth={1.8} />
                </div>

                <div>
                  <h2 className="text-[15px] font-bold text-[#203B59]">
                    تفاصيل الشكوى
                  </h2>

                  <p className="mt-1 text-[10px] text-[#8296AC]">
                    اشرح المشكلة التي واجهتك
                  </p>
                </div>

              </div>

              <div className="p-4">

                <div className="mb-3 flex items-center justify-between">

                  <label
                    htmlFor="complaint-details"
                    className="text-[13px] font-bold text-[#344B64]"
                  >
                    وصف المشكلة
                    <span className="mr-1 text-[#D34D4D]">*</span>
                  </label>

                  <span className="rounded-full border border-white bg-white/55 px-3 py-1 text-[10px] text-[#8296AC]">
                    مطلوب
                  </span>

                </div>

                <div
                  className={`overflow-hidden rounded-[17px] border transition-all duration-200 ${
                    showError('details')
                      ? 'border-[#E7AAAA] bg-[#FFFAFA]/80 ring-2 ring-[#FCEAEA]'
                      : 'border-white/95 bg-white/45 shadow-[inset_0_2px_8px_rgba(77,121,168,0.045)] focus-within:border-[#83B9EC] focus-within:bg-white/70 focus-within:ring-4 focus-within:ring-[#9CCBFA]/20'
                  }`}
                >

                  <textarea
                    id="complaint-details"
                    value={state.form.details}
                    onChange={(e) =>
                      updateForm({ details: e.target.value })
                    }
                    onBlur={() =>
                      setTouched(t => ({ ...t, details: true }))
                    }
                    placeholder={'اكتب تفاصيل الشكوى هنا...\n\nما المشكلة التي واجهتك؟ وأين حدثت؟'}
                    rows={6}
                    maxLength={2000}
                    className="min-h-[155px] w-full resize-none bg-transparent px-4 py-4 text-right text-[14px] leading-8 text-[#263F5B] outline-none placeholder:text-[#AAB6C4]"
                  />

                  <div className="flex items-center justify-between border-t border-white/80 bg-white/25 px-4 py-3">

                    <span className="text-[10px] text-[#8B9DB1]">
                      10 أحرف على الأقل
                    </span>

                    <span
                      className="text-[10px] tabular-nums text-[#8296AC]"
                      dir="ltr"
                    >
                      {state.form.details.length}/2000
                    </span>

                  </div>

                </div>

                {showError('details') ? (
                  <p className="mt-2 flex items-center gap-1.5 text-[11px] font-medium text-[#C44B4B]">
                    <AlertCircle size={13} />
                    {errors.details}
                  </p>
                ) : (
                  <p className="mt-3 text-[11px] leading-5 text-[#8296AC]">
                    يرجى تقديم وصف واضح لمساعدتنا في معالجة طلبك.
                  </p>
                )}

              </div>
            </section>

            {/* Submission Error */}

            {state.status === 'error' && (
              <div
                role="alert"
                className="flex items-start gap-3 rounded-[18px] border border-[#F3DADA] bg-white/70 p-4 shadow-sm backdrop-blur-xl"
              >

                <AlertCircle
                  size={19}
                  className="mt-0.5 shrink-0 text-[#C64D4D]"
                />

                <div>
                  <p className="text-[13px] font-bold text-[#A83F3F]">
                    تعذر إرسال الشكوى
                  </p>

                  <p className="mt-1 text-[11px] leading-5 text-[#B56A6A]">
                    حدث خطأ أثناء معالجة طلبك. يرجى المحاولة مرة أخرى.
                  </p>
                </div>

              </div>
            )}

            {/* =====================================
                SUBMIT BUTTON
            ===================================== */}

            <div className="pt-2">

              <button
                type="submit"
                disabled={isSubmitting}
                className="group relative flex min-h-[59px] w-full items-center justify-center gap-3 overflow-hidden rounded-[18px] border border-white/35 bg-gradient-to-br from-[#398CE0] via-[#1769C2] to-[#1054A3] px-5 text-[15px] font-bold text-white shadow-[0_10px_28px_rgba(24,105,191,0.28),inset_0_1px_0_rgba(255,255,255,0.35)] transition-all duration-200 hover:brightness-105 hover:shadow-[0_13px_32px_rgba(24,105,191,0.34)] active:scale-[0.985] disabled:cursor-not-allowed disabled:opacity-65 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#1769C2]/20"
              >

                <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/70" />

                <span className="pointer-events-none absolute -right-10 top-[-55px] h-32 w-32 rounded-full bg-white/15 blur-2xl transition-transform duration-500 group-hover:translate-x-10" />

                {isSubmitting ? (
                  <>
                    <LoaderCircle size={21} className="animate-spin" />
                    جارٍ إرسال الشكوى...
                  </>
                ) : (
                  <>
                    <Send
                      size={19}
                      className="rotate-180 transition-transform duration-300 group-hover:-translate-x-1"
                    />
                    إرسال الشكوى
                  </>
                )}

              </button>

              <div className="mt-4 flex items-center justify-center gap-2">

                <ShieldCheck
                  size={15}
                  className="shrink-0 text-[#579A7D]"
                />

                <p className="text-center text-[10px] leading-5 text-[#8296AC]">
                  بياناتك محمية وتستخدم لمعالجة شكواك فقط.
                </p>

              </div>
            </div>
          </form>

          {/* Footer */}

          <div className="mt-6 flex items-center justify-center gap-2 pb-2">
            <LockKeyhole size={12} className="text-[#9AADC1]" />

            <span className="text-[10px] text-[#9AADC1]">
              سجّل — بوابتك للخدمات الحكومية
            </span>
          </div>

        </main>
      </div>
    </MobileShell>
  );
}

/* =====================================
   REUSABLE GLASS INPUT
===================================== */

function FormField({
  label,
  placeholder,
  icon,
  value,
  onChange,
  onBlur,
  error,
  inputMode,
  autoComplete,
  required,
  optional,
  dir,
  type = 'text',
}: {
  label: string;
  placeholder: string;
  icon: React.ReactNode;
  value: string;
  onChange: (value: string) => void;
  onBlur: () => void;
  error?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>['inputMode'];
  autoComplete?: string;
  required?: boolean;
  optional?: boolean;
  dir?: 'ltr' | 'rtl';
  type?: string;
}) {
  const id =
    label === 'الاسم واللقب'
      ? 'full-name'
      : label === 'رقم الهاتف'
        ? 'phone-number'
        : 'email-address';

  return (
    <div>

      <div className="mb-2 flex items-center justify-between">

        <label
          htmlFor={id}
          className="text-[13px] font-bold text-[#344B64]"
        >
          {label}

          {required && (
            <span className="mr-1 text-[#D34D4D]">*</span>
          )}
        </label>

        {optional && (
          <span className="text-[10px] text-[#9AA8B8]">
            اختياري
          </span>
        )}

      </div>

      <div
        className={`relative flex h-[54px] items-center rounded-[15px] border transition-all duration-200 ${
          error
            ? 'border-[#E7AAAA] bg-[#FFFAFA]/80 ring-2 ring-[#FCEAEA]'
            : 'border-white/95 bg-white/45 shadow-[inset_0_2px_8px_rgba(77,121,168,0.045)] focus-within:border-[#83B9EC] focus-within:bg-white/75 focus-within:ring-4 focus-within:ring-[#9CCBFA]/20'
        }`}
      >

        <span className="pointer-events-none absolute right-4 text-[#7298C1]">
          {icon}
        </span>

        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          placeholder={placeholder}
          inputMode={inputMode}
          autoComplete={autoComplete}
          required={required}
          dir={dir}
          className="h-full w-full bg-transparent px-4 pr-12 text-right text-[14px] text-[#263F5B] outline-none placeholder:text-[#AAB6C4]"
        />

      </div>

      {error && (
        <p className="mt-2 flex items-center gap-1.5 text-[11px] font-medium text-[#C44B4B]">
          <AlertCircle size={13} />
          {error}
        </p>
      )}

    </div>
  );
}
