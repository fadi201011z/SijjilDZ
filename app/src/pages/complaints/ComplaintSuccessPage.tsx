
import { useState } from 'react';
import { Check, CheckCircle2, Copy, Home, ArrowLeft, ShieldCheck, Sparkles } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { MobileShell } from '../../components/common/MobileShell';
import { FlowHeader } from '../../components/common/FlowHeader';
import { routes } from '../../constants/routes';
import { useComplaintFlow } from '../../context/ComplaintFlowContext';

export function ComplaintSuccessPage() {
  const navigate = useNavigate();
  const { state, resetFlow } = useComplaintFlow();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!state.referenceId) return;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(state.referenceId);
      } else {
        const el = document.createElement('textarea');
        el.value = state.referenceId;
        el.setAttribute('readonly', '');
        el.style.position = 'fixed';
        el.style.opacity = '0';
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleHome = () => {
    resetFlow();
    navigate(routes.home);
  };

  return (
    <MobileShell>
      <div className="relative isolate flex min-h-svh flex-1 flex-col overflow-hidden bg-[#F0F7FF] sm:min-h-0">

        <style>{`
          @keyframes successIn {
            from {
              opacity: 0;
              transform: translateY(14px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes ringPulse {
            0%, 100% {
              transform: scale(.92);
              opacity: .35;
            }
            50% {
              transform: scale(1.13);
              opacity: .9;
            }
          }

          @keyframes checkPop {
            0% { transform: scale(.4) rotate(-15deg); opacity: 0; }
            70% { transform: scale(1.12) rotate(3deg); opacity: 1; }
            100% { transform: scale(1) rotate(0); opacity: 1; }
          }

          .success-animate {
            animation: successIn .45s cubic-bezier(.16,1,.3,1) both;
          }

          .success-ring {
            animation: ringPulse 3s ease-in-out infinite;
          }

          .success-check {
            animation: checkPop .8s cubic-bezier(.16,1,.3,1) both;
            animation-delay: 200ms;
          }

          .success-delay-1 { animation-delay: 80ms; }
          .success-delay-2 { animation-delay: 140ms; }
          .success-delay-3 { animation-delay: 200ms; }
          .success-delay-4 { animation-delay: 260ms; }

          @media (prefers-reduced-motion: reduce) {
            .success-animate,
            .success-ring,
            .success-check {
              animation: none !important;
            }
          }
        `}</style>

        {/* Background */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 top-36 -z-10 overflow-hidden">
          <div className="absolute -right-24 top-10 h-64 w-64 rounded-full bg-blue-200/25 blur-3xl" />
          <div className="absolute -left-24 bottom-10 h-64 w-64 rounded-full bg-emerald-200/30 blur-3xl" />
        </div>

        <FlowHeader />

        <main className="mx-auto flex w-full max-w-[520px] flex-1 flex-col items-center justify-center px-5 pb-8 pt-5 text-center">

          {/* Success icon */}
          <div className="success-animate relative mb-7 flex items-center justify-center">
            <div className="absolute h-40 w-40 rounded-full bg-emerald-300/20 blur-3xl" />

            <div className="success-ring absolute h-36 w-36 rounded-full border border-emerald-300/50" />

            <div className="relative flex h-28 w-28 items-center justify-center rounded-[34px] border border-white/90 bg-white/60 shadow-[0_20px_60px_rgba(16,185,129,.14),inset_0_1px_0_white] backdrop-blur-2xl">
              <div className="absolute inset-1 rounded-[29px] bg-gradient-to-br from-emerald-50/90 to-emerald-100/50" />

              <CheckCircle2
                size={56}
                strokeWidth={1.7}
                className="success-check relative text-[#16A36A]"
              />

              <div className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full border border-white bg-white/90 shadow-lg backdrop-blur-xl">
                <Sparkles size={15} className="text-emerald-500" />
              </div>
            </div>
          </div>

          {/* Title */}
          <div className="success-animate success-delay-1">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-200/70 bg-white/60 px-4 py-2 shadow-sm backdrop-blur-xl">
              <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,.6)]" />
              <span className="text-[11px] font-bold text-emerald-700">
                تمت العملية بنجاح
              </span>
            </div>

            <h1 className="text-[29px] font-extrabold leading-[1.5] tracking-tight text-[#063B80]">
              تم إرسال شكواك
              <span className="block bg-gradient-to-l from-[#07865D] to-[#20B47A] bg-clip-text text-transparent">
                بنجاح!
              </span>
            </h1>

            <p className="mx-auto mt-3 max-w-[310px] text-[14px] leading-8 text-[#64809F]">
              تم استلام بيانات الشكوى بنجاح. سيتم إشعارك عند معالجة الطلب.
            </p>
          </div>

          {/* Reference */}
          {state.referenceId && (
            <div className="success-animate success-delay-2 relative mt-7 w-full max-w-[350px] overflow-hidden rounded-[25px] border border-white/90 bg-white/55 p-5 text-right shadow-[0_12px_40px_rgba(7,86,173,.08)] backdrop-blur-2xl">
              <div className="absolute -left-10 -top-12 h-32 w-32 rounded-full bg-blue-200/30 blur-3xl" />

              <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-[#0756AD]">
                    <ShieldCheck size={19} />
                  </div>

                  <div>
                    <p className="text-[12px] font-bold text-[#315A86]">
                      رقم متابعة الشكوى
                    </p>
                    <p className="mt-0.5 text-[10px] text-[#8AA0B9]">
                      احتفظ به للرجوع إلى طلبك
                    </p>
                  </div>
                </div>

                <span className="rounded-full bg-amber-50 px-2.5 py-1 text-[9px] font-bold text-amber-700">
                  تجريبي
                </span>
              </div>

              <button
                type="button"
                onClick={handleCopy}
                className="relative mt-4 flex w-full items-center justify-center gap-2.5 rounded-2xl border border-blue-100 bg-white/85 px-4 py-4 text-center transition hover:border-[#0756AD]/40 active:scale-[0.98]"
                title="اضغط لنسخ رمز المتابعة"
              >
                <p dir="ltr" className="text-[23px] font-extrabold tracking-[2px] text-[#0756AD]">
                  {state.referenceId}
                </p>
                <span className="inline-flex items-center gap-1 rounded-lg bg-[#EAF2FA] px-2 py-1 text-[11px] font-bold text-[#0756AD]">
                  {copied ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                  {copied ? 'تم النسخ' : 'نسخ'}
                </span>
              </button>
            </div>
          )}

          {/* Buttons */}
          <div className="success-animate success-delay-3 mt-8 flex w-full max-w-[350px] flex-col gap-3">

            <button
              type="button"
              onClick={handleHome}
              className="success-shimmer group relative flex h-[57px] w-full items-center justify-center gap-3 overflow-hidden rounded-2xl border border-white/30 bg-gradient-to-l from-[#064A9D] via-[#0863BD] to-[#0875CA] px-6 text-[15px] font-bold text-white shadow-[0_12px_28px_rgba(7,86,173,.23)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl active:scale-[.98]"
            >
              <Home size={19} />
              <span>العودة إلى الرئيسية</span>
              <ArrowLeft size={17} className="mr-auto opacity-70 transition-transform group-hover:-translate-x-1" />
            </button>

            <Link
              to={routes.trackComplaint}
              onClick={resetFlow}
              className="group flex h-[53px] w-full items-center justify-center gap-2 rounded-2xl border border-white/90 bg-white/60 px-6 text-[14px] font-bold text-[#0756AD] shadow-[0_5px_20px_rgba(7,86,173,.05)] backdrop-blur-2xl transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/90 active:scale-[.98]"
            >
              <ShieldCheck size={18} />
              <span>متابعة الشكوى</span>
              <ArrowLeft size={15} className="transition-transform group-hover:-translate-x-1" />
            </Link>
          </div>

          {/* Notice */}
          <div className="success-animate success-delay-4 mt-7 flex max-w-[330px] items-start gap-2.5 rounded-2xl border border-blue-100/60 bg-white/40 px-3.5 py-3 text-right backdrop-blur-xl">
            <ShieldCheck size={16} className="mt-0.5 shrink-0 text-[#7596B9]" />
            <p className="text-[10px] leading-[1.9] text-[#7890AA]">
              هذا تأكيد تجريبي للواجهة الأمامية فقط، ولم يتم إرسال الشكوى إلى جهة حكومية فعلية.
            </p>
          </div>

        </main>
      </div>
    </MobileShell>
  );
}
