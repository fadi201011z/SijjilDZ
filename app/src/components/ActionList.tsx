
import { Info, Pencil, Search } from 'lucide-react'
import { ActionButton } from './ActionButton'
import { routes } from '../constants/routes'

const actions = [
  {
    label: 'تقديم شكوى جديدة',
    to: routes.newComplaint,
    icon: <Pencil size={22} strokeWidth={1.8} />,
  },
  {
    label: 'متابعة الشكوى',
    to: routes.trackComplaint,
    icon: <Search size={22} strokeWidth={1.8} />,
  },
  {
    label: 'معلومات عامة',
    to: routes.generalInformation,
    icon: <Info size={22} strokeWidth={1.8} />,
  },
] as const

export function ActionList() {
  return (
    <section
      className="
        relative mx-auto w-full max-w-[520px]
        px-5 pb-28 pt-3
        sm:pb-8
      "
    >
      {/* Soft background lighting */}
      <div className="pointer-events-none absolute right-8 top-10 h-32 w-32 rounded-full bg-[#5BA9EA]/[0.07] blur-[55px]" />

      <div className="relative flex flex-col gap-3.5 sm:gap-4">
        {actions.map((action) => (
          <ActionButton
            key={action.to}
            label={action.label}
            to={action.to}
            icon={action.icon}
          />
        ))}
      </div>
    </section>
  )
}
