export function TrackingBottomDecor({ className = '' }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-x-0 bottom-0 leading-none ${className}`} aria-hidden="true">
      <svg viewBox="0 0 1440 260" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="block h-[170px] w-full">
        <path d="M0,210 C120,180 210,170 310,182 C430,198 520,228 650,214 C790,198 860,140 980,146 C1120,154 1230,210 1440,190 L1440,260 L0,260 Z" fill="#AFCDEE" fillOpacity="0.30" />
        <path d="M0,232 C140,214 260,210 390,218 C540,228 650,246 790,236 C940,224 1040,190 1160,194 C1280,198 1370,214 1440,210 L1440,260 L0,260 Z" fill="#8CB7E2" fillOpacity="0.22" />

        {/* Government building */}
        <g transform="translate(610 118)" fill="#8CB7E2" fillOpacity="0.30" stroke="#7FAEDB" strokeOpacity="0.40">
          <rect x="70" y="40" width="110" height="70" rx="2" />
          <path d="M70 40 L125 10 L180 40 Z" />
          <rect x="114" y="70" width="22" height="40" rx="2" fill="#DCEEFF" fillOpacity="0.75" />
          <rect x="82" y="56" width="10" height="14" fill="#DCEEFF" fillOpacity="0.75" />
          <rect x="98" y="56" width="10" height="14" fill="#DCEEFF" fillOpacity="0.75" />
          <rect x="142" y="56" width="10" height="14" fill="#DCEEFF" fillOpacity="0.75" />
          <rect x="158" y="56" width="10" height="14" fill="#DCEEFF" fillOpacity="0.75" />
          <path d="M120 10 L120 -10" strokeWidth="2" />
          <path d="M124 0 h56" strokeWidth="2" />
          <path d="M128 0 v36" strokeWidth="2" />
          <path d="M176 0 v36" strokeWidth="2" />
          <rect x="120" y="-10" width="16" height="10" fill="#FFFFFF" fillOpacity="0.85" />
          <rect x="120" y="-10" width="8" height="10" fill="#2E8B57" fillOpacity="0.55" />
          <path d="M136 -8.5 a2.5 2.5 0 1 0 0 5 a2 2 0 1 1 0 -5" fill="#C0392B" fillOpacity="0.75" stroke="none" />
        </g>

        {/* Plants */}
        <g fill="#7FAEDB" fillOpacity="0.5">
          <path d="M55,260 C55,220 72,208 88,188 C92,220 110,225 112,260 Z" />
          <path d="M95,260 C95,228 110,218 124,202 C126,228 142,236 144,260 Z" />
          <path d="M20,260 C20,232 32,224 42,212 C45,230 56,238 58,260 Z" />
          <path d="M1315,260 C1315,225 1330,212 1346,196 C1350,224 1366,232 1370,260 Z" />
          <path d="M1360,260 C1360,232 1374,222 1388,208 C1392,232 1406,238 1412,260 Z" />
          <path d="M1405,260 C1405,238 1416,230 1426,220 C1428,236 1438,244 1440,260 Z" />
        </g>
      </svg>
    </div>
  );
}
