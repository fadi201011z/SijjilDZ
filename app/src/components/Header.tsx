
import {
  Bell,
  FileText,
  CircleCheck,
  Menu,
  X,
  Home,
  FilePlus2,
  Search,
  Info,
  Settings,
  CircleHelp,
  ChevronLeft,
  Send,
  ShieldCheck,
} from 'lucide-react'

import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { routes } from '../constants/routes'
import { useLanguage } from '../context/LanguageContext'

const navigation = [
  { label: 'الرئيسية', to: routes.home, icon: Home },
  { label: 'تقديم شكوى جديدة', to: routes.newComplaint, icon: FilePlus2 },
  { label: 'متابعة الشكوى', to: routes.trackComplaint, icon: Search },
  { label: 'معلومات عامة', to: routes.generalInformation, icon: Info },
  { label: 'الإعدادات', to: routes.settings, icon: Settings },
  { label: 'المساعدة والدعم', to: routes.help, icon: CircleHelp },
]

export function Header() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { t } = useLanguage()
  const isHome = pathname === routes.home
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    window.dispatchEvent(new CustomEvent('drawer-toggle', { detail: menuOpen }))
  }, [menuOpen])
  const location = useLocation()

  // إغلاق القائمة عند الانتقال إلى صفحة أخرى
  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  // منع تمرير الصفحة عند فتح القائمة
  useEffect(() => {
    if (!menuOpen) return

    const previousOverflow = document.body.style.overflow

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', handleEscape)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleEscape)
    }
  }, [menuOpen])

  return (
    <>
      {/* Main Header */}
      <header
        dir="rtl"
        className="relative isolate w-full overflow-hidden bg-[#F0F7FF] text-white"
      >
        <div className="absolute inset-x-0 top-0 h-[175px] bg-gradient-to-br from-[#0875D8] via-[#0759B5] to-[#06438D]" />

        <div className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-[#55B8FF]/10" />
        <div className="pointer-events-none absolute -left-16 top-0 h-44 w-44 rounded-full bg-[#8CCFFF]/10" />

        <div className="relative mx-auto w-full max-w-[520px] px-5 pt-[calc(24px+env(safe-area-inset-top))]">
          <div className="relative flex h-[48px] items-center justify-between">

            {/* Menu Button (Home) or Paper-Plane Back Button (Other Pages) */}
            {isHome ? (
              <button
                type="button"
                aria-label="فتح القائمة"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen(true)}
                className="
                  z-10 flex h-10 w-10 items-center justify-center
                  rounded-2xl border border-white/15
                  bg-white/10 text-white
                  transition-colors duration-150
                  hover:bg-white/20
                  active:scale-95
                "
              >
                <Menu size={23} strokeWidth={1.8} />
              </button>
            ) : (
              <button
                type="button"
                aria-label="رجوع"
                onClick={() => navigate(-1)}
                className="
                  group z-10 flex h-10 w-10 items-center justify-center
                  rounded-2xl border border-white/35
                  bg-white/15 text-white backdrop-blur-xl
                  shadow-[0_6px_18px_rgba(0,0,0,0.12)]
                  transition-all duration-200
                  hover:-translate-y-0.5 hover:bg-white/25
                  active:scale-95
                "
              >
                <Send size={18} strokeWidth={2} className="transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            )}

            {/* Brand */}
            <Link
              to={routes.home}
              aria-label="سجلك - الرئيسية"
              className="absolute left-1/2 z-10 flex -translate-x-1/2 items-center gap-2.5"
            >
              <span className="text-[34px] font-black leading-none tracking-tight">
                {t('appName')}
              </span>

              <div className="relative flex h-[49px] w-[49px] shrink-0 items-center justify-center">
                <FileText size={44} strokeWidth={1.9} />

                <span className="absolute -bottom-1 -left-1 flex h-[23px] w-[23px] items-center justify-center rounded-full bg-white text-[#0759B5]">
                  <CircleCheck size={19} strokeWidth={2.5} />
                </span>
              </div>
            </Link>

            {/* Notifications (Home only) */}
            {isHome ? (
              <Link
                to={routes.notifications}
                aria-label="الإشعارات"
                className="
                  relative z-10 flex h-10 w-10 items-center justify-center
                  rounded-2xl border border-white/15
                  bg-white/10 text-white
                  transition-colors duration-150
                  hover:bg-white/20
                  active:scale-95
                "
              >
                <Bell size={22} strokeWidth={1.8} />
                <span className="absolute right-2 top-1.5 h-2 w-2 rounded-full bg-[#7DE0FF]" />
              </Link>
            ) : (
              <div className="h-10 w-10" />
            )}
          </div>

          <div className="relative mt-2 pb-[65px] text-center">
            <p className="text-[13px] font-semibold tracking-wide text-white/90">
              {t('tagline')}
            </p>
          </div>
        </div>

        {/* Bottom Waves */}
        <div className="pointer-events-none absolute inset-x-0 -bottom-px overflow-hidden leading-none">
          <svg
            viewBox="0 0 520 85"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
            className="block h-[65px] w-full"
          >
            <path
              d="M0 20 C90 55 145 62 220 42 C310 17 390 10 520 40 L520 85 L0 85 Z"
              fill="#B9DEFF"
              fillOpacity="0.30"
            />
            <path
              d="M0 40 C90 68 160 70 235 50 C330 25 415 28 520 52 L520 85 L0 85 Z"
              fill="#F0F7FF"
              fillOpacity="0.65"
            />
            <path
              d="M0 57 C110 78 180 78 260 61 C360 40 430 43 520 62 L520 85 L0 85 Z"
              fill="#F0F7FF"
            />
          </svg>
        </div>
      </header>

      {/* Lightweight Sidebar */}
      <div
        className={`
          fixed inset-0 z-[100]
          ${menuOpen ? 'pointer-events-auto' : 'pointer-events-none'}
        `}
        role="dialog"
        aria-modal={menuOpen || undefined}
        aria-label="القائمة الرئيسية"
        aria-hidden={!menuOpen}
      >
        {/* Overlay */}
        <button
          type="button"
          aria-label="إغلاق القائمة"
          tabIndex={menuOpen ? 0 : -1}
          disabled={!menuOpen}
          onClick={() => setMenuOpen(false)}
          className={`
            absolute inset-0 h-full w-full
            bg-[#06172E]/50
            transition-opacity duration-200 ease-out
            ${menuOpen ? 'opacity-100' : 'opacity-0'}
          `}
        />

        {/* Sidebar Panel */}
        <aside
          dir="rtl"
          className={`
            absolute right-0 top-0
            flex h-full
            w-[min(88vw,350px)]
            flex-col overflow-hidden
            bg-[#F5F9FF]
            shadow-[-12px_0_35px_rgba(0,30,75,0.16)]
            will-change-transform
            transition-transform duration-200 ease-out
            ${menuOpen ? 'translate-x-0' : 'translate-x-full'}
          `}
        >
          {/* Sidebar Header */}
          <div className="
            relative shrink-0 overflow-hidden
            bg-gradient-to-bl from-[#0875D8] via-[#0759B5] to-[#063F85]
            px-5 pb-6 pt-[calc(24px+env(safe-area-inset-top))]
            text-white
          ">
            <div className="relative flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="
                  relative flex h-[50px] w-[50px]
                  items-center justify-center
                  rounded-[16px]
                  border border-white/20
                  bg-white/10
                ">
                  <FileText size={29} strokeWidth={1.8} />

                  <span className="
                    absolute -bottom-1 -left-1
                    flex h-5 w-5 items-center justify-center
                    rounded-full bg-white text-[#0759B5]
                  ">
                    <CircleCheck size={14} strokeWidth={2.5} />
                  </span>
                </div>

                <div>
                  <h2 className="text-[25px] font-black leading-tight">
                    سجلك
                  </h2>
                  <p className="mt-1 text-[11px] font-medium text-blue-100">
                    منصة الشكاوى الرقمية
                  </p>
                </div>
              </div>

              <button
                type="button"
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => setMenuOpen(false)}
                aria-label="إغلاق القائمة"
                className="
                  flex h-10 w-10 items-center justify-center
                  rounded-[14px] border border-white/20
                  bg-white/10 text-white
                  transition-colors duration-150
                  hover:bg-white/20
                  active:scale-95
                "
              >
                <X size={21} strokeWidth={1.8} />
              </button>
            </div>

            {/* Trust Information */}
            <div className="
              mt-6 flex items-center gap-3
              rounded-2xl border border-white/15
              bg-white/10 px-3 py-3
            ">
              <div className="
                flex h-9 w-9 shrink-0 items-center justify-center
                rounded-xl bg-white/15
              ">
                <ShieldCheck size={20} />
              </div>

              <div>
                <p className="text-[11px] font-bold">
                  منصة رقمية لخدمة المواطن
                </p>
                <p className="mt-1 text-[10px] text-blue-100/80">
                  تجربة رقمية سهلة وآمنة
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav
            className="
              flex-1 overflow-y-auto overscroll-contain
              px-4 pb-5 pt-5
            "
          >
            <div className="mb-4 flex items-center justify-between px-2">
              <p className="text-[11px] font-extrabold text-slate-400">
                القائمة الرئيسية
              </p>
              <span className="h-px w-14 bg-[#D8E9F8]" />
            </div>

            <div className="space-y-2">
              {navigation.map(({ label, to, icon: Icon }) => {
                const active = location.pathname === to

                return (
                  <Link
                    key={to}
                    to={to}
                    tabIndex={menuOpen ? 0 : -1}
                    onClick={() => setMenuOpen(false)}
                    aria-current={active ? 'page' : undefined}
                    className={`
                      relative flex items-center justify-between
                      rounded-[17px] px-3 py-2.5
                      transition-colors duration-150
                      active:scale-[0.98]
                      ${
                        active
                          ? 'border border-[#D2E7FC] bg-[#E7F2FF] text-[#0756AD]'
                          : 'border border-transparent text-slate-600 hover:bg-white'
                      }
                    `}
                  >
                    {/* Active Indicator */}
                    {active && (
                      <span className="
                        absolute right-0 top-2 bottom-2
                        w-[3px] rounded-l-full bg-[#0875D8]
                      " />
                    )}

                    <div className="flex min-w-0 items-center gap-3">
                      <span className={`
                        flex h-[41px] w-[41px] shrink-0
                        items-center justify-center
                        rounded-[13px]
                        ${
                          active
                            ? 'bg-[#075DB8] text-white'
                            : 'border border-[#E5EDF6] bg-white text-[#6686A5]'
                        }
                      `}>
                        <Icon
                          size={20}
                          strokeWidth={active ? 2.2 : 1.8}
                        />
                      </span>

                      <span className={`
                        truncate text-[13px]
                        ${active ? 'font-extrabold' : 'font-semibold'}
                      `}>
                        {label}
                      </span>
                    </div>

                    <ChevronLeft
                      size={17}
                      strokeWidth={2}
                      className={active ? 'text-[#0756AD]' : 'text-slate-300'}
                    />
                  </Link>
                )
              })}
            </div>
          </nav>

          {/* Footer */}
          <div className="
            shrink-0 border-t border-[#E5EDF6]
            bg-white/70 px-4 pt-4
            pb-[calc(15px+env(safe-area-inset-bottom))]
          ">
            <div className="
              flex items-center gap-3
              rounded-[17px] border border-[#E7EFF8]
              bg-white p-3
            ">
              <div className="
                flex h-10 w-10 shrink-0 items-center justify-center
                rounded-[13px] bg-[#EAF4FF] text-[#0756AD]
              ">
                <ShieldCheck size={22} strokeWidth={1.8} />
              </div>

              <div className="min-w-0">
                <p className="text-[12px] font-extrabold text-[#174B7D]">
                  منصة رقمية آمنة
                </p>
                <p className="mt-1 text-[10px] text-slate-400">
                  نسعى لخدمة المواطن بشكل أفضل
                </p>
              </div>
            </div>

            <p className="mt-3 text-center text-[10px] font-medium text-slate-400">
              منصة سجلك · الجزائر
            </p>
          </div>
        </aside>
      </div>
    </>
  )
}
