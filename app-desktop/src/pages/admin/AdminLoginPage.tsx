import {
  ShieldCheck,
  LockKeyhole,
  Sparkles,
  BadgeCheck,
} from 'lucide-react';

import { LoginForm } from '../../components/auth/LoginForm';

export function AdminLoginPage() {
  return (
    <main dir="rtl" className="sajjel-login relative min-h-[100dvh] w-full overflow-hidden bg-[#06152B] text-white lg:h-[100dvh]">
      <style>{`
        .sajjel-login { --b:#1a7af2; --c:#7fd7ff; }
        .lg-mesh {
          background:
            radial-gradient(ellipse 65% 55% at 12% 18%, rgba(26,122,242,.40) 0%, transparent 62%),
            radial-gradient(ellipse 45% 45% at 84% 76%, rgba(14,86,184,.34) 0%, transparent 60%),
            radial-gradient(ellipse 35% 28% at 72% 12%, rgba(127,215,255,.13) 0%, transparent 60%),
            radial-gradient(ellipse 30% 25% at 30% 80%, rgba(40,140,255,.10) 0%, transparent 60%),
            linear-gradient(180deg, #051225 0%, #0a2245 48%, #071a33 100%);
        }
        .lg-grid {
          background-image:
            linear-gradient(rgba(255,255,255,.032) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.032) 1px, transparent 1px);
          background-size: 56px 56px;
          mask-image: radial-gradient(ellipse 75% 75% at 32% 42%, black 25%, transparent 100%);
        }
        .lg-noise {
          opacity: .035;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
        }
        .lg-orb { animation: lgOrb 16s ease-in-out infinite alternate; }
        .lg-orb2 { animation: lgOrb 20s ease-in-out infinite alternate-reverse; }
        .lg-orb3 { animation: lgOrb 22s ease-in-out 2s infinite alternate; }
        .lg-float-slow { animation: lgFloat 7s ease-in-out infinite; }
        .lg-rise { animation: lgRise .9s cubic-bezier(.16,1,.3,1) both; }
        .lg-rise-d1 { animation-delay: .08s; }
        .lg-rise-d2 { animation-delay: .2s; }
        .lg-rise-d3 { animation-delay: .34s; }
        .lg-shine { position:relative; overflow:hidden; }
        .lg-shine::after{
          content:''; position:absolute; inset:-40% -60%;
          background:linear-gradient(115deg, transparent 42%, rgba(255,255,255,.22) 50%, transparent 58%);
          transform:translateX(-120%); animation: lgShine 7s ease-in-out 1.8s infinite;
        }
        .lg-beam {
          background: linear-gradient(90deg, transparent, rgba(120,200,255,.09), rgba(120,200,255,.02), transparent);
          transform: skewY(-12deg);
          animation: lgBeam 16s ease-in-out infinite;
        }
        .lg-beam2 {
          background: linear-gradient(90deg, transparent, rgba(60,150,255,.07), transparent);
          transform: skewY(-12deg);
          animation: lgBeam 20s ease-in-out 5s infinite reverse;
        }
        .lg-particle { animation: lgParticle 11s ease-in-out infinite; }
        .lg-particle2 { animation: lgParticle 14s ease-in-out 3s infinite reverse; }
        .lg-ring { position:absolute; left:28%; top:48%; margin-left:-360px; margin-top:-360px; width:720px; height:720px; border-radius:9999px; border:1px solid rgba(255,255,255,.045); animation: lgSpin 56s linear infinite; }
        .lg-ring-rev { position:absolute; left:28%; top:48%; margin-left:-240px; margin-top:-240px; width:480px; height:480px; border-radius:9999px; border:1px solid rgba(127,208,255,.07); animation: lgSpin 72s linear infinite reverse; }
        .lg-card {
          box-shadow:
            0 30px 90px rgba(0,0,0,.35),
            0 1px 0 rgba(255,255,255,.95) inset,
            0 0 0 1px rgba(255,255,255,.5);
        }
        .lg-card-glow { animation: lgCardGlow 7s ease-in-out infinite alternate; }

        /* Trust badge */
        .lg-trust {
          animation: lgTrustFloat 7s ease-in-out infinite;
          box-shadow: 0 14px 34px rgba(0,0,0,.26), 0 0 0 1px rgba(125,215,255,.10), 0 0 24px rgba(26,122,242,.08);
        }
        .lg-trust::before {
          content:'';
          position:absolute; inset:-1px; border-radius:16px; padding:1px;
          background: linear-gradient(135deg, rgba(125,215,255,.42), rgba(255,255,255,.06) 35%, rgba(26,122,242,.30) 70%, rgba(125,215,255,.14));
          -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
          -webkit-mask-composite: xor; mask-composite: exclude;
          pointer-events:none;
          opacity:.9;
        }
        .lg-trust-sheen { position:absolute; inset:0; border-radius:16px; overflow:hidden; pointer-events:none; }
        .lg-trust-sheen::after{
          content:''; position:absolute; top:-20%; bottom:-20%; left:-40%; width:45%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,.10), transparent);
          transform: skewX(-18deg) translateX(-220%);
          animation: lgTrustSheen 6s ease-in-out infinite;
        }
        .lg-trust-icon {
          background: linear-gradient(180deg, #2A93F5 0%, #0E63BE 100%);
          box-shadow: 0 8px 18px rgba(26,122,242,.34), inset 0 1px 0 rgba(255,255,255,.35);
        }
        .lg-trust-dot { animation: lgDot 2.4s ease-in-out infinite; }
        .lg-line-glow { animation: lgLineGlow 5s ease-in-out infinite alternate; }

        @keyframes lgOrb { 0%{transform:translate3d(0,0,0) scale(1)} 100%{transform:translate3d(28px,-20px,0) scale(1.07)} }
        @keyframes lgFloat { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        @keyframes lgRise { from{opacity:0; transform:translateY(14px)} to{opacity:1; transform:translateY(0)} }
        @keyframes lgShine { 0%,35%{transform:translateX(-120%)} 70%,100%{transform:translateX(120%)} }
        @keyframes lgBeam { 0%,100%{transform:skewY(-12deg) translateX(-12%); opacity:0} 20%{opacity:1} 50%{transform:skewY(-12deg) translateX(12%); opacity:.85} 80%{opacity:1} }
        @keyframes lgParticle { 0%,100%{transform:translate3d(0,0,0); opacity:.30} 50%{transform:translate3d(10px,-16px,0); opacity:.75} }
        @keyframes lgSpin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @keyframes lgCardGlow { 0%{opacity:.40; transform:scale(1)} 100%{opacity:.80; transform:scale(1.06)} }
        @keyframes lgTrustFloat { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-5px)} }
        @keyframes lgTrustSheen { 0%,30%{transform:skewX(-18deg) translateX(-220%)} 65%,100%{transform:skewX(-18deg) translateX(320%)} }
        @keyframes lgDot { 0%,100%{transform:scale(1); opacity:.75; box-shadow:0 0 0 0 rgba(52,211,153,.0)} 50%{transform:scale(1.3); opacity:1; box-shadow:0 0 0 5px rgba(52,211,153,.14)} }
        @keyframes lgLineGlow { 0%{opacity:.30} 100%{opacity:.80} }

        @media (max-height: 860px) and (min-width: 1024px) {
          .lg-visual { margin-top: 4px !important; padding-top: 2px !important; padding-bottom: 2px !important; }
          .lg-hero-title { margin-top: 10px !important; font-size: 40px !important; line-height: 1.18 !important; }
          .lg-hero-desc { margin-top: 8px !important; line-height: 1.75 !important; }
          .lg-divider { margin-top: 10px !important; padding-top: 10px !important; }
          .lg-card-pad { padding: 20px 24px !important; }
          .lg-card-head { margin-bottom: 14px !important; }
          .lg-card-head h2 { margin-top: 10px !important; font-size: 30px !important; }
          .lg-card-sec { margin-top: 14px !important; padding-top: 10px !important; padding-bottom: 10px !important; }
          .lg-copyright { margin-top: 10px !important; }
        }
        @media (max-height: 760px) and (min-width: 1024px) {
          .lg-visual { display: none !important; }
          .lg-divider { margin-top: 14px !important; }
          .lg-hero-title { font-size: 36px !important; }
          .lg-card-pad { padding: 18px 22px !important; }
        }

        @media (prefers-reduced-motion: reduce){
          .lg-orb,.lg-orb2,.lg-orb3,.lg-float-slow,.lg-rise,.lg-shine::after,.lg-beam,.lg-beam2,.lg-particle,.lg-particle2,.lg-ring,.lg-ring-rev,.lg-card-glow,.lg-trust,.lg-trust-sheen::after,.lg-trust-dot,.lg-line-glow{animation:none !important; opacity:1 !important; transform:none !important;}
          .lg-rise{opacity:1 !important;}
        }
      `}</style>

      {/* Background layers */}
      <div className="lg-mesh pointer-events-none absolute inset-0" />
      <div className="lg-grid pointer-events-none absolute inset-0" />
      <div className="lg-noise pointer-events-none absolute inset-0 mix-blend-overlay" />

      {/* Ambient glows */}
      <div className="lg-orb pointer-events-none absolute -top-36 -right-28 h-[460px] w-[460px] rounded-full bg-[#2B8CFF]/20 blur-[110px]" />
      <div className="lg-orb2 pointer-events-none absolute -bottom-36 -left-28 h-[500px] w-[500px] rounded-full bg-[#1668D8]/18 blur-[120px]" />
      <div className="lg-orb3 pointer-events-none absolute top-[35%] left-[45%] h-[320px] w-[320px] -translate-x-1/2 rounded-full bg-[#5BC8FF]/10 blur-[90px]" />

      {/* Light beams */}
      <div className="lg-beam pointer-events-none absolute -left-[10%] top-[18%] h-[180px] w-[120%]" />
      <div className="lg-beam2 pointer-events-none absolute -left-[10%] top-[62%] h-[140px] w-[120%]" />

      {/* Orbital rings */}
      <div className="lg-ring pointer-events-none">
        <span className="absolute left-[12%] top-[14%] h-1.5 w-1.5 rounded-full bg-[#7DD7FF]/70 shadow-[0_0_12px_3px_rgba(125,215,255,.35)]" />
      </div>
      <div className="lg-ring-rev pointer-events-none">
        <span className="absolute right-[10%] bottom-[18%] h-1 w-1 rounded-full bg-white/60" />
      </div>

      {/* Floating particles */}
      <div className="pointer-events-none absolute inset-0">
        <span className="lg-particle absolute right-[18%] top-[16%] h-1.5 w-1.5 rounded-full bg-[#7DD7FF]/70" />
        <span className="lg-particle2 absolute right-[42%] top-[28%] h-1 w-1 rounded-full bg-white/50" />
        <span className="lg-particle absolute left-[10%] top-[72%] h-1.5 w-1.5 rounded-full bg-[#7DD7FF]/50" />
        <span className="lg-particle2 absolute right-[8%] bottom-[22%] h-1 w-1 rounded-full bg-white/40" />
        <span className="lg-particle absolute left-[46%] top-[12%] h-1 w-1 rounded-full bg-[#AEE6FF]/60" />
        <span className="lg-particle2 absolute left-[22%] top-[38%] h-[3px] w-[3px] rounded-full bg-[#6CCBFF]/40" />
      </div>

      {/* Soft corner accents */}
      <div className="pointer-events-none absolute top-0 left-0 h-40 w-40 bg-[radial-gradient(circle_at_top_left,rgba(125,215,255,.12),transparent_70%)]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-56 w-56 bg-[radial-gradient(circle_at_bottom_right,rgba(26,122,242,.16),transparent_70%)]" />

      <div className="relative z-10 mx-auto flex h-full min-h-[100dvh] w-full max-w-[1280px] flex-col px-5 py-4 sm:px-8 lg:min-h-0 lg:px-10 lg:py-4">
        {/* Top bar */}
        <header className="lg-rise lg-rise-d1 flex shrink-0 items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="lg-shine flex h-10 w-10 items-center justify-center overflow-hidden rounded-[13px] bg-white/10 ring-1 ring-white/20 shadow-[0_8px_24px_rgba(0,0,0,.25)] backdrop-blur sm:h-11 sm:w-11 sm:rounded-[14px]">
              <img src="/brand-mark.png" alt="سجلك" className="h-full w-full object-cover" />
            </div>
            <div>
              <p className="text-[20px] font-extrabold leading-none tracking-tight text-white sm:text-[22px]">سجلك</p>
              <p className="mt-1 text-[9px] font-semibold tracking-[0.18em] text-[#9FC5EA] sm:text-[10px]">SIJJILDZ</p>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="grid min-h-0 flex-1 items-center gap-5 py-2 lg:grid-cols-[1.05fr_.95fr] lg:gap-10 lg:py-1">
          {/* Hero / brand side */}
          <section className="mx-auto flex min-h-0 w-full max-w-[560px] flex-col justify-center lg:mx-0 lg:max-w-none">
            <div className="lg-rise lg-rise-d1">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#7FD0FF]/20 bg-[#1a7af2]/10 px-4 py-2 shadow-[0_8px_24px_rgba(0,0,0,.12)] backdrop-blur">
                <Sparkles size={14} className="text-[#7DD7FF]" />
                <span className="text-[11px] font-bold tracking-[0.14em] text-[#C9E8FF]">منصة الشكاوى الرقمية</span>
              </div>

              <h1 className="lg-hero-title mt-4 text-[32px] font-black leading-[1.2] text-white sm:text-[42px] lg:text-[46px]">
                إدارة الشكاوى
                <span className="mt-1 block bg-gradient-to-l from-[#AEE6FF] via-[#6CCBFF] to-[#2F93F5] bg-clip-text text-transparent">
                  بثقة واحترافية.
                </span>
              </h1>

              <p className="lg-hero-desc mt-3 max-w-[470px] text-[13px] font-medium leading-7 text-[#B8D0E8] sm:text-[14px]">
                سجّل دخولك للوصول إلى لوحة التحكم، متابعة الشكاوى، وإدارة رموز QR
                والموظفين ضمن بيئة آمنة وواضحة.
              </p>
            </div>

            {/* Visual mark */}
            <div className="lg-visual lg-rise lg-rise-d2 relative mt-4 hidden sm:block">
              <div className="relative mx-auto flex max-w-[420px] flex-col items-center justify-center py-1">
                {/* Trusted platform badge - placed above logo so it never overlaps */}
                <div className="lg-trust relative z-20 mb-3 flex items-center gap-2.5 self-end rounded-[16px] border border-white/10 bg-[linear-gradient(135deg,rgba(16,46,87,0.94)_0%,rgba(10,38,74,0.90)_100%)] px-3 py-2 backdrop-blur-xl">
                  <div className="lg-trust-sheen" />
                  <div className="lg-trust-icon relative flex h-9 w-9 shrink-0 items-center justify-center rounded-[11px] text-white">
                    <BadgeCheck size={18} strokeWidth={1.9} />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-[12px] font-extrabold tracking-tight text-white">منصة موثوقة</p>
                      <span className="lg-trust-dot h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    </div>
                    <p className="mt-0.5 text-[10px] font-medium text-[#A9C7E3]">للإدارة والمتابعة</p>
                  </div>
                </div>

                <div className="relative flex items-center justify-center">
                  <div className="absolute h-[210px] w-[210px] rounded-full bg-[#1a7af2]/16 blur-[65px]" />
                  <div className="absolute h-[210px] w-[210px] rounded-full border border-white/[0.07]" />
                  <div className="absolute h-[158px] w-[158px] rounded-full border border-dashed border-[#7FD0FF]/20" />
                  <div className="absolute -top-2 left-10 h-16 w-16 rounded-full bg-[#7FD0FF]/10 blur-2xl" />
                  <div className="absolute -bottom-2 right-10 h-20 w-20 rounded-full bg-[#2F93F5]/10 blur-2xl" />

                  <div className="lg-float-slow lg-shine relative rounded-[28px] border border-white/20 bg-gradient-to-br from-white/16 to-white/[0.04] p-3 shadow-[0_25px_70px_rgba(0,0,0,.35)] backdrop-blur-xl">
                    <img
                      src="/brand-mark.png"
                      alt="شعار سجلك"
                      draggable={false}
                      className="h-[120px] w-[120px] rounded-[20px] object-cover sm:h-[128px] sm:w-[128px]"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="lg-divider lg-rise lg-rise-d3 mt-4 border-t border-white/10 pt-3">
              <div className="flex items-center gap-3 text-[#A9C3DD]">
                <span className="lg-line-glow h-px flex-1 bg-gradient-to-l from-[#7FD0FF]/50 to-transparent" />
                <span className="text-[11px] font-semibold tracking-[0.08em]">فضاء إداري آمن ومنظم</span>
                <span className="lg-line-glow h-px flex-1 bg-gradient-to-r from-[#7FD0FF]/50 to-transparent" />
              </div>
            </div>
          </section>

          {/* Login card */}
          <section className="lg-rise lg-rise-d2 mx-auto flex w-full max-w-[500px] items-center justify-center lg:mx-0 lg:justify-self-end">
            <div className="w-full">
              <div className="lg-card relative w-full overflow-hidden rounded-[26px] border border-[#DCEAF8] bg-[linear-gradient(180deg,#FFFFFF_0%,#FBFDFF_100%)] text-[#0A2E5C]">
                <div className="h-[4px] bg-gradient-to-l from-[#7FD7FF] via-[#1A7AF2] to-[#0A4F9C]" />
                <div className="lg-card-glow pointer-events-none absolute -top-24 -left-20 h-56 w-56 rounded-full bg-[#DCEEFF]/80 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-16 -right-16 h-44 w-44 rounded-full bg-[#EAF4FF] blur-2xl" />
                <div className="pointer-events-none absolute top-0 left-0 right-0 h-24 bg-[linear-gradient(180deg,#F7FBFF_0%,transparent_100%)]" />

                <div className="lg-card-pad relative p-6 sm:p-7">
                  <div className="lg-card-head mb-5 flex items-start justify-between gap-4">
                    <div>
                      <div className="inline-flex items-center gap-2 rounded-full border border-[#D7E8FA] bg-[linear-gradient(135deg,#F3F9FF_0%,#EDF5FF_100%)] px-3.5 py-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]">
                        <span className="relative flex h-2 w-2">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2F93F5] opacity-40" />
                          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#1A7AF2]" />
                        </span>
                        <span className="text-[11px] font-bold text-[#1A5FA8]">دخول آمن إلى لوحة الإدارة</span>
                      </div>
                      <h2 className="mt-3 text-[28px] font-black tracking-tight text-[#082C5C] sm:text-[32px]">
                        تسجيل الدخول
                      </h2>
                      <p className="mt-2 max-w-[320px] text-[13px] font-medium leading-6 text-[#6B829E]">
                        أدخل بيانات حسابك للمتابعة إلى لوحة التحكم وإدارة الشكاوى.
                      </p>
                    </div>
                    <div className="hidden h-[48px] w-[48px] shrink-0 items-center justify-center rounded-[16px] border border-[#D6E7F8] bg-[linear-gradient(180deg,#FFFFFF_0%,#EDF5FF_100%)] text-[#1A6FCF] shadow-[0_10px_24px_rgba(26,111,207,0.10),inset_0_1px_0_rgba(255,255,255,0.9)] sm:flex">
                      <LockKeyhole size={21} strokeWidth={1.8} />
                    </div>
                  </div>

                  <div className="mb-5 h-px bg-gradient-to-l from-transparent via-[#DCEAF8] to-transparent" />

                  <LoginForm />

                  <div className="lg-card-sec mt-5 flex items-center gap-3 rounded-[16px] border border-[#E3EDF8] bg-[linear-gradient(180deg,#F9FCFF_0%,#F3F8FE_100%)] px-4 py-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#1A6FCF] shadow-[0_4px_10px_rgba(15,40,70,0.05)] ring-1 ring-[#DCEAF8]">
                      <ShieldCheck size={17} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold text-[#1F4168]">اتصال محمي ومشفّر</p>
                      <p className="mt-0.5 text-[10px] leading-5 text-[#7E93AA]">بيانات الدخول تُعالج بسرية تامة داخل بيئة آمنة.</p>
                    </div>
                    <span className="mr-auto hidden h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_0_4px_rgba(52,211,153,0.12)] sm:block" aria-hidden="true" />
                  </div>
                </div>
              </div>

              <p className="lg-copyright mt-3 text-center text-[11px] font-medium text-white/50">
                © 2026 سجلك — جميع الحقوق محفوظة
              </p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
