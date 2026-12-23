
import { ChevronLeft } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

export interface ActionButtonProps {
  label: string
  icon: ReactNode
  to: string
}

export function ActionButton({ label, icon, to }: ActionButtonProps) {
  return (
    <Link
      to={to}
      className="
        group relative isolate flex w-full items-center justify-between
        overflow-hidden rounded-[24px]
        border border-white/80
        bg-white/70
        px-4 py-[17px]
        shadow-[0_5px_20px_rgba(7,86,173,0.055),inset_0_1px_0_rgba(255,255,255,0.95)]
        backdrop-blur-2xl backdrop-saturate-150
        transition-all duration-300 ease-out
        hover:-translate-y-1
        hover:bg-white/85
        hover:shadow-[0_12px_30px_rgba(7,86,173,0.12),inset_0_1px_0_white]
        active:translate-y-0 active:scale-[0.985]
        focus-visible:outline-none
        focus-visible:ring-2 focus-visible:ring-[#1674CC]
        sm:px-5 sm:py-[19px]
      "
    >
      {/* Glass background */}
      <span className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-white/90 via-[#F5FAFF]/65 to-[#E5F2FF]/60" />

      {/* Top reflection */}
      <span className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent" />

      {/* Ambient blue light */}
      <span className="pointer-events-none absolute -right-12 -top-12 h-28 w-32 rounded-full bg-[#72B8F0]/10 blur-3xl transition-opacity duration-300 group-hover:opacity-100" />

      {/* Content */}
      <div className="relative z-10 flex min-w-0 items-center gap-3.5 sm:gap-4">

        {/* Icon ambient glow */}
        <span className="relative flex h-[49px] w-[49px] shrink-0 items-center justify-center sm:h-[54px] sm:w-[54px]">

          <span className="absolute inset-0 rounded-[18px] bg-[#1674CC]/15 blur-xl transition-all duration-300 group-hover:scale-125 group-hover:bg-[#1674CC]/25" />

          {/* Icon glass container */}
          <span
            className="
              relative flex h-full w-full items-center justify-center
              overflow-hidden rounded-[17px]
              border border-white/70
              bg-gradient-to-br from-[#318DDE] via-[#1269BC] to-[#0756AD]
              text-white
              shadow-[0_5px_13px_rgba(7,86,173,0.22),inset_0_1px_2px_rgba(255,255,255,0.45),inset_0_-2px_4px_rgba(0,40,100,0.15)]
              transition-all duration-300
              group-hover:scale-[1.06]
              group-active:scale-95
            "
          >
            {/* Glass reflection */}
            <span className="pointer-events-none absolute inset-x-2 top-0 h-1/2 rounded-full bg-gradient-to-b from-white/30 to-transparent blur-[2px]" />

            <span className="relative z-10 [&>svg]:h-[23px] [&>svg]:w-[23px]">
              {icon}
            </span>
          </span>
        </span>

        {/* Label */}
        <span
          className="
            min-w-0 truncate
            text-[16px] font-bold leading-tight
            tracking-[-0.3px]
            text-[#123F72]
            transition-colors duration-300
            group-hover:text-[#0756AD]
            min-[390px]:text-[18px]
            sm:text-[20px]
          "
        >
          {label}
        </span>
      </div>

      {/* Left arrow */}
      <span
        className="
          relative z-10 mr-1
          flex h-[34px] w-[34px] shrink-0 items-center justify-center
          rounded-full
          border border-white/80
          bg-white/55
          text-[#3979B2]
          shadow-[inset_0_1px_1px_white]
          backdrop-blur-md
          transition-all duration-300
          group-hover:-translate-x-1
          group-hover:bg-[#EAF4FF]
          group-hover:text-[#0756AD]
          group-active:scale-90
          sm:mr-2
        "
      >
        <ChevronLeft size={19} strokeWidth={2.2} />
      </span>

      {/* Bottom glass highlight */}
      <span className="pointer-events-none absolute inset-x-10 bottom-0 h-px bg-gradient-to-r from-transparent via-[#A9D6FA]/50 to-transparent" />
    </Link>
  )
}
