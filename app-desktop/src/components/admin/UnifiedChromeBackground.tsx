import { useEffect, useId, useRef, useState } from 'react';

const SIDEBAR_W = 252;
const HEADER_H = 88;
const MOBILE_HEADER_H = 76;

type FlowLine = {
  d: string;
  cls: string;
  opacity: number;
  width: number;
};

type Geometry = {
  d: string;
  echoes: string[];
  ribbons: { d: string; fill: string; opacity: number }[];
  flowLines: FlowLine[];
  sideLines: string[];
  x: number;
  hh: number;
};

/**
 * One continuous organic glass silhouette for the admin chrome (RTL):
 * the full-width top bar and the right-side navigation column are a single
 * connected surface, with flowing ripples and soft light.
 */
function buildGeometry(width: number, height: number, desktop: boolean): Geometry {
  const s = desktop ? Math.min(SIDEBAR_W, width * 0.42) : 0;
  const hh = Math.min(desktop ? HEADER_H : MOBILE_HEADER_H, height * 0.28);
  const x = width - s;
  const vSpan = Math.max(1, height - hh);
  const midY = hh + vSpan * 0.52;
  const bow = 14;
  const wave = 15;
  const headerSpan = Math.max(120, x - 24);

  const headerWave = (fromX: number, baseY: number, amp: number, span: number) =>
    [
      `C ${(fromX - span * 0.26).toFixed(1)},${(baseY + amp).toFixed(1)} ${(fromX - span * 0.46).toFixed(1)},${(baseY - amp * 0.78).toFixed(1)} ${(fromX - span * 0.64).toFixed(1)},${(baseY + amp * 0.24).toFixed(1)}`,
      `C ${(fromX - span * 0.80).toFixed(1)},${(baseY + amp * 0.88).toFixed(1)} 36,${(baseY + amp * 0.58).toFixed(1)} 0,${baseY}`,
    ].join(' ');

  const verticalWave = (edgeX: number, topY: number, bottomY: number, bend: number) => {
    const span = Math.max(1, bottomY - topY);
    const mid = topY + span * 0.52;
    return [
      `C ${(edgeX - bend).toFixed(1)},${(bottomY - span * 0.15).toFixed(1)} ${(edgeX - bend).toFixed(1)},${(mid + span * 0.15).toFixed(1)} ${edgeX},${mid.toFixed(1)}`,
      `C ${(edgeX + bend).toFixed(1)},${(mid - span * 0.15).toFixed(1)} ${(edgeX + bend).toFixed(1)},${(topY + span * 0.12).toFixed(1)} ${edgeX},${topY}`,
    ].join(' ');
  };

  const d = desktop
    ? [
        `M ${width},0`,
        `V ${height}`,
        `H ${x}`,
        verticalWave(x, hh, height, bow),
        headerWave(x, hh, wave, headerSpan),
        'V 0',
        'Z',
      ].join(' ')
    : [
        `M ${width},0`,
        `V ${(hh + 18).toFixed(1)}`,
        `C ${(width * 0.72).toFixed(1)},${(hh + wave).toFixed(1)} ${(width * 0.44).toFixed(1)},${(hh - wave * 0.6).toFixed(1)} ${(width * 0.22).toFixed(1)},${(hh + wave * 0.35).toFixed(1)}`,
        `C ${(width * 0.10).toFixed(1)},${(hh + wave * 0.75).toFixed(1)} 24,${(hh + wave * 0.45).toFixed(1)} 0,${hh}`,
        'V 0',
        'Z',
      ].join(' ');

  const echoes = desktop
    ? [10, 22, 36, 52].map((offset) => {
        const ex = x + offset;
        const eh = hh - offset;
        const damp = Math.max(0.35, 1 - offset / 80);
        return [
          `M ${ex},${height - 6 - offset}`,
          verticalWave(ex, eh, height - 6 - offset, bow * damp),
          headerWave(ex, eh, wave * damp, headerSpan - offset * 1.15),
        ].join(' ');
      })
    : [10, 22, 36].map((offset) => {
        const eh = hh - offset;
        return `M ${width},${eh + 16} C ${(width * 0.72).toFixed(1)},${(eh + wave).toFixed(1)} ${(width * 0.44).toFixed(1)},${(eh - wave * 0.6).toFixed(1)} ${(width * 0.22).toFixed(1)},${(eh + wave * 0.35).toFixed(1)} C ${(width * 0.10).toFixed(1)},${(eh + wave * 0.75).toFixed(1)} 24,${(eh + wave * 0.45).toFixed(1)} 0,${eh}`;
      });

  const ribbonWave = (y: number, amp: number, tilt: number) =>
    [
      `M ${width},${(y - amp * 0.35 + tilt).toFixed(1)}`,
      `C ${(width * 0.74).toFixed(1)},${(y + amp + tilt * 0.5).toFixed(1)} ${(width * 0.48).toFixed(1)},${(y - amp * 0.85).toFixed(1)} ${(width * 0.24).toFixed(1)},${(y + amp * 0.45).toFixed(1)}`,
      `C ${(width * 0.11).toFixed(1)},${(y + amp * 0.95).toFixed(1)} 24,${(y + amp * 0.30).toFixed(1)} 0,${y.toFixed(1)}`,
    ].join(' ');

  const ribbons = [
    {
      d: `${ribbonWave(hh - 22, 20, 8)} L 0,${hh + 64} L ${width},${hh + 64} Z`,
      fill: 'url(#ribbon-a)',
      opacity: 0.72,
    },
    {
      d: `${ribbonWave(hh - 2, 24, -6)} L 0,${hh + 86} L ${width},${hh + 86} Z`,
      fill: 'url(#ribbon-b)',
      opacity: 0.58,
    },
    {
      d: `${ribbonWave(hh + 18, 16, 10)} L 0,${hh + 112} L ${width},${hh + 112} Z`,
      fill: 'url(#ribbon-c)',
      opacity: 0.4,
    },
  ];

  const flowLines: FlowLine[] = [
    { d: ribbonWave(hh - 14, 15, 5), cls: 'chrome-flow-line', opacity: 0.82, width: 1.05 },
    { d: ribbonWave(hh + 0, 21, -7), cls: 'chrome-flow-line-alt', opacity: 0.62, width: 0.95 },
    { d: ribbonWave(hh + 16, 15, 9), cls: 'chrome-flow-line', opacity: 0.48, width: 0.85 },
    { d: ribbonWave(hh + 32, 12, -4), cls: 'chrome-flow-line-soft', opacity: 0.34, width: 0.8 },
    { d: ribbonWave(hh + 50, 9, 6), cls: 'chrome-flow-line-alt', opacity: 0.24, width: 0.72 },
  ];

  const sideLines: string[] = desktop
    ? [
        `M ${(x + 34).toFixed(1)},${(hh + 44).toFixed(1)} C ${(x + 18).toFixed(1)},${(hh + vSpan * 0.24).toFixed(1)} ${(x + 48).toFixed(1)},${(hh + vSpan * 0.44).toFixed(1)} ${(
          x + 26
        ).toFixed(1)},${(hh + vSpan * 0.64).toFixed(1)} C ${(x + 12).toFixed(1)},${(hh + vSpan * 0.82).toFixed(1)} ${(x + 36).toFixed(1)},${(height - 44).toFixed(1)} ${(
          x + 24
        ).toFixed(1)},${(height - 10).toFixed(1)}`,
        `M ${(x + 78).toFixed(1)},${(hh + 70).toFixed(1)} C ${(x + 62).toFixed(1)},${(hh + vSpan * 0.30).toFixed(1)} ${(x + 94).toFixed(1)},${(hh + vSpan * 0.50).toFixed(1)} ${(
          x + 72
        ).toFixed(1)},${(hh + vSpan * 0.70).toFixed(1)} C ${(x + 58).toFixed(1)},${(hh + vSpan * 0.86).toFixed(1)} ${(x + 86).toFixed(1)},${(height - 34).toFixed(1)} ${(
          x + 76
        ).toFixed(1)},${(height - 10).toFixed(1)}`,
        `M ${(x + 126).toFixed(1)},${(hh + 110).toFixed(1)} C ${(x + 114).toFixed(1)},${(hh + vSpan * 0.38).toFixed(1)} ${(x + 140).toFixed(1)},${(hh + vSpan * 0.58).toFixed(1)} ${(
          x + 122
        ).toFixed(1)},${(hh + vSpan * 0.76).toFixed(1)} C ${(x + 112).toFixed(1)},${(hh + vSpan * 0.90).toFixed(1)} ${(x + 132).toFixed(1)},${(height - 28).toFixed(1)} ${(
          x + 126
        ).toFixed(1)},${(height - 10).toFixed(1)}`,
      ]
    : [];

  return { d, echoes, ribbons, flowLines, sideLines, x, hh };
}

