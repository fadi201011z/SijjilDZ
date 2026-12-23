import type { ReactNode } from 'react';

type Props = {
  title: string;
  description: string;
  icon: ReactNode;
};

export function AdminPlaceholderPage({ title, description, icon }: Props) {
  return (
    <section className="flex flex-col gap-6 px-1 py-2">
      <header className="relative overflow-hidden rounded-[20px] bg-gradient-to-l from-[#0756AD] to-[#063B80] px-6 py-5 text-white shadow-[0_12px_30px_rgba(7,86,173,0.16)]">
        <div className="pointer-events-none absolute -left-10 -top-12 h-36 w-36 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-8 bottom-0 h-28 w-28 rounded-full bg-white/5" />
        <div className="relative flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-[14px] bg-white/12 text-white ring-1 ring-white/20">
              {icon}
            </span>
            <h1 className="text-[24px] font-extrabold leading-none">{title}</h1>
          </div>
          <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-[#DCEAFF] ring-1 ring-white/15">
            بيئة تجريبية
          </span>
        </div>
      </header>

      <div className="rounded-[20px] border border-[#D5E4F8] bg-white p-7 shadow-[0_10px_28px_rgba(7,86,173,0.06)]">
        <p className="text-[15px] font-medium leading-8 text-[#64748B]">{description}</p>
        <p className="mt-5 rounded-[12px] border border-[#DCEAFF] bg-[#F5F9FF] px-4 py-3 text-[13px] font-semibold text-[#3973A8]">
          هذه الصفحة مُجهّزة كمسار تجريبي لاختبار القائمة الجانبية وحالة العنصر النشط، وسيتم تطوير محتواها لاحقاً.
        </p>
      </div>
    </section>
  );
}
