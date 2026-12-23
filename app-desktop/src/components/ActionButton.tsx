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
      className="group flex w-full items-center justify-between rounded-[20px] bg-white px-4 py-4 shadow-[0_8px_22px_rgba(7,86,173,0.10)] ring-1 ring-[#DCEEFF]/70 transition-all duration-200 hover:-translate-y-[1px] hover:shadow-[0_12px_28px_rgba(7,86,173,0.14)] active:translate-y-0 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1674CC] sm:px-5"
    >
      {/* Right side (in RTL): icon circle + label */}
      <div className="flex min-w-0 items-center gap-3 sm:gap-4">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0756AD] text-white shadow-[0_6px_14px_rgba(7,86,173,0.28)] sm:h-12 sm:w-12">
          {icon}
        </span>
        <span className="truncate text-[18px] font-bold leading-none text-[#063B80] min-[390px]:text-[20px] sm:text-[22px]">
          {label}
        </span>
      </div>

      {/* Far left: arrow */}
      <span className="mr-2 flex h-8 w-8 shrink-0 items-center justify-center text-[#3973A8] transition-transform duration-200 group-hover:-translate-x-0.5 sm:mr-3">
        <ChevronLeft size={22} strokeWidth={2} />
      </span>
    </Link>
  )
}
