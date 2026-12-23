import { GovernmentIllustration } from '../GovernmentIllustration';

function LeafBranch() {
  return (
    <svg viewBox="0 0 180 110" xmlns="http://www.w3.org/2000/svg" fill="none" aria-hidden="true">
      <path d="M2 108 C34 94 62 72 86 26" stroke="#9CC4EC" strokeWidth="2.5" strokeLinecap="round" />
      <g fill="#DCEAFF">
        <ellipse cx="26" cy="95" rx="17" ry="7" transform="rotate(-32 26 95)" />
        <ellipse cx="48" cy="78" rx="15" ry="6.5" transform="rotate(-44 48 78)" />
        <ellipse cx="68" cy="56" rx="13" ry="6" transform="rotate(-56 68 56)" />
        <ellipse cx="84" cy="32" rx="11" ry="5" transform="rotate(-68 84 32)" />
      </g>
      <g fill="#B9D7F7" opacity="0.8">
        <ellipse cx="33" cy="80" rx="10" ry="4.5" transform="rotate(28 33 80)" />
        <ellipse cx="58" cy="60" rx="9" ry="4" transform="rotate(36 58 60)" />
        <ellipse cx="76" cy="40" rx="8" ry="3.5" transform="rotate(42 76 40)" />
      </g>
      <circle cx="89" cy="22" r="3" fill="#9CC4EC" />
    </svg>
  );
}

export function AdminFooter() {
  return (
    <footer className="relative mt-auto w-full overflow-hidden pt-16 sm:pt-20" aria-label="تذييل الصفحة الإدارية">
      {/* Government building in the center, branches on both sides */}
      <div className="pointer-events-none absolute bottom-[34px] left-1/2 w-[180px] -translate-x-1/2 opacity-40 sm:w-[220px]">
        <GovernmentIllustration className="h-auto w-full" />
      </div>

      {/* Mirrored light-blue botanical branches */}
      <div className="pointer-events-none absolute bottom-[52px] left-0 w-[150px] opacity-80 sm:w-[190px]">
        <LeafBranch />
      </div>
      <div className="pointer-events-none absolute bottom-[52px] right-0 w-[150px] rotate-180 opacity-80 sm:w-[190px]">
        <LeafBranch />
      </div>

      {/* Three layered waves, full-width across the content area (right to left) */}
      <svg
        viewBox="0 0 1440 110"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="relative block h-[74px] w-full sm:h-[84px]"
        aria-hidden="true"
      >
        <path
          d="M0,44 C160,84 320,92 480,68 C640,44 740,8 880,18 C1020,28 1130,78 1250,90 C1340,99 1395,92 1440,84 L1440,110 L0,110 Z"
          fill="#DCEAFF"
          fillOpacity="0.8"
        />
        <path
          d="M0,70 C180,102 340,106 500,86 C660,66 770,34 910,42 C1050,50 1160,92 1280,100 C1360,105 1405,100 1440,94 L1440,110 L0,110 Z"
          fill="#1674CC"
          fillOpacity="0.5"
        />
        <path
          d="M0,92 C190,112 360,112 520,100 C680,88 790,66 930,72 C1070,78 1180,104 1300,108 C1370,110 1410,108 1440,104 L1440,110 L0,110 Z"
          fill="#0756AD"
          fillOpacity="0.95"
        />
      </svg>
    </footer>
  );
}
