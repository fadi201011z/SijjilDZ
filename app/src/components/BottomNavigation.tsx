
import { Headset, Home, Settings } from 'lucide-react'
import { useEffect, useState, type ReactNode } from 'react'
import { NavLink } from 'react-router-dom'
import { routes } from '../constants/routes'
import { useLanguage } from '../context/LanguageContext'

export function BottomNavigation() {
  const { t } = useLanguage()
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const onToggle = (e: Event) => {
      const custom = e as CustomEvent<boolean>
      setHidden(Boolean(custom.detail))
    }
    window.addEventListener('drawer-toggle', onToggle)
    return () => window.removeEventListener('drawer-toggle', onToggle)
  }, [])

  return (
    <nav
      className={`
        fixed inset-x-0 bottom-0 z-50 mx-auto w-full
        transition-all duration-300 ease-in-out
        ${hidden ? 'translate-y-full opacity-0 pointer-events-none' : 'translate-y-0 opacity-100'}
        max-w-[520px]
        px-3
        pb-[calc(6px+env(safe-area-inset-bottom))]
        sm:static sm:px-5 sm:pb-6
      `}
      aria-label="التنقل السفلي"
    >
      <div className="relative">

        {/* Ambient glass glow */}
        <div className="pointer-events-none absolute -inset-x-3 -bottom-2 top-1 rounded-[34px] bg-[#398DE0]/10 blur-2xl" />

        {/* Main liquid glass surface */}
        <div
          className="
            relative isolate overflow-hidden
            rounded-[26px]
            border border-white/70
            bg-white/[0.66]
            px-3 pt-2 pb-1
            shadow-[0_10px_32px_rgba(21,75,130,0.10),0_2px_8px_rgba(21,75,130,0.04),inset_0_1px_1px_rgba(255,255,255,0.95)]
            backdrop-blur-[32px]
            backdrop-saturate-[190%]
            sm:rounded-[28px]
          "
        >

          {/* Glass background */}
          <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-white/90 via-[#EAF5FF]/55 to-[#D8EBFF]/55" />

          {/* Top reflection */}
          <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent" />

          {/* Soft white light */}
          <div className="pointer-events-none absolute -top-16 left-[25%] h-32 w-48 rounded-full bg-white/80 blur-[45px]" />

          {/* Blue refraction */}
          <div className="pointer-events-none absolute -right-12 -bottom-20 h-40 w-48 rounded-full bg-[#64B5F6]/20 blur-[55px]" />

          {/* Secondary reflection */}
          <div className="pointer-events-none absolute -left-16 -bottom-20 h-36 w-44 rounded-full bg-[#A7D8FF]/25 blur-[45px]" />

          {/* Inner glass edge */}
          <div className="pointer-events-none absolute inset-[1px] rounded-[25px] border border-white/35 sm:rounded-[27px]" />

          {/* Navigation items */}
          <div className="relative mx-auto flex max-w-[420px] items-end justify-around gap-2">

            <NavItem
              to={routes.settings}
              label="الإعدادات"
              icon={<Settings size={22} strokeWidth={1.75} />}
            />

            <HomeNavItem label={t('home')} />

            <NavItem
              to={routes.help}
              label="المساعدة"
              icon={<Headset size={22} strokeWidth={1.75} />}
            />

          </div>
        </div>
      </div>
    </nav>
  )
}

