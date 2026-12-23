import { useMemo } from 'react';
import QRCode from 'qrcode';

type Props = {
  value: string;
  compact?: boolean;
  paused?: boolean;
  className?: string;
};

export function QrCodeVisual({ value, compact = false, paused = false, className = '' }: Props) {
  const qr = useMemo(() => {
    if (!value) return null;
    try {
      return QRCode.create(value, { errorCorrectionLevel: 'M' });
    } catch {
      return null;
    }
  }, [value]);

  if (!qr) return null;

  const q = 2;
  const size = qr.modules.size;
  const dark = paused ? '#94A8BE' : '#063B80';
  const rects: React.ReactNode[] = [];

  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      if (!qr.modules.get(x, y)) continue;
      rects.push(<rect key={`${x}-${y}`} x={x} y={y} width={1.02} height={1.02} fill={dark} />);
    }
  }

  return (
    <svg
      viewBox={`${-q} ${-q} ${size + q * 2} ${size + q * 2}`}
      width={compact ? 68 : 188}
      height={compact ? 68 : 188}
      preserveAspectRatio="xMidYMid meet"
      shapeRendering="crispEdges"
      className={className}
      role="img"
      aria-label={`رمز QR ${value}`}
    >
      <rect x={-q} y={-q} width={size + q * 2} height={size + q * 2} fill="#FFFFFF" />
      {rects}
    </svg>
  );
}
