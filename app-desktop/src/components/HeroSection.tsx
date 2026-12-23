import { GovernmentIllustration } from './GovernmentIllustration'

export function HeroSection() {
  return (
    <section className="mx-auto w-full max-w-[520px] px-4 pb-4 pt-5 sm:px-5">
      <div className="relative overflow-hidden rounded-[28px] bg-[#F0F7FF] px-4 py-5 sm:px-6">
        {/* Soft background illustration */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-[62%] opacity-[0.55]">
          <GovernmentIllustration className="h-full w-full" />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-l from-[#F0F7FF] via-[#F0F7FF]/92 to-[#F0F7FF]/40" />

        <div className="relative flex items-center justify-between gap-2 sm:gap-3">
          {/* Right: headline (first in RTL = right side) */}
          <div className="min-w-0 flex-1 py-2 text-right">
            <h1 className="m-0 text-[26px] font-extrabold leading-[1.45] text-[#063B80] min-[390px]:text-[30px] sm:text-[36px]">
              <span className="block">من أجل إدارة</span>
              <span className="block">أكثر استجابة وشفافية</span>
            </h1>
          </div>

          {/* Left: clipboard illustration (second in RTL = left side) */}
          <div className="relative w-[40%] min-w-[110px] max-w-[190px] shrink-0 min-[390px]:w-[44%] min-[390px]:min-w-[130px]">
            <ClipboardArt />
          </div>
        </div>
      </div>
    </section>
  )
}

function ClipboardArt() {
  return (
    <svg
      viewBox="0 0 220 240"
      xmlns="http://www.w3.org/2000/svg"
      className="h-auto w-full max-w-full drop-shadow-[0_10px_18px_rgba(7,86,173,0.18)]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="clipBoardGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1674CC" />
          <stop offset="100%" stopColor="#0756AD" />
        </linearGradient>
        <linearGradient id="paperGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#EDF5FF" />
        </linearGradient>
      </defs>

      {/* Decorative swooshes */}
      <path
        d="M35 165 C20 145 18 120 35 102 C52 84 78 84 96 100"
        fill="none"
        stroke="#1674CC"
        strokeWidth="10"
        strokeLinecap="round"
        opacity="0.35"
      />
      <path
        d="M28 182 C10 155 10 122 34 98 C58 74 94 74 118 96"
        fill="none"
        stroke="#0756AD"
        strokeWidth="6"
        strokeLinecap="round"
        opacity="0.25"
      />
      <circle cx="34" cy="132" r="5" fill="#DCEEFF" />
      <circle cx="170" cy="58" r="4" fill="#DCEEFF" />
      <circle cx="182" cy="78" r="2.5" fill="#B9D7F7" />

      {/* Board shadow */}
      <rect x="58" y="38" width="118" height="160" rx="16" fill="#063B80" opacity="0.08" />

      {/* Board */}
      <rect
        x="52"
        y="32"
        width="118"
        height="160"
        rx="16"
        fill="url(#clipBoardGrad)"
      />
      <rect
        x="58"
        y="46"
        width="106"
        height="140"
        rx="10"
        fill="url(#paperGrad)"
      />

      {/* Clip */}
      <path
        d="M96 22 H126 C131 22 135 26 135 31 V44 H87 V31 C87 26 91 22 96 22 Z"
        fill="#063B80"
      />
      <rect x="98" y="30" width="26" height="10" rx="3" fill="#1674CC" />
      <rect x="104" y="16" width="14" height="12" rx="4" fill="#063B80" />

      {/* Lines */}
      <g stroke="#AFCDEE" strokeWidth="5" strokeLinecap="round">
        <line x1="76" y1="78" x2="136" y2="78" />
        <line x1="76" y1="96" x2="146" y2="96" />
        <line x1="76" y1="114" x2="140" y2="114" />
        <line x1="76" y1="132" x2="128" y2="132" />
        <line x1="76" y1="150" x2="118" y2="150" />
      </g>

      {/* Check badge */}
      <circle cx="150" cy="160" r="28" fill="#0756AD" />
      <circle cx="150" cy="160" r="24" fill="#1674CC" />
      <path
        d="M138 160 L147 169 L163 149"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Small sparkle */}
      <path d="M172 126 L176 134 L184 138 L176 142 L172 150 L168 142 L160 138 L168 134 Z" fill="#B9D7F7" opacity="0.8" />
    </svg>
  )
}
