
import {
  ShieldCheck,
  LockKeyhole,
  CheckCircle2,
  Fingerprint,
  Sparkles,
  ArrowUpLeft,
} from 'lucide-react';

import { LoginForm } from '../../components/auth/LoginForm';
import { BrandLogo } from '../../components/branding/BrandLogo';

export function AdminLoginPage() {
  return (
    <main
      dir="rtl"
      className="relative isolate min-h-svh overflow-hidden bg-[#061B3B] font-sans"
    >
      {/* Background atmosphere */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_12%_20%,rgba(21,115,219,0.26),transparent_42%),radial-gradient(ellipse_at_85%_85%,rgba(0,105,220,0.18),transparent_40%)]" />

        <div className="absolute -left-[260px] -top-[280px] h-[760px] w-[760px] rounded-full border border-white/[0.045]" />

        <div className="absolute -left-[170px] -top-[190px] h-[570px] w-[570px] rounded-full border border-white/[0.055]" />

        <div className="absolute -bottom-[380px] right-[15%] h-[750px] w-[750px] rounded-full border border-[#5AB8FF]/[0.08]" />

        <div className="absolute bottom-0 left-0 h-[400px] w-[60%] bg-gradient-to-tr from-[#0756AD]/20 to-transparent blur-[100px]" />

        <div className="absolute inset-0 opacity-[0.018] [background-image:linear-gradient(rgba(255,255,255,0.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.6)_1px,transparent_1px)] [background-size:64px_64px]" />
      </div>

      {/* Header */}
      <header className="relative z-20 mx-auto flex w-full max-w-[1700px] items-center justify-between px-5 py-5 sm:px-9 sm:py-7 lg:px-14">

        <div className="flex items-center">
          <BrandLogo />
        </div>

        <div className="hidden items-center gap-3 rounded-full border border-white/[0.09] bg-white/[0.045] px-4 py-2.5 backdrop-blur-xl sm:flex">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#43D6A0] opacity-40" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#43D6A0]" />
          </span>

          <span className="text-[11px] font-semibold text-[#C4D9F3]">
            البوابة الإدارية لمنصة سجلك
          </span>

          <ShieldCheck size={16} className="text-[#75C8FF]" />
        </div>
      </header>

      {/* Main content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1700px] items-center px-5 pb-8 sm:px-9 lg:min-h-[calc(100svh-100px)] lg:px-14">

        <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] xl:gap-20">

          {/* Brand section */}
          <section className="relative hidden min-w-0 lg:flex lg:flex-col lg:items-center lg:justify-center">

            <div className="relative w-full max-w-[650px]">

              {/* Ambient light */}
              <div className="pointer-events-none absolute left-1/2 top-[40%] h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0879E9]/[0.12] blur-[100px]" />

              {/* Introduction */}
              <div className="relative z-10">

                <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#79C8FF]/15 bg-[#1684DF]/[0.09] px-4 py-2.5">
                  <Sparkles size={15} className="text-[#79CBFF]" />

                  <span className="text-[11px] font-bold tracking-[1.5px] text-[#B8DCFF]">
                    SAJJEL DIGITAL PLATFORM
                  </span>
                </div>

                <h1 className="text-[43px] font-extrabold leading-[1.55] text-white xl:text-[53px]">
                  إدارة رقمية
                  <span className="mt-1 block bg-gradient-to-l from-[#B6E5FF] via-[#64BEFF] to-[#2389EB] bg-clip-text text-transparent">
                    بمستوى جديد.
                  </span>
                </h1>

                <p className="mt-5 max-w-[430px] text-[14px] font-medium leading-[2.2] text-[#B6CBE5] xl:text-[15px]">
                  بيئة إدارية موحدة لإدارة الشكاوى ومتابعة
                  الإجراءات، ضمن تجربة رقمية أكثر تنظيماً
                  ووضوحاً.
                </p>
              </div>

              {/* Application identity showcase */}
              <div className="relative mx-auto mt-12 flex h-[370px] w-full max-w-[500px] items-center justify-center">

                {/* Light */}
                <div className="absolute h-[270px] w-[270px] rounded-full bg-[#0879E9]/20 blur-[75px]" />

                {/* Outer orbit */}
                <div className="absolute h-[330px] w-[330px] rounded-full border border-white/[0.055]" />

                <div className="absolute h-[270px] w-[270px] rounded-full border border-white/[0.07]" />

                {/* Decorative orbit */}
                <div className="absolute h-[210px] w-[380px] rotate-[-24deg] rounded-[50%] border border-[#62BCFF]/20" />

                {/* Icon frame */}
                <div className="group relative z-10 rotate-[-4deg] rounded-[43px] border border-white/20 bg-gradient-to-br from-white/[0.18] via-white/[0.08] to-white/[0.025] p-3 shadow-[0_35px_100px_rgba(0,0,0,0.38)] backdrop-blur-2xl transition-all duration-700 hover:rotate-0 hover:scale-[1.035]">

                  <div className="absolute inset-0 rounded-[43px] bg-gradient-to-br from-white/10 to-transparent opacity-60" />

                  <img
                    src="/images/sajjel-app-icon.webp"
                    alt="شعار تطبيق سجلك"
                    draggable={false}
                    className="relative h-[225px] w-[225px] rounded-[32px] object-cover shadow-2xl xl:h-[245px] xl:w-[245px]"
                  />

                </div>

                {/* Floating identity card */}
                <div className="absolute bottom-5 right-1 z-20 flex items-center gap-3 rounded-2xl border border-white/15 bg-[#0C356B]/90 px-4 py-3 shadow-[0_15px_40px_rgba(0,0,0,0.25)] backdrop-blur-2xl">

                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#168DE8] to-[#0756AD] shadow-lg">
                    <ShieldCheck size={21} className="text-white" />
                  </div>

                  <div>
                    <p className="text-[12px] font-bold text-white">
                      منصة سجلك
                    </p>

                    <p className="mt-1 text-[10px] text-[#A9C9E9]">
                      النظام الإداري
                    </p>
                  </div>
                </div>

                {/* Floating fingerprint */}
                <div className="absolute left-5 top-10 z-20 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.07] text-[#8BD4FF] shadow-xl backdrop-blur-xl">
                  <Fingerprint size={23} />
                </div>

                {/* Small decorative light */}
                <div className="absolute bottom-[55px] left-[22%] h-2 w-2 rounded-full bg-[#72D2FF] shadow-[0_0_18px_5px_rgba(83,184,255,0.4)]" />
              </div>

              {/* Benefits */}
              <div className="relative mt-5 grid grid-cols-3 gap-3 border-t border-white/[0.09] pt-6">

                {[
                  {
                    icon: ShieldCheck,
                    title: 'أمان وموثوقية',
                    subtitle: 'حماية الوصول',
                  },
                  {
                    icon: CheckCircle2,
                    title: 'متابعة دقيقة',
                    subtitle: 'إدارة منظمة',
                  },
                  {
                    icon: LockKeyhole,
                    title: 'وصول محمي',
                    subtitle: 'حسابات إدارية',
                  },
                ].map(({ icon: Icon, title, subtitle }) => (
                  <div
                    key={title}
                    className="flex items-center gap-3 rounded-xl px-2 py-3 transition-colors duration-300 hover:bg-white/[0.04]"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.045] text-[#7CCAFF]">
                      <Icon size={19} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-[11px] font-bold text-white">
                        {title}
                      </p>

                      <p className="mt-1 text-[9px] text-[#8EAACB]">
                        {subtitle}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-7 text-center text-[11px] font-medium text-[#8FA9C9]">
                سجلك .. شكايتك تتابعها بسهولة
              </p>
            </div>
          </section>

          {/* Login section */}
          <section className="relative mx-auto w-full max-w-[490px]">

            {/* Mobile identity */}
            <div className="mb-8 flex items-center justify-between lg:hidden">

              <div>
                <p className="text-[22px] font-extrabold text-white">
                  سجلك
                </p>

                <p className="mt-1 text-[11px] font-medium text-[#9DB9DC]">
                  البوابة الإدارية
                </p>
              </div>

              <img
                src="/images/sajjel-app-icon.webp"
                alt="تطبيق سجلك"
                className="h-[55px] w-[55px] rounded-2xl object-cover shadow-xl"
              />
            </div>

            {/* Login card */}
            <div className="relative overflow-hidden rounded-[28px] border border-white/80 bg-white shadow-[0_35px_100px_rgba(0,0,0,0.28)] sm:rounded-[34px]">

              {/* Gradient accent */}
              <div className="h-[4px] bg-gradient-to-l from-[#063B80] via-[#1674CC] to-[#74D4FF]" />

              {/* Card inner */}
              <div className="p-6 sm:p-9 xl:p-10">

                {/* Card heading */}
                <div className="mb-9 flex items-start justify-between">

                  <div className="min-w-0">

                    <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#EFF6FF] px-3 py-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#1674CC]" />

                      <span className="text-[10px] font-bold text-[#1763A9]">
                        مساحة الإدارة
                      </span>
                    </div>

                    <h2 className="text-[29px] font-extrabold tracking-tight text-[#092E61] sm:text-[33px]">
                      أهلاً بك مجدداً
                    </h2>

                    <p className="mt-3 text-[12px] font-medium leading-7 text-[#8392A6] sm:text-[13px]">
                      سجل دخولك للوصول إلى لوحة التحكم الإدارية.
                    </p>
                  </div>

                  <div className="hidden h-[50px] w-[50px] shrink-0 items-center justify-center rounded-[17px] border border-[#DCEBFA] bg-gradient-to-br from-[#F5FAFF] to-[#EAF4FF] text-[#1263AE] sm:flex">
                    <LockKeyhole size={22} strokeWidth={1.8} />
                  </div>
                </div>

                {/* Existing authentication form */}
                <div className="login-form-premium">
                  <LoginForm />
                </div>

                {/* Security information */}
                <div className="mt-7 flex items-center gap-3 border-t border-[#EAF0F7] pt-6">

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#1768B5]">
                    <ShieldCheck size={20} />
                  </div>

                  <div>
                    <p className="text-[11px] font-bold text-[#244B78]">
                      حماية الوصول الإداري
                    </p>

                    <p className="mt-1 text-[10px] leading-5 text-[#95A3B5]">
                      هذه المساحة مخصصة للحسابات الإدارية المصرح لها.
                    </p>
                  </div>

                  <div className="mr-auto flex h-8 w-8 items-center justify-center rounded-full bg-[#F2F8FF] text-[#1674CC]">
                    <ArrowUpLeft size={15} />
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <footer className="mt-6 flex items-center justify-between px-2">

              <p className="text-[11px] font-semibold text-white/60">
                نظام الإدارة - سجلك
              </p>

              <p className="text-[10px] font-medium tracking-wide text-white/40">
                © {new Date().getFullYear()} SAJJEL
              </p>
            </footer>
          </section>
        </div>
      </div>
    </main>
  );
}
