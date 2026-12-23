import { Send } from 'lucide-react'
import { Link } from "react-router-dom"

export function GeneralInformation() {
  return (
    <PageWrapper title="معلومات عامة">
      <div className="space-y-6">
        <div className="rounded-3xl border border-white/85 bg-white/65 p-6 shadow-[0_12px_32px_rgba(7,86,173,0.08)] backdrop-blur-xl">
          <h3 className="text-[18px] font-bold text-[#063B80] mb-4">عن تطبيق سجلك</h3>
          <p className="text-[14px] text-[#3973A8] leading-relaxed">
            تطبيق حكومي جزائري يتيح للمواطنين تقديم الشكاوى ومتابعتها بسهولة وشفافية.
          </p>
        </div>

        <div className="rounded-3xl border border-white/85 bg-white/65 p-6 shadow-[0_12px_32px_rgba(7,86,173,0.08)] backdrop-blur-xl">
          <h3 className="text-[18px] font-bold text-[#063B80] mb-4">كيفية الاستخدام</h3>
          <ul className="space-y-3 text-[14px] text-[#3973A8] leading-relaxed">
            <li className="flex items-start gap-3">
              <span className="mt-0.5 w-2 h-2 rounded-full bg-[#0756AD]" />
              تقديم شكوى جديدة من الصفحة الرئيسية.
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-0.5 w-2 h-2 rounded-full bg-[#0756AD]" />
              متابعة حالة الشكوى باستخدام رقم المتابعة.
            </li>

          </ul>
        </div>
      </div>
    </PageWrapper>
  )
}

function PageWrapper({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="min-h-svh bg-[#F0F7FF] font-['Tajawal'] text-[#063B80]" dir="rtl">
      <div className="mx-auto max-w-[500px] px-6 pb-8 pt-[calc(24px+env(safe-area-inset-top))]">
        <div className="flex items-center justify-between mb-8">
          <Link
            to="/"
            aria-label="رجوع"
            className="group inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/85 bg-white/70 text-[#0756AD] shadow-[0_8px_20px_rgba(7,86,173,0.10)] backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 active:scale-95"
          >
            <Send size={19} strokeWidth={2} className="transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <span className="text-[20px] font-bold">{title}</span>
          <div className="w-10 h-10" />
        </div>
        {children}
        <div className="flex-1" />
      </div>
    </div>
  )
}

