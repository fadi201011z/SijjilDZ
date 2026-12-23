interface Props {
  className?: string
}

export function GovernmentIllustration({ className }: Props) {
  return (
    <svg
      viewBox="0 0 420 260"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      preserveAspectRatio="xMidYMax meet"
    >
      <defs>
        <linearGradient id="govFade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1674CC" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#1674CC" stopOpacity="0.05" />
        </linearGradient>
      </defs>

      {/* Ground */}
      <ellipse cx="210" cy="238" rx="185" ry="14" fill="#BFD8F2" opacity="0.45" />

      {/* Building group */}
      <g fill="url(#govFade)" stroke="#7FAEDB" strokeOpacity="0.35" strokeWidth="2">
        {/* Left wing */}
        <rect x="38" y="118" width="92" height="96" rx="2" />
        {/* Right wing */}
        <rect x="290" y="118" width="92" height="96" rx="2" />
        {/* Center base */}
        <rect x="120" y="98" width="180" height="116" rx="2" />
        {/* Pediment */}
        <path d="M120 98 L210 38 L300 98 Z" />
        {/* Dome drum */}
        <rect x="190" y="52" width="40" height="26" rx="2" />
        {/* Dome */}
        <path d="M186 52 C186 28 234 28 234 52 Z" />
      </g>

      {/* Columns */}
      <g fill="#DCEEFF" fillOpacity="0.75" stroke="#8CB7E2" strokeOpacity="0.35" strokeWidth="1.5">
        { [145, 170, 195, 220, 245, 270].map((x) => (
          <rect key={x} x={x - 7} y="122" width="14" height="76" rx="2" />
        )) }
      </g>
      {/* Column caps */}
      <g fill="#CFE3F7" fillOpacity="0.9">
        { [145, 170, 195, 220, 245, 270].map((x) => (
          <rect key={`c${x}`} x={x - 9} y="118" width="18" height="6" rx="1" />
        )) }
      </g>

      {/* Door */}
      <path
        d="M196 214 L196 164 C196 154 224 154 224 164 L224 214 Z"
        fill="#C7DDF3"
        stroke="#8CB7E2"
        strokeOpacity="0.45"
        strokeWidth="2"
      />

      {/* Windows left */}
      <g fill="#CFE3F7" fillOpacity="0.9">
        <rect x="58" y="138" width="18" height="22" rx="2" />
        <rect x="90" y="138" width="18" height="22" rx="2" />
        <rect x="58" y="172" width="18" height="22" rx="2" />
        <rect x="90" y="172" width="18" height="22" rx="2" />
        {/* Windows right */}
        <rect x="312" y="138" width="18" height="22" rx="2" />
        <rect x="344" y="138" width="18" height="22" rx="2" />
        <rect x="312" y="172" width="18" height="22" rx="2" />
        <rect x="344" y="172" width="18" height="22" rx="2" />
      </g>

      {/* Steps */}
      <g fill="#D6E7F8" stroke="#8CB7E2" strokeOpacity="0.3">
        <rect x="150" y="214" width="120" height="8" rx="1" />
        <rect x="140" y="222" width="140" height="8" rx="1" />
        <rect x="130" y="230" width="160" height="8" rx="1" />
      </g>

      {/* Algerian flag */}
      <g transform="translate(258 10)">
        <rect x="0" y="0" width="4" height="70" rx="2" fill="#7FAEDB" />
        <g transform="translate(4 4)">
          <rect x="0" y="0" width="52" height="34" rx="2" fill="#FFFFFF" stroke="#9EC2E3" strokeWidth="1" />
          <rect x="0" y="0" width="26" height="34" rx="2" fill="#2E8B57" fillOpacity="0.85" />
          {/* Crescent */}
          <path
            d="M33 17 m-9 0 a9 9 0 1 0 9 -9 a7 7 0 1 1 -9 9 z"
            fill="#D85A5A"
            opacity="0.9"
          />
          {/* Star */}
          <polygon
            points="34,11 35.8,15.6 40.7,15.8 36.8,18.8 38.2,23.5 34,20.7 29.8,23.5 31.2,18.8 27.3,15.8 32.2,15.6"
            fill="#D85A5A"
            opacity="0.9"
          />
        </g>
      </g>

      {/* Small birds / accents */}
      <path d="M70 70 C78 64 86 64 94 70" fill="none" stroke="#9EC2E3" strokeWidth="2" strokeLinecap="round" />
      <path d="M330 64 C336 60 342 60 348 64" fill="none" stroke="#9EC2E3" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}
