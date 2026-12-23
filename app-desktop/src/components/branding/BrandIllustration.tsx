export function BrandIllustration({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 520 400"
      xmlns="http://www.w3.org/2000/svg"
      className={`h-auto w-full max-w-[520px] ${className}`}
      role="img"
      aria-label="رسم توضيحي لإدارة الشكاوى ومتابعة معالجتها"
    >
      <defs>
        <linearGradient id="admin-card-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#EAF3FF" />
        </linearGradient>
        <linearGradient id="admin-badge-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1674CC" />
          <stop offset="100%" stopColor="#0756AD" />
        </linearGradient>
        <linearGradient id="admin-line-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1674CC" />
          <stop offset="100%" stopColor="#8CB7E2" />
        </linearGradient>
      </defs>

      {/* Soft decorative glow + rings */}
      <circle cx="270" cy="200" r="168" fill="#FFFFFF" opacity="0.05" />
      <circle cx="270" cy="200" r="132" fill="none" stroke="#FFFFFF" strokeOpacity="0.10" strokeWidth="1.5" />
      <circle cx="270" cy="200" r="178" fill="none" stroke="#FFFFFF" strokeOpacity="0.06" strokeWidth="1.5" />
      <path d="M40 330 C120 300 150 250 240 250 C330 250 370 310 470 280" fill="none" stroke="#FFFFFF" strokeOpacity="0.10" strokeWidth="2" />
      <path d="M60 350 C140 326 170 280 250 280 C340 280 380 336 470 310" fill="none" stroke="#FFFFFF" strokeOpacity="0.07" strokeWidth="2" />

      {/* Back documents */}
      <g transform="rotate(-8 190 205)">
        <rect x="86" y="76" width="212" height="252" rx="20" fill="#063B80" opacity="0.28" />
        <rect x="80" y="70" width="212" height="252" rx="20" fill="#DCEAFF" />
        <rect x="92" y="82" width="188" height="32" rx="10" fill="#FFFFFF" opacity="0.7" />
        <g fill="#FFFFFF" opacity="0.62">
          <rect x="104" y="138" width="120" height="9" rx="4.5" />
          <rect x="104" y="164" width="150" height="9" rx="4.5" />
          <rect x="104" y="190" width="96" height="9" rx="4.5" />
        </g>
      </g>

      {/* Main document card */}
      <g transform="rotate(4 300 205)">
        <rect x="196" y="62" width="226" height="276" rx="22" fill="#063B80" opacity="0.32" />
        <rect x="190" y="56" width="226" height="276" rx="22" fill="url(#admin-card-grad)" />
        <rect x="190" y="56" width="226" height="58" rx="22" fill="#1674CC" />
        <rect x="190" y="92" width="226" height="22" fill="#1674CC" />
        <circle cx="218" cy="85" r="9" fill="#FFFFFF" opacity="0.9" />
        <circle cx="244" cy="85" r="9" fill="#FFFFFF" opacity="0.55" />
        <circle cx="270" cy="85" r="9" fill="#FFFFFF" opacity="0.3" />
        <rect x="292" y="79" width="96" height="12" rx="6" fill="#FFFFFF" opacity="0.7" />

        {/* Complaint list rows */}
        {[0, 1, 2].map((i) => {
          const y = 142 + i * 58;
          return (
            <g key={i}>
              <rect x="208" y={y} width="190" height="46" rx="12" fill="#FFFFFF" stroke="#DCEAFF" strokeWidth="1.5" />
              <circle cx="230" cy={y + 23} r="11" fill="#EAF3FF" />
              <path d={`M224 ${y + 23} l4 4 l8 -9`} fill="none" stroke="#1674CC" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              <rect x="250" y={y + 12} width={i === 1 ? 92 : 112} height="8" rx="4" fill="#BFD7F5" />
              <rect x="250" y={y + 27} width={i === 2 ? 64 : 82} height="6" rx="3" fill="#DCEAFF" />
            </g>
          );
        })}
      </g>

      {/* Floating success badge */}
      <g>
        <circle cx="404" cy="292" r="52" fill="#063B80" opacity="0.22" />
        <circle cx="398" cy="286" r="50" fill="url(#admin-badge-grad)" />
        <circle cx="398" cy="286" r="39" fill="none" stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="1.5" />
        <path d="M379 287 l13 13 l25 -29" fill="none" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Floating small tag */}
      <g transform="rotate(-6 120 300)">
        <rect x="66" y="278" width="112" height="44" rx="14" fill="#FFFFFF" />
        <rect x="78" y="290" width="14" height="14" rx="4" fill="#1674CC" />
        <path d="M82 297 l3 3 l6 -7" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="102" y="293" width="58" height="7" rx="3.5" fill="#BFD7F5" />
        <rect x="102" y="305" width="40" height="5" rx="2.5" fill="#DCEAFF" />
      </g>

      {/* Sparkles */}
      <g fill="#DCEAFF">
        <path d="M104 60 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4 Z" opacity="0.9" />
        <path d="M462 118 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3 l8 -3 Z" opacity="0.75" />
        <circle cx="470" cy="206" r="4" opacity="0.6" />
        <circle cx="66" cy="212" r="3" opacity="0.5" />
      </g>

      <path d="M150 372 H370" stroke="url(#admin-line-grad)" strokeWidth="3" strokeLinecap="round" opacity="0.5" />
    </svg>
  );
}
