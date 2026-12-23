/**
 * Hook for QR code scanning using Expo Camera.
 * Provides a simple interface to start/stop scanning and handle decoded values.
 */

import { useEffect, useRef, useState } from 'react';
import { BarCodeScanner, BarCodeScannerProps } from 'expo-barcode-scanner';

export type ScannerStatus = 'idle' | 'starting' | 'scanning' | 'success' | 'error';

export function useQRScanner() {
  const [status, setStatus] = useState<ScannerStatus>('idle');
  const [error, setError] = useState<string | null>(null);
  const [scanned, setScanned] = useState<string | null>(null);
  const handledRef = useRef(false);

  const handleScan = ({ data }: { data: string }) => {
    if (handledRef.current) return;
    handledRef.current = true;
    setScanned(data);
    setStatus('success');
  };

  const reset = () => {
    handledRef.current = false;
    setScanned(null);
    setStatus('idle');
    setError(null);
  };

  return {
    status,
    error,
    scanned,
    scannedData: scanned,
    handleScan,
    reset,
    setStatus,
    setError,
  };
}
