import {
  BarcodeFormat,
  EncodeHintType,
  QRCodeWriter,
} from 'html5-qrcode/third_party/zxing-js.umd.js';

/**
 * Real, standards-compliant QR generation using the exact ZXing encoder bundled
 * with html5-qrcode (the same library that scans it in the citizen app).
 */
export type QrMatrix = {
  size: number;
  /** Flat row-major grid: true = dark module. */
  modules: boolean[];
  quietZone: number;
};

const QUIET_ZONE = 4;

/** Keeps QR payloads short, printable and scannable across all readers. */
export function sanitizeQrPayload(raw: string): string {
  return raw.toUpperCase().replace(/[^A-Z0-9_-]/g, '').slice(0, 48);
}

export function generateQrMatrix(payload: string, minSize = 33): QrMatrix {
  const value = payload.trim();
  if (!value) {
    return { size: 0, modules: [], quietZone: QUIET_ZONE };
  }

  const hints = new Map<number, unknown>([
    [EncodeHintType.CHARACTER_SET, 'UTF-8'],
    [EncodeHintType.MARGIN, QUIET_ZONE],
  ]);
  const matrix = new QRCodeWriter().encode(
    value,
    BarcodeFormat.QR_CODE,
    minSize,
    minSize,
    hints,
  );

  const size = matrix.getWidth();
  const modules = new Array<boolean>(size * size);
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      modules[y * size + x] = matrix.get(x, y);
    }
  }

  return { size, modules, quietZone: QUIET_ZONE };
}

/** Standalone SVG markup for downloading or printing a QR ticket. */
export function buildQrSvg(
  payload: string,
  options?: { label?: string; department?: string },
): string {
  const { size, modules, quietZone } = generateQrMatrix(payload);
  const label = (options?.label ?? '').replace(/[<>&"']/g, '');
  const department = (options?.department ?? '').replace(/[<>&"']/g, '');
  const moduleSize = 6;
  const qrPx = (size + quietZone * 2) * moduleSize;
  const svgWidth = Math.max(qrPx + 56, 420);
  const svgHeight = qrPx + 108;
  const qrX = (svgWidth - qrPx) / 2;
  const qrY = 34;

  let rects = '';
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      if (!modules[y * size + x]) continue;
      rects += `<rect x="${(qrX + (x + quietZone) * moduleSize).toFixed(1)}" y="${(qrY + (y + quietZone) * moduleSize).toFixed(1)}" width="${moduleSize}" height="${moduleSize}" fill="#063B80" />`;
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${svgWidth}" height="${svgHeight}" viewBox="0 0 ${svgWidth} ${svgHeight}" dir="rtl">
  <rect width="${svgWidth}" height="${svgHeight}" rx="16" fill="#FFFFFF" />
  <rect x="1" y="1" width="${svgWidth - 2}" height="${svgHeight - 2}" rx="15" fill="none" stroke="#D5E4F8" stroke-width="2" />
  <text x="${svgWidth / 2}" y="23" text-anchor="middle" font-family="Tajawal, Arial, sans-serif" font-size="12" font-weight="700" fill="#063B80">${label}${department ? ` — ${department}` : ''}</text>
  <rect x="${qrX}" y="${qrY}" width="${qrPx}" height="${qrPx}" rx="8" fill="#FFFFFF" stroke="#DCEAFF" stroke-width="1" />
  ${rects}
  <text x="${svgWidth / 2}" y="${qrY + qrPx + 26}" text-anchor="middle" font-family="Consolas, monospace" font-size="14" font-weight="700" letter-spacing="2" fill="#0756AD">${sanitizeQrPayload(payload)}</text>
  <text x="${svgWidth / 2}" y="${qrY + qrPx + 46}" text-anchor="middle" font-family="Tajawal, Arial, sans-serif" font-size="10" font-weight="600" fill="#7A93AF">سجلك · رمز QR لتقديم الشكاوى</text>
</svg>`;
}
