import { ChevronLeft } from 'lucide-react'
import { Link } from "react-router-dom"

export function Notifications() {
  return (
    <PageWrapper title="الإشعارات">
      <div className="space-y-4">
        <p className="text-[14px] text-[#3973A8]">لا توجد إشعارات جديدة.</p>

        <div className="rounded-3xl border border-[#DCEEFF] bg-white p-6 shadow-sm">
          <p className="text-[14px] text-[#3973A8]">
            سيتم عرض الإشعارات هنا عند وجود تحديثات على شكاواك.
          </p>
        </div>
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

