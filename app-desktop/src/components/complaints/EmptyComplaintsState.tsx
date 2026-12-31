export function EmptyComplaintsState() {
  return (
    <div className="flex flex-col items-center justify-center rounded-[20px] border border-dashed border-[#C9DAEC] bg-[linear-gradient(180deg,#FBFDFF_0%,#F5F9FE_100%)] px-6 py-14 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]">
      <svg
        viewBox="0 0 160 140"
        xmlns="http://www.w3.org/2000/svg"
        className="h-[110px] w-[130px]"
        aria-hidden="true"
      >
        <ellipse cx="80" cy="124" rx="54" ry="8" fill="#DCEAFF" opacity="0.7" />
        <rect x="42" y="20" width="76" height="94" rx="10" fill="#FFFFFF" stroke="#BFD8F5" strokeWidth="3" />
        <rect x="54" y="14" width="52" height="15" rx="6" fill="#DCEAFF" stroke="#BFD8F5" strokeWidth="2" />
        <path d="M58 50h44M58 66h44M58 82h28" stroke="#D5E4F8" strokeWidth="5" strokeLinecap="round" />
        <circle cx="103" cy="92" r="22" fill="#F0F7FF" stroke="#1674CC" strokeWidth="4" />
        <path d="M119 108l16 16" stroke="#1674CC" strokeWidth="6" strokeLinecap="round" />
        <path d="M96 92h14" stroke="#0756AD" strokeWidth="4" strokeLinecap="round" />
      </svg>
      <h3 className="mt-5 text-[18px] font-extrabold text-[#063B80]">لا توجد شكاوى حالياً</h3>
      <p className="mt-2 max-w-[320px] text-[13px] font-medium leading-7 text-[#5F7FA3]">
        ستظهر الشكاوى الجديدة هنا عند استلامها. جرّب تغيير عامل التصفية أو البحث.
      </p>
    </div>
  );
}
