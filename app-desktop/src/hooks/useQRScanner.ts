/**
 * Stub for desktop app - QR scanning is handled by the mobile app (Expo).
 * This file exists for type compatibility but is not used in the desktop app.
 */

import { useState } from 'react';

export type ScannerStatus = 'idle' | 'starting' | 'scanning' | 'success' | 'error';

export function useQRScanner() {
  const [status, setStatus] = useState<ScannerStatus>('idle');
  const [_error, _setError] = useState<string | null>(null);
  const [_scanned, _setScanned] = useState<string | null>(null);
  const [_cameras, _setCameras] = useState<any[]>([]);
  const [_activeCameraId, _setActiveCameraId] = useState<string | null>(null);

  const start = async () => {
    setStatus('scanning');
  };

  const stop = async () => {
    setStatus('idle');
  };

  const switchCamera = async () => {
    // no-op for desktop
  };

  return {
    status,
    error: _error,
    scanned: _scanned,
    cameras: _cameras,
    activeCameraId: _activeCameraId,
    start,
    stop,
    switchCamera,
  };
}
