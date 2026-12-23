export function JusticeScaleIllustration({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 84"
      xmlns="http://www.w3.org/2000/svg"
      className={`h-auto w-full ${className}`}
      role="img"
      aria-label="ميزان العدالة"
      fill="none"
      stroke="#1674CC"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Top finial */}
      <path d="M40 8 V20" />
      <circle cx="40" cy="7" r="3" fill="#DCEAFF" />
      <path d="M34 12 H46" />

      {/* Cross beam */}
      <path d="M14 21 H66" />
      <path d="M14 21 L9 29 H19 Z" fill="#DCEAFF" strokeWidth="1.6" />
      <path d="M66 21 L61 29 H71 Z" fill="#DCEAFF" strokeWidth="1.6" />

      {/* Suspended cords */}
      <path d="M11 29 L7 48" />
      <path d="M17 29 L21 48" />
      <path d="M63 29 L59 48" />
      <path d="M69 29 L73 48" />

      {/* Pans */}
      <path d="M4 48 H24 C22 55 19 58 14 58 C9 58 6 55 4 48 Z" fill="#F5F9FF" />
      <path d="M56 48 H76 C74 55 71 58 66 58 C61 58 58 55 56 48 Z" fill="#F5F9FF" />

      {/* Pillar + base */}
      <path d="M40 20 V66" />
      <path d="M28 66 H52" />
      <path d="M22 72 H58" />
      <path d="M28 66 L22 72" />
      <path d="M52 66 L58 72" />
      <path d="M18 76 H62" strokeWidth="2.4" />
    </svg>
  );
}
