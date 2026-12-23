
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ClipboardList,
  ShieldCheck,
  Sparkles,
  ArrowDown,
} from 'lucide-react';

import { FlowHeader } from '../components/common/FlowHeader';
import { MobileShell } from '../components/common/MobileShell';
import { ComplaintSearchForm } from '../components/tracking/ComplaintSearchForm';
import { TrackingIllustration } from '../components/tracking/TrackingIllustration';
import { routes } from '../constants/routes';
import { apiGetComplaintById } from '../services/complaintService';

const COMPLAINT_ID_RE = /^[A-Z0-9]{5}$/;

export function TrackSearchPage() {
  const navigate = useNavigate();

  const [code, setCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [notFound, setNotFound] = useState(false);

  const handleSearch = async () => {
    const normalized = code.trim().replace(/\s+/g, '').replace(/^#/, '');
    setNotFound(false);

    if (!normalized) {
      setError('يرجى إدخال رقم الشكوى');
      return;
    }

    const upper = normalized.toUpperCase();

    if (!COMPLAINT_ID_RE.test(upper)) {
      setError('رمز الشكوى يجب أن يكون 5 أحرف أو أرقام إنجليزية (مثال: X7K2M).');
      return;
    }

    setError(null);
    setLoading(true);

    try {
      const complaint = await apiGetComplaintById(upper);

      if (complaint) {
        navigate(`${routes.trackComplaint}/${encodeURIComponent(complaint.id)}`);
      } else {
        setNotFound(true);
        setError('لم يتم العثور على شكوى بهذا الرقم.');
      }
    } catch {
      setNotFound(true);
      setError('تعذر الاتصال بالخادم، يرجى المحاولة لاحقاً.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <MobileShell>
      <div className="track-page relative flex min-h-svh flex-1 flex-col overflow-hidden bg-[#F5F9FF] sm:min-h-0">

        {/* Background atmosphere */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">

          <div className="track-orb track-orb-one absolute -right-32 top-28 h-[330px] w-[330px] rounded-full bg-[#B9D9FF]/40 blur-[85px]" />

          <div className="track-orb track-orb-two absolute -left-32 top-[42%] h-[300px] w-[300px] rounded-full bg-[#C5EAFE]/45 blur-[90px]" />

          <div className="absolute left-1/2 top-[32%] h-[360px] w-[360px] -translate-x-1/2 rounded-full bg-white/50 blur-[100px]" />

          <div className="absolute inset-0 bg-gradient-to-b from-white/40 via-transparent to-[#E8F3FF]/40" />

          <div className="absolute right-[12%] top-[24%] h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_15px_5px_rgba(90,165,255,0.25)]" />

          <div className="absolute left-[15%] top-[52%] h-2 w-2 rounded-full bg-white shadow-[0_0_18px_6px_rgba(90,165,255,0.2)]" />

        </div>

        <FlowHeader showBack onBack={() => navigate(routes.home)} />

        <main className="relative z-10 mx-auto flex w-full max-w-[520px] flex-1 flex-col px-5 pb-8 pt-3">

          {/* Page heading */}
          <section className="track-enter mt-3 text-center">

            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/55 px-4 py-2 shadow-[0_5px_20px_rgba(34,105,180,0.06)] backdrop-blur-2xl">

              <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#E8F3FF] to-white text-[#1268B8] shadow-inner">
                <ClipboardList size={15} strokeWidth={2} />
              </span>

              <span className="text-[11px] font-bold tracking-wide text-[#477AAE]">
                خدمات الشكاوى الإلكترونية
              </span>

              <span className="h-1.5 w-1.5 rounded-full bg-[#48B5A0] shadow-[0_0_8px_rgba(72,181,160,0.6)]" />

            </div>

            <h1 className="text-[29px] font-black leading-tight tracking-tight text-[#123F72] sm:text-[32px]">
              تابع شكواك
              <span className="relative mx-1 inline-block text-[#1475CD]">
                بسهولة
                <span className="absolute -bottom-1 left-0 h-[3px] w-full rounded-full bg-gradient-to-r from-transparent via-[#64B5F6] to-transparent opacity-70" />
              </span>
            </h1>

            <p className="mx-auto mt-4 max-w-[310px] text-[13px] font-medium leading-7 text-[#6483A5]">
              كل ما عليك هو إدخال رمز الشكوى لمعرفة
              <br className="hidden sm:block" />
              آخر التحديثات ومراحل المعالجة.
            </p>

          </section>

          {/* Illustration */}
          <section className="track-illustration relative mx-auto mt-3 flex w-full max-w-[290px] items-center justify-center">

            <div className="absolute left-1/2 top-1/2 h-[170px] w-[230px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#B9D9FF]/35 blur-[55px]" />

            <div className="relative z-10 w-full">
              <TrackingIllustration className="h-auto w-full drop-shadow-[0_12px_18px_rgba(38,105,175,0.08)]" />
            </div>

            <div className="absolute right-0 top-[20%] z-20 flex h-10 w-10 items-center justify-center rounded-[15px] border border-white/90 bg-white/75 text-[#3987C9] shadow-[0_8px_20px_rgba(36,104,173,0.10)] backdrop-blur-xl">
              <ShieldCheck size={19} strokeWidth={1.8} />
            </div>

            <div className="absolute bottom-[17%] left-0 z-20 flex h-9 w-9 items-center justify-center rounded-[13px] border border-white/90 bg-white/75 text-[#3987C9] shadow-[0_8px_20px_rgba(36,104,173,0.10)] backdrop-blur-xl">
              <Sparkles size={16} strokeWidth={1.8} />
            </div>

          </section>

          {/* Search glass card */}
          <section className="track-card relative mt-1 overflow-hidden rounded-[28px] border border-white/90 bg-white/65 p-[1px] shadow-[0_18px_55px_rgba(32,94,158,0.10),0_2px_8px_rgba(32,94,158,0.03)] backdrop-blur-2xl">

            <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent" />

            <div className="relative rounded-[27px] bg-gradient-to-br from-white/65 via-white/40 to-[#EFF7FF]/55 p-5 sm:p-6">

              <div className="mb-5 flex items-center justify-between">

                <div className="flex items-center gap-3">

                  <div className="flex h-10 w-10 items-center justify-center rounded-[14px] border border-white bg-[#EAF4FF]/90 text-[#1971BF] shadow-[0_4px_12px_rgba(42,110,180,0.07)]">
                    <ClipboardList size={19} strokeWidth={1.8} />
                  </div>

                  <div className="text-right">
                    <h2 className="text-[14px] font-extrabold text-[#174D81]">
                      بيانات الشكوى
                    </h2>
                    <p className="mt-1 text-[10px] font-medium text-[#91A8C0]">
                      أدخل الرمز للمتابعة
                    </p>
                  </div>

                </div>

                <span className="rounded-full border border-[#DCEBFA] bg-[#F0F7FF]/80 px-3 py-1.5 text-[10px] font-bold text-[#5488B7]">
                  بحث آمن
                </span>

              </div>

              <ComplaintSearchForm
                value={code}
                onChange={(v) => {
                  setCode(v);
                  if (error) setError(null);
                  if (notFound) setNotFound(false);
                }}
                onSubmit={handleSearch}
                loading={loading}
                error={error}
              />

              {notFound && (
                <div className="mt-4 flex justify-center">
                  <button
                    type="button"
                    onClick={() => {
                      setCode('');
                      setError(null);
                      setNotFound(false);
                    }}
                    className="group inline-flex items-center gap-2 rounded-xl px-4 py-2 text-[12px] font-bold text-[#1268B8] transition-all duration-300 hover:bg-[#EAF4FF]"
                  >
                    إعادة المحاولة
                    <ArrowDown
                      size={14}
                      className="transition-transform duration-300 group-hover:translate-y-0.5"
                    />
                  </button>
                </div>
              )}

              <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-[#E4EFFA]/80 bg-[#F5FAFF]/65 px-3.5 py-3">

                <ShieldCheck
                  className="mt-0.5 shrink-0 text-[#6D9CC5]"
                  size={16}
                  strokeWidth={1.8}
                />

                <p className="text-right text-[11px] font-medium leading-6 text-[#7895B3]">
                  رقم الشكوى الخاص بك هو وسيلتك للوصول إلى تفاصيل الطلب ومتابعة مراحل معالجته.
                </p>

              </div>

            </div>
          </section>

          {/* Security footer */}
          <div className="mt-5 flex items-center justify-center gap-2 text-[10px] font-semibold text-[#91A9C2]">
            <ShieldCheck size={13} />
            <span>بياناتك محمية · خدمة إلكترونية آمنة</span>
          </div>

        </main>

        <div className="relative z-10">
        </div>

        {/* Animations */}
        <style>{`
          .track-page {
            isolation: isolate;
          }

          .track-enter {
            animation: trackFadeUp .7s cubic-bezier(.2,.8,.2,1) both;
          }

          .track-illustration {
            animation: trackFadeUp .8s .08s cubic-bezier(.2,.8,.2,1) both;
          }

          .track-card {
            animation: trackFadeUp .85s .15s cubic-bezier(.2,.8,.2,1) both;
            transition:
              box-shadow .35s ease,
              border-color .35s ease;
          }

          .track-card:focus-within {
            border-color: rgba(153,198,240,.85);
            box-shadow:
              0 20px 60px rgba(32,94,158,.13),
              0 0 0 3px rgba(130,190,245,.08);
          }

          .track-orb {
            will-change: transform;
            animation: trackFloat 12s ease-in-out infinite alternate;
          }

          .track-orb-two {
            animation-delay: -6s;
            animation-duration: 15s;
          }

          @keyframes trackFadeUp {
            from {
              opacity: 0;
              transform: translateY(14px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes trackFloat {
            from {
              transform: translate3d(0, -8px, 0);
            }
            to {
              transform: translate3d(12px, 16px, 0);
            }
          }

          @media (prefers-reduced-motion: reduce) {
            .track-enter,
            .track-illustration,
            .track-card,
            .track-orb {
              animation: none !important;
              transition: none !important;
            }
          }
        `}</style>

      </div>
    </MobileShell>
  );
}
