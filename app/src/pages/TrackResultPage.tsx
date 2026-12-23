
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Home,
  LoaderCircle,
  AlertCircle,
  RefreshCw,
  ShieldCheck,
  Search,
  ArrowLeft,
  Sparkles,
} from 'lucide-react';

import { FlowHeader } from '../components/common/FlowHeader';
import { MobileShell } from '../components/common/MobileShell';
import { ComplaintStatusCard } from '../components/tracking/ComplaintStatusCard';
import { ComplaintTimeline } from '../components/tracking/ComplaintTimeline';
import { ComplaintSuccessCard } from '../components/tracking/ComplaintSuccessCard';

import { routes } from '../constants/routes';
import {
  apiGetComplaintById,
  toComplaintRecord,
} from '../services/complaintService';

import { buildTimelineStages } from '../utils/tracking';
import type { ComplaintRecord } from '../types/tracking';

export function TrackResultPage() {
  const { complaintId } = useParams<{ complaintId: string }>();
  const navigate = useNavigate();

  const [complaint, setComplaint] = useState<ComplaintRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    let mounted = true;

    const fetchStatus = async (isInitial: boolean) => {
      if (isInitial) {
        setLoading(true);
        setNotFound(false);
      } else {
        setRefreshing(true);
      }

      try {
        const found = await apiGetComplaintById(complaintId ?? '');

        if (!mounted) return;

        if (!found) {
          if (isInitial) {
            setNotFound(true);
            setComplaint(null);
          }
        } else {
          setNotFound(false);
          setComplaint(toComplaintRecord(found));
        }
      } catch (error) {
        console.error('Failed to fetch complaint status:', error);

        if (mounted && isInitial) {
          setNotFound(true);
          setComplaint(null);
        }
      } finally {
        if (mounted) {
          setLoading(false);
          setRefreshing(false);
        }
      }
    };

    void fetchStatus(true);

    const timer = window.setInterval(() => {
      void fetchStatus(false);
    }, 5000);

    return () => {
      mounted = false;
      window.clearInterval(timer);
    };
  }, [complaintId]);

  const stages = complaint ? buildTimelineStages(complaint) : [];

  return (
    <MobileShell>
      <div className="track-page relative flex min-h-svh flex-1 flex-col overflow-hidden bg-[#F0F7FF] sm:min-h-0">

        {/* Background atmosphere */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="track-orb track-orb-one" />
          <div className="track-orb track-orb-two" />

          <div
            className="absolute inset-0 opacity-[0.22]"
            style={{
              backgroundImage:
                'radial-gradient(#6B9BCB 0.7px, transparent 0.7px)',
              backgroundSize: '23px 23px',
            }}
          />

          <div className="absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-white/80 via-white/30 to-transparent" />
        </div>

        {/* Header */}
        <div className="relative z-20">
          <FlowHeader
            showBack
            onBack={() => navigate(routes.trackComplaint)}
          />
        </div>

        <main className="relative z-10 mx-auto flex w-full max-w-[520px] flex-1 flex-col px-5 pb-8 pt-4">

          {/* Page heading */}
          {!loading && !notFound && complaint && (
            <div className="track-enter mb-6 text-center">

              <div className="mb-4 flex items-center justify-center">
                <div className="relative flex h-[58px] w-[58px] items-center justify-center rounded-[21px] border border-white/90 bg-white/60 shadow-[0_8px_30px_rgba(36,105,168,0.10)] backdrop-blur-2xl">
                  <div className="absolute inset-1 rounded-[17px] bg-gradient-to-br from-white/80 to-[#DDEEFF]/50" />

                  <ShieldCheck
                    size={28}
                    strokeWidth={1.8}
                    className="relative z-10 text-[#1267B7]"
                  />

                  <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-white bg-[#26B985] shadow-sm" />
                </div>
              </div>

              <div className="mb-2 flex items-center justify-center gap-2">
                <Sparkles size={15} className="text-[#4C91CF]" />

                <span className="text-[12px] font-bold tracking-[1.5px] text-[#4382BB]">
                  COMPLAINT TRACKING
                </span>
              </div>

              <h1 className="text-[25px] font-extrabold tracking-tight text-[#103D70]">
                متابعة حالة الشكوى
              </h1>

              <p className="mx-auto mt-2 max-w-[310px] text-[13px] leading-7 text-[#6686A7]">
                يمكنك الاطلاع على آخر المستجدات ومراحل معالجة طلبك بكل سهولة.
              </p>
            </div>
          )}

          {/* Loading state */}
          {loading ? (
            <div className="track-enter flex flex-1 flex-col items-center justify-center py-20">

              <div className="relative mb-7 flex h-28 w-28 items-center justify-center">

                <div className="absolute inset-0 rounded-full border border-[#A9D2F5]/60" />

                <div className="absolute inset-2 rounded-full border-[3px] border-[#D9EAFB] border-t-[#1674CC] animate-spin" />

                <div className="flex h-[66px] w-[66px] items-center justify-center rounded-[23px] border border-white/90 bg-white/65 shadow-[0_8px_30px_rgba(31,111,185,0.12)] backdrop-blur-xl">
                  <Search size={29} className="text-[#1674CC]" />
                </div>

              </div>

              <h2 className="text-[17px] font-extrabold text-[#164A7C]">
                جارٍ تحميل بيانات الشكوى
              </h2>

              <p className="mt-2 text-[13px] text-[#7696B5]">
                نتحقق من آخر تحديثات طلبك...
              </p>

              <div className="mt-7 h-1.5 w-40 overflow-hidden rounded-full bg-[#DCEBFA]">
                <div className="track-loading-bar h-full rounded-full bg-gradient-to-r from-[#64B5F6] to-[#0866BE]" />
              </div>

            </div>

          ) : notFound || !complaint ? (

            /* Not found state */
            <div className="track-enter flex flex-1 flex-col items-center justify-center px-2 py-16">

              <div className="relative mb-7 flex h-28 w-28 items-center justify-center">

                <div className="absolute inset-0 rounded-full bg-[#FCE9E9]/70 blur-xl" />

                <div className="relative flex h-24 w-24 items-center justify-center rounded-[30px] border border-white/90 bg-white/65 shadow-[0_12px_35px_rgba(195,65,65,0.09)] backdrop-blur-2xl">
                  <AlertCircle
                    size={43}
                    strokeWidth={1.6}
                    className="text-[#D65A5A]"
                  />
                </div>

              </div>

              <span className="mb-3 rounded-full border border-[#F3DADA] bg-white/60 px-4 py-1.5 text-[11px] font-bold text-[#CA6565] backdrop-blur-xl">
                RESULT NOT FOUND
              </span>

              <h1 className="text-center text-[23px] font-extrabold text-[#103D70]">
                لم يتم العثور على الشكوى
              </h1>

              <p className="mt-3 max-w-[290px] text-center text-[14px] leading-8 text-[#718EAA]">
                لم نتمكن من العثور على شكوى مطابقة للبيانات المدخلة. يرجى التأكد من الرقم والمحاولة مجدداً.
              </p>

              <button
                type="button"
                onClick={() => navigate(routes.trackComplaint)}
                className="track-button mt-8 flex w-full max-w-[290px] items-center justify-center gap-3 rounded-2xl bg-gradient-to-l from-[#0756AD] to-[#1680D5] px-7 py-4 text-[15px] font-bold text-white shadow-[0_10px_25px_rgba(7,86,173,0.22)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_15px_30px_rgba(7,86,173,0.28)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1674CC] focus-visible:ring-offset-2"
              >
                <span>العودة إلى البحث</span>
                <ArrowLeft size={19} />
              </button>

            </div>

          ) : (

            /* Complaint result */
            <div className="track-content">

              {/* Complaint details */}
              <div className="track-card">
                <ComplaintStatusCard complaintId={complaint.id} />
              </div>

              {/* Timeline */}
              <div className="track-card mt-4">
                <ComplaintTimeline
                  stages={stages}
                  status={complaint.status}
                />
              </div>

              {/* Success */}
              {complaint.status === 'completed' && (
                <div className="track-card mt-4">
                  <ComplaintSuccessCard />
                </div>
              )}

              {/* Home button */}
              <div className="track-enter mt-7 pb-4">

                <button
                  type="button"
                  onClick={() => navigate(routes.home)}
                  className="group relative flex w-full items-center justify-center gap-3 overflow-hidden rounded-2xl border border-white/30 bg-gradient-to-l from-[#0756AD] via-[#0969BD] to-[#1680D5] px-7 py-4 text-[16px] font-bold text-white shadow-[0_12px_28px_rgba(7,86,173,0.22)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_35px_rgba(7,86,173,0.30)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1674CC] focus-visible:ring-offset-2"
                >

                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

                  <span className="relative">
                    العودة إلى الرئيسية
                  </span>

                  <Home
                    size={20}
                    className="relative transition-transform duration-300 group-hover:-translate-y-0.5"
                  />

                </button>

                <p className="mt-4 text-center text-[11px] text-[#8AA5BE]">
                  جميع حقوقك وبياناتك محفوظة وفق إجراءات الحماية المعتمدة.
                </p>

              </div>

            </div>
          )}

        </main>

        <div className="pointer-events-none relative z-0">
        </div>

      </div>

      <style>{`
        .track-page {
          isolation: isolate;
        }

        .track-orb {
          position: absolute;
          border-radius: 9999px;
          filter: blur(65px);
          pointer-events: none;
          opacity: .45;
        }

        .track-orb-one {
          width: 230px;
          height: 230px;
          top: 15%;
          right: -130px;
          background: #B9DCFA;
          animation: orbFloat 12s ease-in-out infinite alternate;
        }

        .track-orb-two {
          width: 190px;
          height: 190px;
          bottom: 12%;
          left: -110px;
          background: #D0E7FF;
          animation: orbFloat 15s ease-in-out infinite alternate-reverse;
        }

        .track-enter {
          animation: trackEnter .65s cubic-bezier(.2,.8,.2,1) both;
        }

        .track-content {
          animation: trackEnter .55s cubic-bezier(.2,.8,.2,1) both;
        }

        .track-card {
          animation: cardEnter .65s cubic-bezier(.2,.8,.2,1) both;
        }

        .track-card:nth-child(2) {
          animation-delay: .08s;
        }

        .track-card:nth-child(3) {
          animation-delay: .15s;
        }

        .track-loading-bar {
          width: 40%;
          animation: loadingSlide 1.4s ease-in-out infinite;
        }

        @keyframes trackEnter {
          from {
            opacity: 0;
            transform: translateY(15px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes cardEnter {
          from {
            opacity: 0;
            transform: translateY(18px) scale(.985);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes orbFloat {
          from {
            transform: translate3d(0,0,0);
          }
          to {
            transform: translate3d(20px,-25px,0);
          }
        }

        @keyframes loadingSlide {
          0% {
            transform: translateX(250%);
          }
          100% {
            transform: translateX(-250%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .track-enter,
          .track-content,
          .track-card,
          .track-orb,
          .track-loading-bar {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </MobileShell>
  );
}
