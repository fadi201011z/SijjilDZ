import { useMemo } from 'react';
import { generateQrMatrix } from '../../utils/qrCodeGenerator';

type Props = {
  value: string;
  compact?: boolean;
  paused?: boolean;
  className?: string;
};

export function QrCodeVisual({ value, compact = false, paused = false, className = '' }: Props) {
  const qr = useMemo(() => generateQrMatrix(value, compact ? 25 : 33), [value, compact]);

  if (!qr.size) return null;

  const q = qr.quietZone;
  const size = qr.size;
  const dark = paused ? '#94A8BE' : '#063B80';
  const rects: React.ReactNode[] = [];

  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      if (!qr.modules[y * size + x]) continue;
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
