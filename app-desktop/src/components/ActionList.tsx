import { FileText, Info, Pencil, Search } from 'lucide-react'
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
    label: 'الاطلاع على الردود',
    to: routes.responses,
    icon: <FileText size={22} strokeWidth={1.8} />,
  },
  {
    label: 'معلومات عامة',
    to: routes.generalInformation,
    icon: <Info size={22} strokeWidth={1.8} />,
  },
] as const

export function ActionList() {
  return (
    <section className="mx-auto w-full max-w-[520px] px-5 pb-28 pt-2 sm:pb-8">
      <div className="flex flex-col gap-4">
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
