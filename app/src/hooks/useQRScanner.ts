import { Html5Qrcode, type CameraDevice } from 'html5-qrcode';
import { useCallback, useEffect, useRef, useState } from 'react';

export type ScannerStatus = 'idle' | 'starting' | 'scanning' | 'success' | 'error';

type UseQRScannerOptions = {
  elementId: string;
  onScan: (value: string) => void;
};

export function useQRScanner({ elementId, onScan }: UseQRScannerOptions) {
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const mountedRef = useRef(true);
  const startingRef = useRef(false);
  const onScanRef = useRef(onScan);
  onScanRef.current = onScan;

  const [status, setStatus] = useState<ScannerStatus>('idle');
  const [error, setError] = useState<string | null>(null);
  const [cameras, setCameras] = useState<CameraDevice[]>([]);
  const [activeCameraId, setActiveCameraId] = useState<string | null>(null);

  const stop = useCallback(async () => {
    const scanner = scannerRef.current;
    if (!scanner) return;
    try {
      if (scanner.isScanning) {
        await scanner.stop();
      }
      await scanner.clear();
    } catch {
      // ignore stop errors; we still want to release state
    } finally {
      scannerRef.current = null;
    }
  }, []);

  const start = useCallback(async (cameraId?: string) => {
    if (startingRef.current) return;
    startingRef.current = true;
    setError(null);
    setStatus('starting');

    try {
      // stop any previous session first
      const existing = scannerRef.current;
      if (existing) {
        try {
          if (existing.isScanning) await existing.stop();
          await existing.clear();
        } catch {
          /* noop */
        }
        scannerRef.current = null;
      }

      const devices = await Html5Qrcode.getCameras().catch(() => [] as CameraDevice[]);
      if (mountedRef.current) setCameras(devices);

      if (!devices || devices.length === 0) {
        // Some browsers don't enumerate; we'll still try facingMode.
      }

      const scanner = new Html5Qrcode(elementId, { verbose: false });
      scannerRef.current = scanner;

      const config = {
        fps: 10,
        qrbox: (viewfinderWidth: number, viewfinderHeight: number) => {
          const minEdge = Math.min(viewfinderWidth, viewfinderHeight);
          const size = Math.floor(Math.min(260, minEdge * 0.72));
          return { width: size, height: size };
        },
        aspectRatio: 1.0,
        disableFlip: false,
      };

      const onSuccess = async (decodedText: string) => {
        if (!mountedRef.current) return;
        setStatus('success');
        try {
          if (scanner.isScanning) await scanner.stop();
          await scanner.clear();
        } catch {
          /* noop */
        }
        if (scannerRef.current === scanner) scannerRef.current = null;
        onScanRef.current(decodedText);
      };

      const cameraConfig = cameraId
        ? { deviceId: { exact: cameraId } }
        : { facingMode: 'environment' };

      try {
        await scanner.start(cameraConfig, config, onSuccess, () => undefined);
      } catch (err) {
        // Fallback: if environment failed and we have cameras, try first camera.
        if (!cameraId && devices.length > 0) {
          const fallbackId = devices[0].id;
          await scanner.start(fallbackId, config, onSuccess, () => undefined);
          if (mountedRef.current) setActiveCameraId(fallbackId);
        } else {
          throw err;
        }
      }

      if (!mountedRef.current) {
        await stop();
        return;
      }

      const chosenId = cameraId ?? (devices.find((d) => /back|rear|environment/i.test(d.label))?.id ?? devices[0]?.id ?? null);
      setActiveCameraId(chosenId);
      setStatus('scanning');
    } catch (err) {
      if (!mountedRef.current) return;
      const name = (err as { name?: string })?.name ?? '';
      const message = String((err as { message?: string })?.message ?? err ?? '');

      let friendly = 'تعذر تشغيل الكاميرا. تأكد من منح الإذن ثم حاول مرة أخرى.';
      if (name === 'NotAllowedError' || /permission/i.test(message)) {
        friendly = 'تم رفض إذن الكاميرا. يرجى السماح بالوصول إلى الكاميرا من إعدادات المتصفح ثم إعادة المحاولة.';
      } else if (name === 'NotFoundError' || /no camera|not found/i.test(message)) {
        friendly = 'لم يتم العثور على كاميرا على هذا الجهاز.';
      } else if (name === 'NotReadableError' || /in use|readable/i.test(message)) {
        friendly = 'الكاميرا قيد الاستخدام من تطبيق آخر. أغلق التطبيقات الأخرى ثم حاول مرة أخرى.';
      } else if (/secure|https/i.test(message)) {
        friendly = 'يلزم تشغيل الموقع عبر HTTPS أو localhost لاستخدام الكاميرا.';
      }

      setError(friendly);
      setStatus('error');
      try {
        const scanner = scannerRef.current;
        if (scanner) {
          if (scanner.isScanning) await scanner.stop();
          await scanner.clear();
        }
      } catch {
        /* noop */
      }
      scannerRef.current = null;
    } finally {
      startingRef.current = false;
    }
  }, [elementId, stop]);

  const switchCamera = useCallback(async () => {
    if (cameras.length < 2) return;
    const idx = cameras.findIndex((c) => c.id === activeCameraId);
    const next = cameras[(idx + 1) % cameras.length];
    await start(next.id);
  }, [activeCameraId, cameras, start]);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      void stop();
    };
  }, [stop]);

  return {
    status,
    error,
    cameras,
    activeCameraId,
    start,
    stop,
    switchCamera,
  };
}
