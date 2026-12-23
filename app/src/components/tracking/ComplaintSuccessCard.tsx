import { Heart } from 'lucide-react';

export function ComplaintSuccessCard() {
  return (
    <div className="mt-2 rounded-[22px] border border-[#BFE3CB] bg-[#E2F6E4] px-5 py-5 shadow-[0_6px_16px_rgba(38,157,77,0.06)]">
      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0 flex-1 text-right">
          <p className="text-[24px] font-extrabold leading-snug text-[#1E7A45] sm:text-[26px]">
            تمت معالجة شكواك بنجاح
          </p>
          <p className="mt-2 flex items-center justify-end gap-2 text-[15px] font-medium text-[#3D8F5E]">
            <span>شكراً لثقتك في تطبيق سجلك</span>
            <Heart size={16} className="fill-[#4AA7E8] text-[#4AA7E8]" />
          </p>
        </div>

        <div className="shrink-0" aria-hidden="true">
          <PartyPopperIllustration />
        </div>
      </div>
    </div>
  );
}

function PartyPopperIllustration() {
  return (
    <svg width="92" height="92" viewBox="0 0 96 96" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="coneG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F3C969" />
          <stop offset="100%" stopColor="#D9A84E" />
        </linearGradient>
      </defs>
      {/* confetti */}
      <g>
        <path d="M18 18 l4 9 9 4 -9 4 -4 9 -4-9 -9-4 9-4z" fill="#4AA7E8" />
        <path d="M74 14 l3 7 7 3 -7 3 -3 7 -3-7 -7-3 7-3z" fill="#F2A7B5" />
        <circle cx="46" cy="10" r="3" fill="#7BC8A1" />
        <circle cx="84" cy="42" r="2.5" fill="#5AA7EA" />
        <circle cx="14" cy="52" r="2.5" fill="#F2C76B" />
        <path d="M58 10c4 2 7 2 11 0" fill="none" stroke="#F2A7B5" strokeWidth="2" strokeLinecap="round" />
        <path d="M10 70c3 4 3 8 0 12" fill="none" stroke="#7BC8A1" strokeWidth="2" strokeLinecap="round" />
        <path d="M76 70 l10 4 -6 8z" fill="#8FD3B0" />
        <rect x="62" y="54" width="6" height="6" rx="1" fill="#F2C76B" transform="rotate(20 65 57)" />
      </g>
      {/* cone */}
      <g transform="rotate(-15 48 62)">
        <path d="M30 80 L48 30 L66 80 Z" fill="url(#coneG)" />
        <path d="M30 80 L48 30 L66 80 Z" fill="none" stroke="#C89A45" strokeWidth="1.5" />
        <path d="M35 68 L61 68" stroke="#EED38A" strokeWidth="2" />
        <path d="M38 60 L58 60" stroke="#EED38A" strokeWidth="2" />
        <path d="M42 52 L54 52" stroke="#EED38A" strokeWidth="2" />
        <path d="M28 80 Q48 88 68 80 L66 74 Q48 82 30 74 Z" fill="#D49B4A" stroke="#C48D3E" strokeWidth="1" />
        {/* ribbons */}
        <path d="M40 40 C30 34 24 36 18 30" fill="none" stroke="#4AA7E8" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M50 34 C52 24 58 20 64 16" fill="none" stroke="#F28B82" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M56 42 C64 38 72 40 78 34" fill="none" stroke="#7BC8A1" strokeWidth="2.4" strokeLinecap="round" />
      </g>
    </svg>
  );
}
