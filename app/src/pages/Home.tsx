
import { Info, Pencil, Search } from 'lucide-react';
import { ActionButton } from '../components/ActionButton';
import { Header } from '../components/Header';
import { routes } from '../constants/routes';
import { useLanguage } from '../context/LanguageContext';

const actions = [
  {
    label: 'تقديم شكوى جديدة',
    to: routes.newComplaint,
    icon: <Pencil size={25} strokeWidth={1.8} />,
  },
  {
    label: 'متابعة الشكوى',
    to: routes.trackComplaint,
    icon: <Search size={27} strokeWidth={1.8} />,
  },
  {
    label: 'معلومات عامة',
    to: routes.generalInformation,
    icon: <Info size={27} strokeWidth={1.8} />,
  },
] as const;

function ComplaintIllustration() {
  return (
    <svg
      viewBox="0 0 220 240"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full overflow-visible"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="paperBlue" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1678D1" />
          <stop offset="100%" stopColor="#0756AD" />
        </linearGradient>
        <filter id="clipboardShadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow
            dx="0"
            dy="7"
            stdDeviation="7"
            floodColor="#0756AD"
            floodOpacity="0.15"
          />
        </filter>
      </defs>

      {/* Decorative movement lines */}
      <g
        stroke="#0756AD"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
      >
        <path d="M180 34 L185 16" />
        <path d="M197 45 L210 31" />
        <path d="M202 65 L218 66" />
      </g>

      {/* Clipboard */}
      <g transform="rotate(-9 105 120)" filter="url(#clipboardShadow)">
        <rect
          x="38"
          y="37"
          width="128"
          height="166"
          rx="15"
          fill="url(#paperBlue)"
        />

        <rect
          x="49"
          y="48"
          width="106"
          height="142"
          rx="9"
          fill="#FFFFFF"
        />

        {/* Paper lines */}
        <g
          stroke="#80B7EB"
          strokeWidth="7"
          strokeLinecap="round"
        >
          <path d="M68 79 H137" />
          <path d="M68 103 H137" />
          <path d="M68 127 H137" />
          <path d="M68 151 H119" />
        </g>

        {/* Top clip */}
        <rect
          x="79"
          y="29"
          width="49"
          height="22"
          rx="8"
          fill="#0756AD"
        />
      </g>

      {/* Blue circular verification mark */}
      <circle cx="158" cy="169" r="35" fill="#0756AD" />
      <path
        d="M140 169 L153 181 L177 151"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Decorative curved line */}
      <path
        d="M25 181 C5 211 55 223 111 205"
        fill="none"
        stroke="#0756AD"
        strokeWidth="9"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Home() {
  const { t, dir } = useLanguage();
  const _actions = [
    {
      label: t('newComplaint'),
      to: routes.newComplaint,
      icon: <Pencil size={22} strokeWidth={1.8} />,
    },
    {
      label: t('trackComplaint'),
      to: routes.trackComplaint,
      icon: <Search size={22} strokeWidth={1.8} />,
    },
    {
      label: t('generalInfo'),
      to: routes.generalInformation,
      icon: <Info size={22} strokeWidth={1.8} />,
    },
  ] as const;

  return (
    <div className="min-h-svh bg-[#EAF3FC] text-[#063B80]">
      <div className="mx-auto flex min-h-svh w-full max-w-[520px] flex-col overflow-hidden bg-[#EFF7FF] shadow-[0_0_40px_rgba(7,86,173,0.08)] sm:my-4 sm:min-h-[900px] sm:rounded-[34px]">

        {/* Header */}
        <Header />

        <main className="flex flex-1 flex-col">

          {/* Hero Section */}
          <section
            dir={dir}
            className="relative mx-4 mt-3 min-h-[265px] overflow-hidden rounded-[26px] sm:min-h-[290px]"
          >
            {/* Government Building Background */}
            <div
              className="pointer-events-none absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: "url('/images/government-bg.png')",
                backgroundPosition: 'center 55%',
              }}
            />

            {/* Soft overlay for text readability */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-l from-[#EFF7FF]/95 via-[#EFF7FF]/45 to-transparent" />

            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#EAF3FC] to-transparent" />

            {/* Hero content */}
            <div className="relative z-10 flex min-h-[265px] items-center gap-1 px-2 py-5 sm:min-h-[290px] sm:px-4">

              {/* Text on the right */}
              <div className="z-10 flex-1 text-right">
                <h1 className="text-[25px] font-extrabold leading-[1.65] text-[#063B80] min-[390px]:text-[28px] sm:text-[32px]">
                  {t('heroLine1')}
                  <span className="block">
                    {t('heroLine2')}
                  </span>
                </h1>
              </div>

              {/* Clipboard on the left */}
              <div className="relative h-[190px] w-[43%] max-w-[190px] shrink-0 sm:h-[220px]">
                <ComplaintIllustration />
              </div>
            </div>
          </section>

          {/* Main Actions */}
          <section className="mx-auto w-full max-w-[520px] px-5 pb-28 pt-5 sm:pb-8">

            <div className="flex flex-col gap-3.5">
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
        </main>
      </div>
    </div>
  );
}
