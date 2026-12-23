import { AlertCircle, Camera, CheckCircle2, RefreshCw, SwitchCamera } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FlowHeader } from '../../components/common/FlowHeader';
import { MobileShell } from '../../components/common/MobileShell';
import { routes } from '../../constants/routes';
import { useComplaintFlow } from '../../context/ComplaintFlowContext';
import { useQRScanner } from '../../hooks/useQRScanner';
import { fetchQrCodeByCode } from '../../services/qrAccessService';
import { validateQrValue } from '../../services/qrService';

const SCANNER_ID = 'qr-reader-region';

export function QRScanPage() {
  const navigate = useNavigate();
  const { setQrCode } = useComplaintFlow();
  const [scanMessage, setScanMessage] = useState<string | null>(null);
  const [localError, setLocalError] = useState<string | null>(null);
  const [manualCode, setManualCode] = useState('');
  const handledRef = useRef(false);
  const navTimerRef = useRef<number | null>(null);

  const { status, error, cameras, start, stop, switchCamera } = useQRScanner({
    elementId: SCANNER_ID,
    onScan: async (value) => {
      if (handledRef.current) return;
      const result = validateQrValue(value);
      if (!result.ok) {
        setLocalError(result.message);
        setScanMessage(null);
        void stop().then(() => {
          handledRef.current = false;
        });
        return;
      }
      handledRef.current = true;
      setLocalError(null);
      let matched: { code: string; label: string } | undefined;
      try {
        matched = await fetchQrCodeByCode(result.value);
      } catch {
        matched = undefined;
      }
      setScanMessage(
        matched
          ? `تم مسح رمز QR: ${matched.label} (${matched.code})`
          : 'تم مسح الرمز بنجاح',
      );
      setQrCode(result.value);
      navTimerRef.current = window.setTimeout(() => {
        navigate(routes.newComplaintForm, { replace: true });
      }, 900);
    },
  });

  useEffect(() => {
    void start();
    return () => {
      if (navTimerRef.current) window.clearTimeout(navTimerRef.current);
      void stop();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleRetry = async () => {
    setLocalError(null);
    setScanMessage(null);
    handledRef.current = false;
    await start();
  };

  const handleBack = async () => {
    await stop();
    navigate(routes.newComplaint);
  };

  const handleSkip = async () => {
    await stop();
    setQrCode('TEST-SKIP-QR');
    navigate(routes.newComplaintForm, { replace: true });
  };

  const handleManualSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = manualCode.trim();
    if (!trimmed) {
      setLocalError('يرجى إدخال رمز المكتب أولاً');
      return;
    }
    await stop();
    setQrCode(trimmed);
    navigate(routes.newComplaintForm, { replace: true });
  };

  const shownError = localError || error;

  return (
    <MobileShell>
      <div className="flex min-h-svh flex-1 flex-col bg-[#F0F7FF] sm:min-h-0">
        <FlowHeader showBack onBack={handleBack} />

        <main className="mx-auto flex w-full max-w-[520px] flex-1 flex-col px-5 pb-8 pt-4">
          <div className="text-center">
            <p className="text-[13px] font-semibold text-[#3973A8]">مسح رمز QR</p>
            <h1 className="mt-2 text-[28px] font-extrabold leading-tight text-[#063B80]">
              وجّه الكاميرا نحو الرمز
            </h1>
            <p className="mx-auto mt-3 max-w-[320px] text-[14px] leading-7 text-[#3973A8]">
              وجّه الكاميرا نحو رمز QR لمسحه
            </p>
          </div>

          <div className="relative mx-auto mt-5 w-full max-w-[360px]">
            <div className="relative overflow-hidden rounded-[28px] bg-[#0B1F3A] shadow-[0_16px_36px_rgba(6,59,128,0.22)] ring-1 ring-[#0A56AA]/20">
              <div
                id={SCANNER_ID}
                className="aspect-[3/4] w-full bg-[#0B1F3A] [&_video]:!h-full [&_video]:!w-full [&_video]:!object-cover [&_img]:hidden"
              />

              <div className="pointer-events-none absolute inset-0">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0_34%,rgba(6,24,48,0.45)_62%)]" />
                <div className="absolute left-1/2 top-1/2 h-[62%] w-[72%] -translate-x-1/2 -translate-y-1/2">
                  <span className="absolute -left-[2px] -top-[2px] h-8 w-8 rounded-tl-md border-l-[4px] border-t-[4px] border-[#4BA6F0]" />
                  <span className="absolute -right-[2px] -top-[2px] h-8 w-8 rounded-tr-md border-r-[4px] border-t-[4px] border-[#4BA6F0]" />
                  <span className="absolute -bottom-[2px] -left-[2px] h-8 w-8 rounded-bl-md border-b-[4px] border-l-[4px] border-[#4BA6F0]" />
                  <span className="absolute -bottom-[2px] -right-[2px] h-8 w-8 rounded-br-md border-b-[4px] border-r-[4px] border-[#4BA6F0]" />

                  {status === 'scanning' && (
                    <div className="absolute inset-x-3 top-0 h-full overflow-hidden">
                      <div className="scan-line absolute left-0 top-0 h-10 w-full">
                        <div className="h-[3px] w-full rounded-full bg-[#4BA6F0] shadow-[0_0_14px_rgba(75,166,240,0.95)]" />
                        <div className="h-10 w-full bg-gradient-to-b from-[#4BA6F0]/25 to-transparent" />
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {status === 'starting' && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#0B1F3A]/55 px-6 text-center text-white">
                  <div className="h-10 w-10 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  <p className="text-[15px] font-semibold">جارٍ تشغيل الكاميرا...</p>
                </div>
              )}

              {status === 'success' && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#063B80]/45 px-6 text-center text-white">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/30">
                    <CheckCircle2 size={36} className="text-[#86EFAC]" />
                  </div>
                  <p className="text-[20px] font-extrabold">تم مسح الرمز بنجاح</p>
                  <p className="text-[13px] text-white/85">جارٍ الانتقال إلى نموذج الشكوى...</p>
                </div>
              )}

              {(status === 'idle' || status === 'error') && !shownError && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#0B1F3A]/40 px-6 text-center text-white">
                  <Camera size={34} className="text-white/90" />
                  <p className="text-[14px]">اضغط على زر البدء لتشغيل الكاميرا</p>
                </div>
              )}
            </div>

            <div className="mt-4 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleRetry}
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-[14px] font-bold text-[#0756AD] shadow-[0_6px_16px_rgba(7,86,173,0.10)] ring-1 ring-[#DCEEFF] transition hover:bg-[#F0F7FF] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1674CC]"
              >
                <RefreshCw size={18} />
                <span>{status === 'scanning' ? 'إعادة المحاولة' : 'بدء المسح'}</span>
              </button>

              {cameras.length > 1 && (
                <button
                  type="button"
                  onClick={() => void switchCamera()}
                  className="inline-flex items-center gap-2 rounded-full bg-[#DCEEFF] px-5 py-3 text-[14px] font-bold text-[#0756AD] transition hover:bg-[#CFE3FA] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1674CC]"
                >
                  <SwitchCamera size={18} />
                  <span>تبديل الكاميرا</span>
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={handleSkip}
              className="mx-auto mt-4 block rounded-full px-5 py-2 text-[14px] font-semibold text-[#3973A8] underline decoration-[#A9C5E2] underline-offset-4 transition hover:text-[#0756AD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1674CC]"
            >
              تخطي المسح والمتابعة (للتجربة)
            </button>
          </div>

          <div className="mt-5 space-y-3">
            {scanMessage && status === 'success' && (
              <div className="flex items-start gap-3 rounded-2xl border border-[#BFE7D0] bg-[#ECF9F1] px-4 py-3 text-[#166534]">
                <CheckCircle2 size={20} className="mt-0.5 shrink-0" />
                <p className="text-[14px] font-semibold leading-6">{scanMessage}</p>
              </div>
            )}

            {shownError && (
              <div className="rounded-2xl border border-[#F7D7D7] bg-[#FFF5F5] px-4 py-4 text-[#A12B2B]">
                <div className="flex items-start gap-3">
                  <AlertCircle size={20} className="mt-0.5 shrink-0" />
                  <div>
                    <p className="text-[14px] font-bold">تعذر إكمال المسح</p>
                    <p className="mt-1 text-[13px] leading-6">{shownError}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleRetry}
                  className="mt-3 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-[13px] font-bold text-[#A12B2B] ring-1 ring-[#F2CACA] hover:bg-[#FFF9F9]"
                >
                  <RefreshCw size={15} />
                  إعادة المحاولة
                </button>
              </div>
            )}

            <form
              onSubmit={handleManualSubmit}
              className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-[#DCEEFF]"
            >
              <label className="mb-2 block text-right text-[13px] font-bold text-[#063B80]">
                أو أدخل رمز المكتب يدوياً
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={manualCode}
                  onChange={(e) => setManualCode(e.target.value)}
                  placeholder="مثال: SJL-2026-0001"
                  dir="ltr"
                  className="flex-1 rounded-xl border border-[#DCEEFF] bg-[#F8FBFF] px-3 py-2.5 text-left text-[14px] text-[#063B80] outline-none focus:border-[#0756AD]"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-[#0756AD] px-4 py-2.5 text-[13px] font-bold text-white hover:bg-[#063B80]"
                >
                  متابعة
                </button>
              </div>
            </form>

            <div className="rounded-2xl bg-white/80 px-4 py-3 text-[12px] leading-6 text-[#5F7FA6] ring-1 ring-[#DCEEFF]">
              يتم استخدام الكاميرا فقط لمسح رمز QR. يعمل المسح على اتصال آمن (HTTPS) أو على localhost.
            </div>
          </div>
        </main>
      </div>
    </MobileShell>
  );
}
