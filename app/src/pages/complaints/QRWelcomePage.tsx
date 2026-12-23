
import {
  ArrowLeft,
  ScanLine,
  ShieldCheck,
  Headset,
  Building2,
  ChevronLeft,
  FlaskConical,
  Sparkles,
} from 'lucide-react';

import { useNavigate } from 'react-router-dom';
import { FlowHeader } from '../../components/common/FlowHeader';
import { MobileShell } from '../../components/common/MobileShell';
import { useComplaintFlow } from '../../context/ComplaintFlowContext';
import { routes } from '../../constants/routes';

export function QRWelcomePage() {
  const navigate = useNavigate();
  const { resetFlow, setQrCode } = useComplaintFlow();

  const handleStart = () => {
    resetFlow();
    navigate(routes.newComplaintScan);
  };

  const handleSkip = () => {
    setQrCode('TEST-SKIP-QR');
    navigate(routes.newComplaintForm);
  };

  return (
    <MobileShell>
      <div
        dir="rtl"
        className="relative flex h-[100dvh] min-h-0 w-full flex-col overflow-hidden bg-[#F7F9FC] text-[#102F53]"
      >
        {/* Local animations - no external CSS */}
        <style>{`
          @keyframes liquid-shimmer {
            0%, 15% {
              transform: translateX(150%) skewX(-22deg);
              opacity: 0;
            }
            25% {
              opacity: .65;
            }
            55% {
              opacity: .25;
            }
            75%, 100% {
              transform: translateX(-150%) skewX(-22deg);
              opacity: 0;
            }
          }

          @keyframes sheen-sweep {
            0%, 65% {
              transform: translateX(160%) skewX(-20deg);
              opacity: 0;
            }
            72% {
              opacity: .7;
            }
            90% {
              opacity: .25;
            }
            100% {
              transform: translateX(-160%) skewX(-20deg);
              opacity: 0;
            }
          }

          @keyframes ambient-pulse {
            0%, 100% {
              transform: translate(-50%, -50%) scale(.9);
              opacity: .4;
            }
            50% {
              transform: translate(-50%, -50%) scale(1.12);
              opacity: .75;
            }
          }

          @keyframes glass-breathe {
            0%, 100% {
              border-color: rgba(255,255,255,.7);
            }
            50% {
              border-color: rgba(255,255,255,1);
            }
          }

          .qr-glass {
            position: relative;
            isolation: isolate;
            overflow: hidden;
            background: linear-gradient(
              135deg,
              rgba(255,255,255,.88),
              rgba(244,249,255,.70),
              rgba(255,255,255,.82)
            );
            backdrop-filter: blur(22px) saturate(165%);
            -webkit-backdrop-filter: blur(22px) saturate(165%);
            animation: none;
          }

          .qr-glass::after {
            content: "";
            position: absolute;
            z-index: 0;
            top: -50%;
            left: -35%;
            width: 32%;
            height: 200%;
            pointer-events: none;
            background: linear-gradient(
              90deg,
              transparent,
              rgba(255,255,255,.85),
              rgba(255,255,255,.25),
              transparent
            );
            transform: translateX(150%) skewX(-22deg);
            animation: liquid-shimmer 6s ease-in-out infinite;
          }

          .qr-sheen {
            position: relative;
            isolation: isolate;
            overflow: hidden;
          }

          .qr-sheen::after {
            content: "";
            position: absolute;
            z-index: 2;
            top: -60%;
            left: -25%;
            width: 24%;
            height: 220%;
            pointer-events: none;
            background: linear-gradient(
              90deg,
              transparent,
              rgba(255,255,255,.38),
              rgba(255,255,255,.10),
              transparent
            );
            transform: translateX(160%) skewX(-20deg);
            animation: sheen-sweep 5s ease-in-out infinite;
          }

          .qr-ambient {
            animation: ambient-pulse 5s ease-in-out infinite;
          }

          @media (prefers-reduced-motion: reduce) {
            .qr-glass,
            .qr-glass::after,
            .qr-sheen::after,
            .qr-ambient {
              animation: none !important;
            }
          }
        `}</style>

        {/* Background */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -right-32 -top-36 h-[320px] w-[320px] rounded-full bg-blue-200/30 blur-[100px]" />
          <div className="absolute -bottom-20 -left-32 h-[260px] w-[260px] rounded-full bg-sky-200/25 blur-[90px]" />

          <div
            className="absolute inset-0 opacity-[0.025]"
            style={{
              backgroundImage:
                'radial-gradient(#164A78 0.7px, transparent 0.7px)',
              backgroundSize: '19px 19px',
            }}
          />
        </div>

        {/* Header */}
        <div className="relative z-20 shrink-0">
          <FlowHeader
            showBack
            onBack={() => navigate(routes.home)}
          />
        </div>

        <main className="relative z-10 mx-auto flex min-h-0 w-full max-w-[520px] flex-1 flex-col overflow-hidden px-5 pb-2 pt-2">

          {/* Brand */}
          <div className="flex shrink-0 items-center justify-between gap-3">

            <div className="flex min-w-0 items-center gap-2.5">
              <div className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-[14px] bg-gradient-to-br from-[#147ACB] to-[#064C91] text-white shadow-md shadow-blue-900/15">
                <Building2 size={21} strokeWidth={1.7} />
              </div>

              <div className="min-w-0">
                <h2 className="text-[18px] font-black tracking-tight text-[#103C6B]">
                  سجّل
                </h2>
                <p className="truncate text-[9px] font-medium text-slate-400">
                  البوابة الرقمية للخدمات
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-100 bg-white/90 px-2.5 py-1.5 shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span className="text-[9px] font-bold text-emerald-700">
                خدمة متاحة
              </span>
            </div>
          </div>

          {/* Heading */}
          <section className="mt-5 shrink-0">

            <div className="mb-2 flex items-center gap-2">
              <span className="h-[3px] w-6 rounded-full bg-[#1681DE]" />
              <span className="text-[10px] font-bold text-[#1474BC]">
                الخدمات الإلكترونية
              </span>
            </div>

            <h1 className="text-[clamp(24px,6.5vw,32px)] font-extrabold leading-[1.45] text-[#123B67]">
              تقديم شكوى{' '}
              <span className="text-[#0879D5]">
                جديدة
              </span>
            </h1>

            <p className="mt-1.5 max-w-[340px] text-[11px] leading-[1.8] text-slate-500">
              امسح رمز QR الخاص بالجهة المعنية للوصول إلى نموذج تقديم الشكوى.
            </p>
          </section>

          {/* Image and instructions */}
          <section className="relative flex min-h-0 flex-1 flex-col items-center justify-center py-2">

            <div className="relative flex h-full w-full max-w-[340px] min-h-0 flex-col items-center justify-center">

              {/* Animated ambient glow */}
              <div className="qr-ambient pointer-events-none absolute left-1/2 top-[42%] h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C7E5FF]/60 blur-[65px]" />

              {/* Realistic image */}
              <div className="relative flex min-h-0 flex-1 items-center justify-center">
                <img
                  src="/images/qr-scanner-realistic.png"
                  alt="مسح رمز QR باستخدام الهاتف"
                  className="relative z-10 block h-auto max-h-[min(32dvh,240px)] w-auto max-w-full object-contain drop-shadow-[0_15px_25px_rgba(7,86,173,0.12)]"
                  draggable={false}
                />
              </div>

              {/* Liquid Glass Instruction */}
              <div className="qr-glass relative z-10 flex w-full shrink-0 items-center gap-3 rounded-[19px] border border-white/90 px-3.5 py-3 shadow-[0_10px_30px_rgba(20,75,130,0.09)]">

                <div className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EDF6FF] text-[#1477CC] shadow-sm">
                  <Sparkles size={18} strokeWidth={1.8} />
                </div>

                <div className="relative z-10 min-w-0 flex-1">
                  <p className="text-[11px] font-extrabold text-[#183E66]">
                    خطوات بسيطة للبدء
                  </p>

                  <p className="mt-0.5 text-[9px] leading-[1.7] text-slate-500">
                    وجّه كاميرا هاتفك نحو رمز QR الخاص بالجهة المعنية.
                  </p>
                </div>

              </div>
            </div>
          </section>

          {/* Buttons */}
          <section className="relative z-20 shrink-0 space-y-1.5">

            {/* Primary button with Sheen Sweep */}
            <button
              type="button"
              onClick={handleStart}
              className="qr-sheen group flex min-h-[57px] w-full items-center justify-between gap-2 rounded-[17px] bg-gradient-to-l from-[#0759A5] via-[#0874C9] to-[#1688DD] px-3.5 text-white shadow-[0_8px_20px_rgba(8,104,189,0.20)] transition-all duration-300 hover:brightness-110 hover:shadow-[0_10px_26px_rgba(8,104,189,0.28)] active:scale-[0.985] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-200"
            >
              <div className="relative z-10 flex min-w-0 items-center gap-2.5">

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-white/15 ring-1 ring-white/20 transition-colors duration-300 group-hover:bg-white/25">
                  <ScanLine size={21} strokeWidth={2} />
                </div>

                <div className="min-w-0 text-right">
                  <span className="block text-[12px] font-extrabold leading-5 min-[390px]:text-[13px]">
                    تشغيل الكاميرا لمسح QR
                  </span>

                  <span className="block text-[9px] leading-4 text-blue-100">
                    اضغط للفتح والمتابعة
                  </span>
                </div>
              </div>

              <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15 transition-all duration-300 group-hover:-translate-x-1 group-hover:bg-white/25">
                <ChevronLeft size={18} />
              </div>
            </button>

            {/* Secondary button */}
            <button
              type="button"
              onClick={handleSkip}
              className="flex min-h-[35px] w-full items-center justify-center gap-2 rounded-xl px-3 text-[10px] font-bold text-slate-400 transition-all duration-300 hover:bg-white hover:text-[#0868BD] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
            >
              <FlaskConical size={13} className="shrink-0" />

              <span>
                تخطي المسح (وضع تجريبي)
              </span>

              <ArrowLeft size={12} className="shrink-0" />
            </button>

          </section>

          {/* Footer */}
          <footer className="mt-1 flex shrink-0 items-center justify-between gap-2 border-t border-[#E6EDF4] py-2">

            <div className="flex min-w-0 items-center gap-1.5">
              <ShieldCheck size={13} className="shrink-0 text-emerald-600" />

              <span className="truncate text-[9px] font-semibold text-slate-400">
                خدمات رقمية موثوقة
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              <Headset size={13} className="text-[#8CA2B7]" />

              <span className="text-[9px] font-semibold text-slate-400">
                الدعم والمساعدة
              </span>
            </div>

          </footer>

        </main>
      </div>
    </MobileShell>
  );
}
