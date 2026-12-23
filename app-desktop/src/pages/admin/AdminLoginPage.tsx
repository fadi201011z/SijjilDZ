
import {
  ShieldCheck,
  LockKeyhole,
  CheckCircle2,
  Fingerprint,
  Sparkles,
  Activity,
  ArrowUpLeft,
  ScanLine,
} from 'lucide-react';

import { LoginForm } from '../../components/auth/LoginForm';
import { BrandLogo } from '../../components/branding/BrandLogo';

export function AdminLoginPage() {
  return (
    <main
      dir="rtl"
      className="sajjel-login relative isolate h-[100dvh] w-full overflow-hidden bg-[#061831] text-white"
    >
      <style>{`
        .sajjel-login {
          --blue: #1688ed;
          --cyan: #6bd5ff;
          height: 100vh;
          height: 100dvh;
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }

        .login-glow { animation: glowPulse 9s ease-in-out infinite alternate; }
        .login-glow-two { animation: glowPulse 12s ease-in-out infinite alternate-reverse; }
        .login-orbit { animation: orbitRotate 32s linear infinite; }
        .login-orbit-reverse { animation: orbitRotate 42s linear infinite reverse; }
        .login-float { animation: floating 5s ease-in-out infinite; }
        .login-float-delayed { animation: floating 6s ease-in-out 1.5s infinite; }

        .login-logo {
          animation: logoEntrance 1.2s cubic-bezier(.2,.8,.2,1) both,
                     logoFloat 6s ease-in-out 1.2s infinite;
        }

        .login-logo-shine {
          position: absolute;
          inset: -100%;
          pointer-events: none;
          background: linear-gradient(110deg, transparent 42%, rgba(255,255,255,.28) 49%, transparent 56%);
          transform: translateX(-100%);
          animation: shine 7s ease-in-out 2s infinite;
        }

        .login-card { animation: cardEntrance .9s cubic-bezier(.2,.8,.2,1) both; }
        .login-card-glow { transition: opacity .5s ease; }
        .login-card:hover .login-card-glow { opacity: 1; }

        .login-grid {
          background-image:
            linear-gradient(rgba(255,255,255,.035) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px);
          background-size: 65px 65px;
          mask-image: linear-gradient(to bottom, black, transparent 85%);
        }

        .login-beam { animation: beamMove 11s ease-in-out infinite; }
        .login-dot { animation: dotPulse 3s ease-in-out infinite; }
        .login-reveal { animation: revealUp .8s ease both; }

        .login-delay-1 { animation-delay: .12s; }
        .login-delay-2 { animation-delay: .25s; }
        .login-delay-3 { animation-delay: .4s; }

        /* Main layout: fixed to viewport */
        .login-header {
          height: 76px;
          min-height: 76px;
          flex-shrink: 0;
        }

        .login-main {
          flex: 1;
          min-height: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 8px 32px 16px;
        }

        .login-layout {
          width: 100%;
          height: 100%;
          max-width: 1500px;
          display: grid;
          grid-template-columns: 1.05fr .95fr;
          align-items: center;
          gap: clamp(24px, 4vw, 65px);
        }

        .login-showcase {
          min-width: 0;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .login-showcase-inner {
          width: 100%;
          max-width: 570px;
        }

        .login-stage {
          height: clamp(190px, 29vh, 300px);
          margin-top: clamp(10px, 2vh, 22px);
        }

        .login-stage-outer {
          width: clamp(180px, 24vh, 275px);
          height: clamp(180px, 24vh, 275px);
        }

        .login-stage-inner {
          width: clamp(145px, 19vh, 225px);
          height: clamp(145px, 19vh, 225px);
        }

        .login-app-icon {
          width: clamp(125px, 17vh, 195px);
          height: clamp(125px, 17vh, 195px);
        }

        .login-card-content {
          padding: clamp(18px, 3vh, 34px);
        }

        .login-heading {
          margin-bottom: clamp(14px, 2.5vh, 28px);
        }

        .login-security-footer {
          margin-top: clamp(14px, 2vh, 22px);
          padding-top: clamp(12px, 1.8vh, 20px);
        }

        .login-footer {
          margin-top: clamp(10px, 1.5vh, 18px);
        }

        @keyframes glowPulse {
          0% { transform: scale(.85) translate3d(-3%, 2%, 0); opacity: .35; }
          100% { transform: scale(1.15) translate3d(3%, -2%, 0); opacity: .8; }
        }

        @keyframes orbitRotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes floating {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }

        @keyframes logoEntrance {
          from { opacity: 0; transform: translateY(25px) scale(.85) rotate(-12deg); }
          to { opacity: 1; transform: translateY(0) scale(1) rotate(-4deg); }
        }

        @keyframes logoFloat {
          0%, 100% { translate: 0 0; }
          50% { translate: 0 -7px; }
        }

        @keyframes shine {
          0%, 30% { transform: translateX(-100%); }
          65%, 100% { transform: translateX(100%); }
        }

        @keyframes cardEntrance {
          from { opacity: 0; transform: translateY(25px) scale(.97); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        @keyframes beamMove {
          0%, 100% { transform: translate(-12%, 0) rotate(-12deg); opacity: .15; }
          50% { transform: translate(12%, -10%) rotate(-12deg); opacity: .7; }
        }

        @keyframes dotPulse {
          0%, 100% { opacity: .5; }
          50% { opacity: 1; box-shadow: 0 0 18px 5px rgba(82,190,255,.3); }
        }

        @keyframes revealUp {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* Laptop and short screens */
        @media (min-width: 1024px) and (max-height: 800px) {
          .login-header {
            height: 62px;
            min-height: 62px;
          }

          .login-main {
            padding-top: 4px;
            padding-bottom: 8px;
          }

          .login-heading { margin-bottom: 14px; }
          .login-heading h2 { font-size: 27px; }
          .login-heading p { margin-top: 7px; }
          .login-stage { margin-top: 8px; }
          .login-security-footer { margin-top: 12px; padding-top: 10px; }
          .login-footer { margin-top: 8px; }
        }

        @media (min-width: 1024px) and (max-height: 680px) {
          .login-showcase { transform: scale(.88); }
          .login-card-content { padding: 16px 22px; }
          .login-heading { margin-bottom: 10px; }
          .login-heading h2 { font-size: 24px; }
          .login-security-footer { margin-top: 9px; padding-top: 8px; }
          .login-security-footer .security-icon { width: 34px; height: 34px; }
        }

        /* Tablet and mobile */
        @media (max-width: 1023px) {
          .login-header {
            height: 66px;
            min-height: 66px;
            padding-top: 0;
            padding-bottom: 0;
          }

          .login-main {
            padding: 10px 20px 18px;
          }

          .login-layout {
            display: flex;
            justify-content: center;
          }

          .login-showcase { display: none; }

          .login-login-section {
            width: 100%;
            max-width: 490px;
          }

          .login-mobile-brand { margin-bottom: 18px; }
        }

        @media (max-width: 640px) {
          .login-header {
            height: 54px;
            min-height: 54px;
            padding-left: 16px;
            padding-right: 16px;
          }

          .login-main {
            padding: 8px 15px 14px;
          }

          .login-login-section { max-width: 430px; }

          .login-mobile-brand { margin-bottom: 14px; }

          .login-card-content { padding: 20px; }
          .login-heading { margin-bottom: 20px; }
          .login-heading h2 { font-size: 27px; }
          .login-heading p { line-height: 1.8; }
          .login-security-footer { margin-top: 18px; padding-top: 14px; }
          .login-footer { margin-top: 12px; }
        }

        /* Very short mobile screens */
        @media (max-height: 700px) and (max-width: 1023px) {
          .login-header {
            height: 48px;
            min-height: 48px;
          }

          .login-main { padding-top: 4px; padding-bottom: 8px; }
          .login-mobile-brand { margin-bottom: 8px; }
          .login-mobile-brand img { width: 38px; height: 38px; }
          .login-card-content { padding: 15px 18px; }
          .login-heading { margin-bottom: 12px; }
          .login-heading h2 { font-size: 24px; }
          .login-heading p { margin-top: 5px; }
          .login-security-footer { margin-top: 10px; padding-top: 9px; }
          .login-footer { margin-top: 7px; }
        }

        @media (max-height: 580px) and (max-width: 1023px) {
          .login-mobile-brand { display: none; }
          .login-card-content { padding: 12px 16px; }
          .login-heading { margin-bottom: 8px; }
          .login-heading h2 { font-size: 22px; }
          .login-security-footer { margin-top: 8px; padding-top: 7px; }
          .login-footer { margin-top: 5px; }
        }

        @media (prefers-reduced-motion: reduce) {
          .sajjel-login *,
          .sajjel-login *::before,
          .sajjel-login *::after {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>

      {/* Background */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_12%_20%,#0c4a91_0%,transparent_42%),radial-gradient(ellipse_at_85%_85%,#073d7d_0%,transparent_40%)]" />

        <div className="login-glow absolute -left-[250px] -top-[300px] h-[800px] w-[800px] rounded-full bg-[#0879E9]/20 blur-[130px]" />

        <div className="login-glow-two absolute -bottom-[400px] right-[10%] h-[800px] w-[800px] rounded-full bg-[#0879E9]/20 blur-[150px]" />

        <div className="login-grid absolute inset-0 opacity-60" />

        <div className="login-beam absolute -left-[20%] top-[30%] h-[2px] w-[140%] bg-gradient-to-r from-transparent via-[#50BFFF]/30 to-transparent blur-[1px]" />

        <div className="login-orbit absolute -left-[330px] -top-[300px] h-[850px] w-[850px] rounded-full border border-white/[0.045]">
          <div className="absolute right-[15%] top-[18%] h-2 w-2 rounded-full bg-[#75D5FF] shadow-[0_0_20px_5px_rgba(80,190,255,.5)]" />
        </div>

        <div className="login-orbit-reverse absolute -left-[210px] -top-[190px] h-[620px] w-[620px] rounded-full border border-[#5AB8FF]/[0.08]" />

        <div className="absolute -bottom-[350px] right-[15%] h-[750px] w-[750px] rounded-full border border-white/[0.045]" />

        <div className="login-dot absolute left-[12%] top-[25%] h-1.5 w-1.5 rounded-full bg-[#73D5FF]" />
        <div className="login-dot absolute left-[42%] top-[72%] h-1 w-1 rounded-full bg-white" />
        <div className="login-dot absolute right-[12%] top-[18%] h-1.5 w-1.5 rounded-full bg-[#73D5FF]" />
        <div className="login-dot absolute right-[38%] bottom-[15%] h-1 w-1 rounded-full bg-white" />
      </div>

      {/* Header */}
      <header className="login-header relative z-20 mx-auto flex w-full max-w-[1700px] items-center justify-between px-5 sm:px-10 lg:px-16">
        <div className="login-reveal">
          <BrandLogo />
        </div>

        <div className="login-reveal login-delay-1 hidden items-center gap-3 rounded-full border border-white/10 bg-white/[0.055] px-5 py-3 backdrop-blur-xl sm:flex">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-40" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>

          <span className="text-[11px] font-semibold text-[#C7DDF6]">
            البوابة الإدارية لمنصة سجلك
          </span>

          <ShieldCheck size={16} className="text-[#75C8FF]" />
        </div>
      </header>

      {/* Main */}
      <div className="login-main relative z-10 w-full">
        <div className="login-layout">

          {/* Brand showcase */}
          <section className="login-showcase">
            <div className="login-showcase-inner relative">

              <div className="login-glow absolute left-1/2 top-[40%] h-[430px] w-[430px] -translate-x-1/2 rounded-full bg-[#0A83E9]/15 blur-[100px]" />

              <div className="login-reveal relative z-10">
                <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-[#7BCFFF]/20 bg-[#1684DF]/10 px-4 py-2 backdrop-blur-xl">
                  <Sparkles size={15} className="text-[#76D1FF]" />
                  <span className="text-[11px] font-bold tracking-[2px] text-[#C0E5FF]">
                    SAJJEL DIGITAL PLATFORM
                  </span>
                </div>

                <h1 className="text-[clamp(34px,4vw,52px)] font-black leading-[1.35]">
                  إدارة رقمية
                  <span className="block bg-gradient-to-l from-white via-[#8CD8FF] to-[#2389EB] bg-clip-text text-transparent">
                    بمستوى جديد.
                  </span>
                </h1>

                <p className="mt-3 max-w-[450px] text-[14px] font-medium leading-8 text-[#B9D0ED]">
                  بيئة إدارية موحدة لإدارة الشكاوى ومتابعة
                  الإجراءات، ضمن تجربة رقمية أكثر تنظيماً
                  ووضوحاً.
                </p>
              </div>

              {/* App icon stage */}
              <div className="login-stage relative mx-auto flex w-full max-w-[440px] items-center justify-center">

                <div className="login-orbit login-stage-outer absolute rounded-full border border-dashed border-[#65C6FF]/20">
                  <div className="absolute left-[48%] top-[-5px] h-2.5 w-2.5 rounded-full bg-[#75D5FF] shadow-[0_0_20px_5px_rgba(80,190,255,.5)]" />
                </div>

                <div className="login-orbit-reverse login-stage-inner absolute rounded-full border border-white/[0.09]" />

                <div className="absolute h-[190px] w-[190px] rounded-full bg-[#1688ED]/20 blur-[65px]" />

                <div className="absolute h-[220px] w-[220px] rounded-full border border-white/[0.08] bg-gradient-to-br from-white/[0.06] to-transparent shadow-[0_0_90px_rgba(0,116,255,.12)]" />

                <div className="login-logo group relative z-10 rounded-[35px] border border-white/25 bg-gradient-to-br from-white/25 via-white/10 to-white/[0.04] p-2.5 shadow-[0_35px_100px_rgba(0,0,0,.45)] backdrop-blur-2xl">
                  <div className="relative overflow-hidden rounded-[27px]">
                    <img
                      src="/images/sajjel-app-icon.webp"
                      alt="تطبيق سجلك"
                      draggable={false}
                      className="login-app-icon rounded-[27px] object-cover shadow-2xl"
                    />
                    <div className="login-logo-shine" />
                  </div>
                </div>

                <div className="login-float absolute -right-1 bottom-[15px] z-20 flex items-center gap-3 rounded-2xl border border-white/15 bg-[#103C70]/90 px-3 py-2.5 shadow-[0_20px_50px_rgba(0,0,0,.3)] backdrop-blur-2xl">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#168FEA] to-[#0756AD]">
                    <ShieldCheck size={19} />
                  </div>

                  <div>
                    <p className="text-xs font-bold text-white">منصة سجلك</p>
                    <p className="mt-1 text-[10px] text-[#A9C9E9]">النظام الإداري</p>
                  </div>

                  <CheckCircle2 size={15} className="text-[#67DDB2]" />
                </div>

                <div className="login-float-delayed absolute -left-1 top-[15px] z-20 flex h-[48px] w-[48px] items-center justify-center rounded-2xl border border-white/15 bg-white/[0.09] text-[#83D5FF] shadow-xl backdrop-blur-2xl">
                  <Fingerprint size={24} />
                </div>

                <div className="login-float absolute -left-6 bottom-[45px] flex h-[38px] w-[38px] items-center justify-center rounded-xl border border-white/10 bg-[#0B3970]/90 text-[#8BD5FF] backdrop-blur-xl">
                  <ScanLine size={18} />
                </div>
              </div>

              {/* Features */}
              <div className="login-reveal login-delay-3 relative mt-1 grid grid-cols-3 gap-2 border-t border-white/10 pt-4">
                {[
                  { icon: ShieldCheck, title: 'حماية وموثوقية', desc: 'وصول آمن' },
                  { icon: CheckCircle2, title: 'متابعة دقيقة', desc: 'إدارة منظمة' },
                  { icon: Activity, title: 'نظام متكامل', desc: 'تجربة رقمية' },
                ].map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="group flex items-center gap-2 rounded-xl p-2 transition-all duration-300 hover:bg-white/[0.06]">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-[#82D1FF]">
                      <Icon size={17} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-[10px] font-bold text-white">{title}</p>
                      <p className="mt-1 text-[9px] text-[#9DB8D8]">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-3 text-center text-[10px] font-medium text-[#91AAC8]">
                سجلك .. شكايتك تتابعها بسهولة
              </p>
            </div>
          </section>

          {/* Login section */}
          <section className="login-login-section relative mx-auto w-full">

            {/* Mobile brand */}
            <div className="login-mobile-brand login-reveal flex items-center justify-between lg:hidden">
              <div>
                <p className="text-2xl font-black text-white">سجلك</p>
                <p className="mt-1 text-[11px] text-[#A7C3E2]">البوابة الإدارية</p>
              </div>

              <div className="rounded-2xl border border-white/20 bg-white/10 p-1.5 shadow-xl backdrop-blur-xl">
                <img
                  src="/images/sajjel-app-icon.webp"
                  alt="تطبيق سجلك"
                  className="h-12 w-12 rounded-xl object-cover"
                />
              </div>
            </div>

            <div className="login-glow absolute -inset-5 rounded-[45px] bg-[#2389EB]/15 blur-[45px]" />

            {/* Login card */}
            <div className="login-card relative overflow-hidden rounded-[26px] border border-white/80 bg-white text-[#092E61] shadow-[0_40px_120px_rgba(0,0,0,.35)] sm:rounded-[32px]">

              <div className="relative h-[4px] overflow-hidden bg-[#E8F2FC]">
                <div className="absolute inset-y-0 left-0 w-[60%] bg-gradient-to-r from-[#6BCBFF] via-[#1674CC] to-[#063B80]" />
              </div>

              <div className="login-card-glow pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#DCEEFF]/70 opacity-70 blur-[70px]" />

              <div className="login-card-content relative">

                {/* Heading */}
                <div className="login-heading login-reveal flex items-start justify-between">
                  <div>
                    <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#DCEBFA] bg-[#F0F7FF] px-3 py-1.5">
                      <span className="login-dot h-1.5 w-1.5 rounded-full bg-[#1688ED]" />
                      <span className="text-[10px] font-bold text-[#1763A9]">
                        مساحة الإدارة
                      </span>
                    </div>

                    <h2 className="text-[29px] font-black tracking-tight text-[#092E61] sm:text-[32px]">
                      أهلاً بك مجدداً
                    </h2>

                    <p className="mt-2 text-[12px] font-medium leading-6 text-[#8291A5] sm:text-[13px]">
                      سجل دخولك للوصول إلى لوحة التحكم الإدارية.
                    </p>
                  </div>

                  <div className="login-float hidden h-[48px] w-[48px] shrink-0 items-center justify-center rounded-[16px] border border-[#DCEBFA] bg-gradient-to-br from-white to-[#EAF4FF] text-[#1263AE] shadow-sm sm:flex">
                    <LockKeyhole size={22} strokeWidth={1.7} />
                  </div>
                </div>

                {/* Form */}
                <div className="login-reveal login-delay-2 relative z-10 login-form-premium">
                  <LoginForm />
                </div>

                {/* Security footer */}
                <div className="login-security-footer login-reveal login-delay-3 flex items-center gap-3 border-t border-[#EAF0F7]">
                  <div className="security-icon flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#DCEBFA] bg-[#F0F7FF] text-[#1768B5]">
                    <ShieldCheck size={19} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-[11px] font-bold text-[#244B78]">
                      حماية الوصول الإداري
                    </p>
                    <p className="mt-1 text-[10px] leading-5 text-[#95A3B5]">
                      الوصول مخصص للحسابات الإدارية المصرح لها.
                    </p>
                  </div>

                  <div className="mr-auto flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F0F7FF] text-[#1674CC]">
                    <ArrowUpLeft size={15} />
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <footer className="login-footer login-reveal login-delay-3 flex items-center justify-between px-2">
              <p className="text-[11px] font-semibold text-white/65">
                نظام الإدارة - سجلك
              </p>

              <p className="text-[10px] font-medium tracking-wider text-white/40">
                © {new Date().getFullYear()} SAJJEL
              </p>
            </footer>
          </section>
        </div>
      </div>
    </main>
  );
}
