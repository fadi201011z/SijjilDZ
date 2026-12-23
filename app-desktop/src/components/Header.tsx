import { Bell, FileCheck, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { routes } from '../constants/routes'

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <header className="relative w-full overflow-hidden bg-[#0756AD] text-white">
        <div className="pointer-events-none absolute -left-10 -top-10 h-36 w-36 rounded-full bg-white/5" />
        <div className="pointer-events-none absolute left-16 top-10 h-16 w-16 rounded-full bg-white/5" />

        <div className="relative mx-auto w-full max-w-[520px] px-5 pb-16 pt-4">
          <div className="relative flex items-center justify-between">
            <button
              type="button"
              aria-label="فتح القائمة"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
              className="relative z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
            >
              <Menu size={24} strokeWidth={1.8} />
            </button>

            <div className="pointer-events-none absolute inset-x-0 top-0 flex flex-col items-center pt-1">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/12 ring-1 ring-white/20">
                  <FileCheck size={24} strokeWidth={1.8} className="text-white" />
                </span>
                <span className="text-[34px] font-extrabold leading-none tracking-tight text-white">
                  سجلك
                </span>
              </div>
              <p className="mt-3 text-[15px] font-medium tracking-wide text-[#DCEEFF]">
                شكايتك .. تتابعها بسهولة
              </p>
            </div>

            <Link
              to={routes.notifications}
              aria-label="الإشعارات"
              className="relative z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
            >
              <Bell size={22} strokeWidth={1.8} />
              <span className="absolute left-2 top-2 h-2.5 w-2.5 rounded-full bg-[#7DD3FC] ring-2 ring-[#0756AD]" />
            </Link>
          </div>

          <div className="h-[72px]" />
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 leading-none">
          <svg
            viewBox="0 0 1440 120"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
            className="block h-[68px] w-full"
          >
            <path
              d="M0,64 C120,96 240,112 360,96 C480,80 560,24 680,24 C800,24 900,80 1020,96 C1140,112 1260,96 1360,72 L1440,56 L1440,120 L0,120 Z"
              fill="#F0F7FF"
              fillOpacity="0.35"
            />
            <path
              d="M0,86 C140,118 280,126 420,104 C560,82 640,34 760,40 C880,46 980,100 1100,112 C1220,124 1340,108 1440,90 L1440,120 L0,120 Z"
              fill="#F0F7FF"
            />
          </svg>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-[60]" aria-modal="true" role="dialog">
          <button
            type="button"
            aria-label="إغلاق القائمة"
            className="absolute inset-0 bg-[#063B80]/25 backdrop-blur-[1px]"
            onClick={() => setMenuOpen(false)}
          />
          <aside className="absolute top-0 right-0 flex h-full w-[min(84vw,320px)] flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between bg-[#0756AD] px-5 py-5 text-white">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/12">
                  <FileCheck size={20} />
                </span>
                <span className="text-[22px] font-extrabold">سجلك</span>
              </div>
              <button
                type="button"
                aria-label="إغلاق"
                onClick={() => setMenuOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
              >
                <X size={20} />
              </button>
            </div>

            <nav className="flex flex-1 flex-col gap-1 px-4 py-5 text-[#063B80]">
              <MenuLink to={routes.home} label="الرئيسية" onClick={() => setMenuOpen(false)} />
              <MenuLink to={routes.newComplaint} label="تقديم شكوى جديدة" onClick={() => setMenuOpen(false)} />
              <MenuLink to={routes.trackComplaint} label="متابعة الشكوى" onClick={() => setMenuOpen(false)} />
              <MenuLink to={routes.responses} label="الاطلاع على الردود" onClick={() => setMenuOpen(false)} />
              <MenuLink to={routes.generalInformation} label="معلومات عامة" onClick={() => setMenuOpen(false)} />
              <MenuLink to={routes.settings} label="الإعدادات" onClick={() => setMenuOpen(false)} />
              <MenuLink to={routes.help} label="المساعدة" onClick={() => setMenuOpen(false)} />
            </nav>

            <div className="border-t border-[#DCEEFF] px-5 py-4 text-[13px] text-[#3973A8]">
              منصة جزائرية لتقديم الشكاوى ومتابعتها
            </div>
          </aside>
        </div>
      )}
    </>
  )
}

function MenuLink({ to, label, onClick }: { to: string; label: string; onClick: () => void }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className="rounded-xl px-3 py-3 text-[16px] font-semibold text-[#063B80] transition hover:bg-[#F0F7FF] hover:text-[#0756AD]"
    >
      {label}
    </Link>
  )
}