function useDesktop() {
  const [desktop, setDesktop] = useState(() =>
    typeof window !== 'undefined' && window.innerWidth >= 768
  );

  useEffect(() => {
    const query = window.matchMedia('(min-width: 768px)');
    const update = () => setDesktop(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  return desktop;
}

export function UnifiedChromeBackground() {
  const ref = useRef<HTMLDivElement>(null);
  const rawId = useId().replace(/:/g, '');
  const desktop = useDesktop();
  const [size, setSize] = useState({ width: 1280, height: 700 });

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const update = () => {
      const rect = node.getBoundingClientRect();
      setSize({
        width: Math.max(320, Math.round(rect.width)),
        height: Math.max(420, Math.round(rect.height)),
      });
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const geo = buildGeometry(size.width, size.height, desktop);
  const id = (name: string) => `${name}-${rawId}`;

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 overflow-visible">
      <svg
        className="h-full w-full overflow-visible"
        viewBox={`0 0 ${size.width} ${size.height}`}
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <clipPath id={id('clip')}>
            <path d={geo.d} />
          </clipPath>

          <linearGradient id={id('base')} x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#041A38" />
            <stop offset="28%" stopColor="#072D60" />
            <stop offset="62%" stopColor="#0A4793" />
            <stop offset="86%" stopColor="#126BBB" />
            <stop offset="100%" stopColor="#1C87D1" />
          </linearGradient>
          <linearGradient id={id('sheen')} x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.16" />
            <stop offset="20%" stopColor="#9ADBFF" stopOpacity="0.055" />
            <stop offset="46%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={id('ribbon-a')} x1="100%" y1="0%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#7AD9FF" stopOpacity="0.20" />
            <stop offset="58%" stopColor="#3DA6FF" stopOpacity="0.11" />
            <stop offset="100%" stopColor="#7AD9FF" stopOpacity="0.02" />
          </linearGradient>
          <linearGradient id={id('ribbon-b')} x1="100%" y1="0%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#A6E7FF" stopOpacity="0.14" />
            <stop offset="55%" stopColor="#2D8FE8" stopOpacity="0.09" />
            <stop offset="100%" stopColor="#A6E7FF" stopOpacity="0.01" />
          </linearGradient>
          <linearGradient id={id('ribbon-c')} x1="100%" y1="0%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#5CE1D0" stopOpacity="0.10" />
            <stop offset="100%" stopColor="#2F98F0" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={id('rim')} x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#BDE9FF" stopOpacity="0.52" />
            <stop offset="45%" stopColor="#8ED3FF" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.36" />
          </linearGradient>
          <linearGradient id={id('flow')} x1="100%" y1="0%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#EAF9FF" stopOpacity="0.42" />
            <stop offset="45%" stopColor="#A8E4FF" stopOpacity="0.26" />
            <stop offset="100%" stopColor="#D6F3FF" stopOpacity="0.04" />
          </linearGradient>
          <linearGradient id={id('flow-side')} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#CFF0FF" stopOpacity="0.04" />
            <stop offset="35%" stopColor="#AEE8FF" stopOpacity="0.30" />
            <stop offset="70%" stopColor="#8ED6FF" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#CFF0FF" stopOpacity="0.04" />
          </linearGradient>
          <linearGradient id={id('flow-glow')} x1="100%" y1="0%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.0" />
            <stop offset="35%" stopColor="#D9F4FF" stopOpacity="0.55" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.75" />
            <stop offset="65%" stopColor="#BEEBFF" stopOpacity="0.50" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.0" />
          </linearGradient>
          <radialGradient id={id('glow-a')}>
            <stop offset="0%" stopColor="#7AD7FF" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#7AD7FF" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={id('glow-b')}>
            <stop offset="0%" stopColor="#2D9BFF" stopOpacity="0.26" />
            <stop offset="100%" stopColor="#2D9BFF" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={id('glow-c')}>
            <stop offset="0%" stopColor="#A9E9FF" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#A9E9FF" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={id('glow-mint')}>
            <stop offset="0%" stopColor="#5CE1D0" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#5CE1D0" stopOpacity="0" />
          </radialGradient>
          <filter id={id('shadow')} x="-10%" y="-10%" width="120%" height="125%">
            <feGaussianBlur stdDeviation="15" />
          </filter>
          <filter id={id('grain')}>
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
        </defs>

        <path d={geo.d} fill="#04234E" fillOpacity="0.24" transform="translate(0, 13)" filter={`url(#${id('shadow')})`} />

        <g clipPath={`url(#${id('clip')})`}>
          <rect width={size.width} height={size.height} fill={`url(#${id('base')})`} />

          <g className="chrome-drift-a">
            <circle cx={desktop ? size.width - 105 : size.width - 55} cy={52} r={230} fill={`url(#${id('glow-a')})`} />
          </g>
          <g className="chrome-drift-b">
            <circle cx={Math.max(90, geo.x - 130)} cy={geo.hh + 120} r={270} fill={`url(#${id('glow-b')})`} />
            <circle cx={geo.x * 0.3} cy={size.height * 0.82} r={240} fill={`url(#${id('glow-c')})`} />
            <circle cx={geo.x * 0.68} cy={geo.hh + 28} r={180} fill={`url(#${id('glow-mint')})`} />
          </g>

          <g className="chrome-wave-drift">
            {geo.ribbons.map((ribbon, i) => (
              <path
                key={i}
                d={ribbon.d}
                fill={ribbon.fill}
                opacity={ribbon.opacity}
                className="chrome-ribbon"
                style={{ ['--base-op' as string]: String(ribbon.opacity), animationDelay: `${i * -2.4}s` }}
              />
            ))}
          </g>

          <g className="chrome-wave-drift-b">
            {geo.flowLines.map((line, i) => (
              <g key={i}>
                {/* Base guide line */}
                <path
                  d={line.d}
                  fill="none"
                  stroke={`url(#${id('flow')})`}
                  strokeWidth={line.width}
                  vectorEffect="non-scaling-stroke"
                  opacity={line.opacity * 0.55}
                />
                {/* Moving light runner */}
                <path
                  d={line.d}
                  fill="none"
                  stroke={`url(#${id('flow-glow')})`}
                  strokeWidth={line.width + 0.55}
                  vectorEffect="non-scaling-stroke"
                  strokeLinecap="round"
                  opacity={Math.min(1, line.opacity + 0.25)}
                  className={line.cls}
                  style={{ animationDelay: `${i * -2.6}s` }}
                />
              </g>
            ))}
          </g>

          {geo.sideLines.length > 0 && (
            <g className="chrome-wave-drift">
              {geo.sideLines.map((line, i) => (
                <g key={`side-${i}`}>
                  <path
                    d={line}
                    fill="none"
                    stroke={`url(#${id('flow-side')})`}
                    strokeWidth={1 - i * 0.12}
                    vectorEffect="non-scaling-stroke"
                    opacity={0.2 - i * 0.04}
                  />
                  <path
                    d={line}
                    fill="none"
                    stroke={`url(#${id('flow-glow')})`}
                    strokeWidth={1.05 - i * 0.1}
                    vectorEffect="non-scaling-stroke"
                    strokeLinecap="round"
                    opacity={0.55 - i * 0.08}
                    className={i % 2 === 0 ? 'chrome-flow-line-soft' : 'chrome-flow-line-alt'}
                    style={{ animationDelay: `${i * -4.2}s` }}
                  />
                </g>
              ))}
            </g>
          )}

          <g className="chrome-sheen">
            <rect x={-size.width * 0.35} y={-size.height * 0.2} width={size.width * 0.55} height={size.height * 1.5} transform={`rotate(24 ${size.width / 2} ${size.height / 2})`} fill={`url(#${id('sheen')})`} opacity="0.55" />
          </g>

          <rect width={size.width} height={size.height} fill={`url(#${id('sheen')})`} opacity="0.5" />
          <rect width={size.width} height={size.height} filter={`url(#${id('grain')})`} opacity="0.045" style={{ mixBlendMode: 'overlay' }} />

          <line x1={18} y1={1} x2={size.width - 18} y2={1} stroke="rgba(255,255,255,0.48)" strokeWidth="1" vectorEffect="non-scaling-stroke" />

          {desktop && (
            <line x1={geo.x + 2} y1={geo.hh + 46} x2={geo.x + 2} y2={size.height - 32} stroke="rgba(255,255,255,0.07)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          )}
        </g>

        <g className="chrome-wave-drift-b">
          {geo.echoes.map((echo, i) => (
            <path
              key={i}
              d={echo}
              fill="none"
              stroke="rgba(190,232,255,1)"
              strokeWidth={1.05 - i * 0.1}
              vectorEffect="non-scaling-stroke"
              opacity={0.26 - i * 0.04}
              strokeLinecap="round"
              className={i % 2 === 0 ? 'chrome-ripple' : 'chrome-ripple-alt'}
              style={{ ['--base-op' as string]: String(0.26 - i * 0.04), animationDelay: `${i * -1.8}s` }}
            />
          ))}
        </g>

        <path d={geo.d} fill="none" stroke={`url(#${id('rim')})`} strokeWidth="1.35" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  );
}
