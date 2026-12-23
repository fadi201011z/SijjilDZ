import { ChevronLeft } from 'lucide-react'
import { Link } from "react-router-dom"

export function NewComplaint() {
  return (
    <PageWrapper title="تقديم شكوى جديدة">
      <div className="space-y-6">
        <div className="space-y-3">
          <label className="text-[16px] font-bold text-[#063B80]">الاسم الكامل</label>
          <input
            type="text"
            placeholder="أدخل اسمك الكامل"
            className="w-full rounded-xl border border-[#DCEEFF] bg-white px-4 py-4 text-[#063B80] focus:ring-2 focus:ring-[#0756AD] outline-none transition-all"
          />
        </div>

        <div className="space-y-3">
          <label className="text-[16px] font-bold text-[#063B80]">رقم الهاتف</label>
          <input
            type="tel"
            placeholder="أدخل رقم الهاتف"
            className="w-full rounded-xl border border-[#DCEEFF] bg-white px-4 py-4 text-[#063B80] focus:ring-2 focus:ring-[#0756AD] outline-none transition-all"
          />
        </div>

        <div className="space-y-3">
          <label className="text-[16px] font-bold text-[#063B80]">البريد الإلكتروني (اختياري)</label>
          <input
            type="email"
            placeholder="example@email.com"
            className="w-full rounded-xl border border-[#DCEEFF] bg-white px-4 py-4 text-[#063B80] focus:ring-2 focus:ring-[#0756AD] outline-none transition-all"
          />
        </div>

        <div className="space-y-3">
          <label className="text-[16px] font-bold text-[#063B80]">نص الشكوى</label>
          <textarea
            rows={5}
            placeholder="اكتب تفاصيل الشكوى هنا..."
            className="w-full rounded-xl border border-[#DCEEFF] bg-white px-4 py-4 text-[#063B80] focus:ring-2 focus:ring-[#0756AD] outline-none transition-all resize-none"
          />
        </div>

        <button
          type="button"
          className="w-full rounded-2xl bg-[#0756AD] px-6 py-5 text-[20px] font-bold text-white shadow-[0_4px_12px_rgba(7,86,173,0.25)] transition-all active:scale-[0.98]"
        >
          إرسال الشكوى
        </button>
      </div>
    </PageWrapper>
  )
}

function PageWrapper({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="min-h-svh bg-[#F0F7FF] font-['Tajawal'] text-[#063B80]" dir="rtl">
      <div className="mx-auto max-w-[500px] px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <Link
            to="/"
            className="w-10 h-10 rounded-full bg-[#1674CC] flex items-center justify-center text-white hover:bg-[#1e84dd] transition-colors"
          >
            <ChevronLeft size={20} strokeWidth={2.5} />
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