function NavItem({
  to,
  label,
  icon,
}: {
  to: string
  label: string
  icon: ReactNode
}) {
  return (
    <NavLink
      to={to}
      className="group relative flex min-w-0 flex-1 flex-col items-center gap-0.5 py-1"
    >
      {({ isActive }) => (
        <>
          {/* Active glass capsule */}
          <span
            className={`
              absolute top-0 h-[38px] w-[56px]
              rounded-[16px]
              transition-all duration-400 ease-out
              ${isActive ? 'scale-100 opacity-100' : 'scale-90 opacity-0'}
            `}
          >
            <span className="absolute inset-0 rounded-[16px] border border-white/80 bg-gradient-to-br from-white/95 via-white/65 to-[#D9EDFF]/70 shadow-[0_4px_14px_rgba(7,86,173,0.08),inset_0_1px_2px_white]" />

            <span className="absolute inset-x-3 top-0 h-px bg-white" />

            <span className="absolute -bottom-2 left-1/2 h-4 w-8 -translate-x-1/2 rounded-full bg-[#3C91DF]/10 blur-md" />
          </span>

          {/* Icon */}
          <span
            className={`
              relative z-10 flex h-[38px] w-[56px]
              items-center justify-center
              transition-all duration-300
              group-active:scale-90
              ${
                isActive
                  ? '-translate-y-[1px] text-[#0756AD]'
                  : 'text-[#6586A6] group-hover:text-[#0756AD]'
              }
            `}
          >
            {icon}
          </span>

          {/* Label */}
          <span
            className={`
              relative z-10 text-[11px] leading-none
              transition-all duration-300
              min-[390px]:text-[12px]
              ${
                isActive
                  ? 'font-extrabold text-[#0756AD]'
                  : 'font-semibold text-[#6685A3]'
              }
            `}
          >
            {label}
          </span>

          {/* Active indicator */}
          <span
            className={`
              mt-1 h-[3px] rounded-full
              transition-all duration-300
              ${
                isActive
                  ? 'w-5 bg-gradient-to-r from-[#60B4F5] to-[#0756AD] shadow-[0_0_8px_rgba(7,86,173,0.25)]'
                  : 'w-0 bg-transparent'
              }
            `}
          />
        </>
      )}
    </NavLink>
  )
}


function HomeNavItem({ label: _label }: { label: string }) {
  return (
    <NavLink
      to={routes.home}
      end
      className="group relative flex min-w-0 flex-1 flex-col items-center gap-0.5 py-1"
    >
      {({ isActive }) => (
        <>
          {/* Soft blue glass background */}
          <span
            className={`
              absolute top-0 h-[38px] w-[56px]
              overflow-hidden rounded-[16px]
              transition-all duration-300
              ${
                isActive
                  ? 'scale-100 opacity-100'
                  : 'scale-90 opacity-0'
              }
            `}
          >
            <span className="absolute inset-0 border border-white/80 bg-gradient-to-br from-[#D9EEFF]/95 via-white/80 to-[#BBDFFF]/75 shadow-[0_3px_12px_rgba(7,86,173,0.09),inset_0_1px_2px_white]" />

            <span className="absolute inset-x-3 top-0 h-px bg-white" />
          </span>

          {/* Home icon */}
          <span
            className={`
              relative z-10 flex h-[38px] w-[56px]
              items-center justify-center
              rounded-[16px]
              transition-all duration-300
              group-active:scale-90
              ${
                isActive
                  ? 'text-[#0756AD]'
                  : 'text-[#6586A6] group-hover:text-[#0756AD]'
              }
            `}
          >
            <Home
              size={23}
              strokeWidth={isActive ? 2.2 : 1.8}
              className="transition-all duration-300"
            />
          </span>

          {/* Label */}
          <span
            className={`
              relative z-10 text-[11px] leading-none
              transition-all duration-300
              min-[390px]:text-[12px]
              ${
                isActive
                  ? 'font-extrabold text-[#0756AD]'
                  : 'font-semibold text-[#6685A3]'
              }
            `}
          >
            الرئيسية
          </span>

          {/* Active indicator */}
          <span
            className={`
              mt-1 h-[3px] rounded-full
              transition-all duration-300
              ${
                isActive
                  ? 'w-5 bg-gradient-to-r from-[#60B4F5] to-[#0756AD]'
                  : 'w-0'
              }
            `}
          />
        </>
      )}
    </NavLink>
  )
}
