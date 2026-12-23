export function TrackingIllustration({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 260" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="trkBlue" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1A78D2" />
          <stop offset="100%" stopColor="#0A56AA" />
        </linearGradient>
        <filter id="trkShadow" x="-10%" y="-10%" width="130%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#063B80" floodOpacity="0.16" />
        </filter>
      </defs>

      <circle cx="160" cy="132" r="108" fill="#DCEEFF" opacity="0.75" />
      <circle cx="160" cy="132" r="108" fill="none" stroke="#CFE2F8" strokeWidth="2" />

      <g fill="#2D8BE0" opacity="0.85">
        <path d="M252 56 l4 9 9 4 -9 4 -4 9 -4-9 -9-4 9-4z" />
        <path d="M66 96 l3 7 7 3 -7 3 -3 7 -3-7 -7-3 7-3z" fill="#5AA7EA" />
      </g>
      <circle cx="270" cy="182" r="5" fill="#9CC3EA" />
      <circle cx="58" cy="186" r="8" fill="#D2E6FA" />

      {/* Document */}
      <g filter="url(#trkShadow)">
        <path d="M102 52 h86 l26 26 v126 a10 10 0 0 1-10 10 H102 a10 10 0 0 1-10-10 V62 a10 10 0 0 1 10-10 Z" fill="#FFFFFF" stroke="#CFE0F2" strokeWidth="2" />
        <path d="M188 52 v18 a8 8 0 0 0 8 8 h18" fill="#EDF5FF" stroke="#CFE0F2" strokeWidth="2" />
        <rect x="112" y="96" width="72" height="6" rx="3" fill="#D7E8FA" />
        <rect x="112" y="112" width="58" height="6" rx="3" fill="#D7E8FA" />
        <rect x="112" y="128" width="66" height="6" rx="3" fill="#D7E8FA" />
        <rect x="112" y="152" width="26" height="26" rx="6" fill="#EAF4FF" stroke="#BFD7F2" />
        <path d="M119 165 l4 4 8-9" fill="none" stroke="#269D4D" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="144" y="156" width="40" height="5" rx="2.5" fill="#D7E8FA" />
        <rect x="144" y="168" width="28" height="5" rx="2.5" fill="#E3EEF9" />
      </g>

      {/* Magnifier */}
      <g filter="url(#trkShadow)">
        <circle cx="196" cy="168" r="38" fill="#F7FBFF" stroke="url(#trkBlue)" strokeWidth="10" />
        <circle cx="196" cy="168" r="30" fill="#EBF5FF" stroke="#B9D7F3" strokeWidth="2" />
        <path d="M221 196 l28 28" stroke="#0A56AA" strokeWidth="12" strokeLinecap="round" />
        <path d="M221 196 l28 28" stroke="#4BA0E8" strokeWidth="5" strokeLinecap="round" />
        {/* check inside magnifier */}
        <circle cx="196" cy="168" r="15" fill="#E7F7EC" stroke="#9DD3AE" />
        <path d="M189 168 l5 5 10-12" fill="none" stroke="#269D4D" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* small status pill */}
      <g filter="url(#trkShadow)">
        <rect x="54" y="190" width="90" height="34" rx="17" fill="#FFFFFF" stroke="#D7E7F8" />
        <circle cx="74" cy="207" r="7" fill="#269D4D" />
        <path d="M70.5 207 l2.5 2.5 5-6" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="88" y="202" width="42" height="4" rx="2" fill="#CFE0F2" />
        <rect x="88" y="210" width="28" height="3" rx="1.5" fill="#E3EEF9" />
      </g>
    </svg>
  );
}
