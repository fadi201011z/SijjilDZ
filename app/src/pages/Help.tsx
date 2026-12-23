
import { useState } from "react";
import {
  ArrowRight,
  FilePlus2,
  SearchCheck,
  ChevronDown,
  Phone,
  Mail,
  MessageCircle,
  Send,
  ShieldCheck,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { routes } from "../constants/routes";

const faqs = [
  {
    question: "كيف يمكنني تقديم شكوى؟",
    answer:
      "اضغط على تقديم شكوى واتبع الخطوات الموضحة لإدخال المعلومات المطلوبة وإرسال شكواك.",
  },
  {
    question: "كيف أتابع حالة شكواي؟",
    answer:
      "انتقل إلى متابعة شكوى وأدخل رقم الشكوى أو رمز التتبع للاطلاع على آخر المستجدات.",
  },
  {
    question: "أين أجد رقم التتبع الخاص بشكواي؟",
    answer:
      "ستجد رقم التتبع في تأكيد إرسال الشكوى بعد إتمام عملية التقديم.",
  },
  {
    question: "كيف أعرف إذا تمت معالجة شكواي؟",
    answer:
      "يمكنك الاطلاع على مراحل معالجة الشكوى وآخر تحديثاتها من صفحة متابعة الشكوى.",
  },
  {
    question: "هل يمكنني تقديم أكثر من شكوى؟",
    answer:
      "يمكنك تقديم شكوى جديدة لكل موضوع، مع الاحتفاظ برقم التتبع الخاص بكل شكوى.",
  },
];

export function Help() {
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq((current) => (current === index ? null : index));
  };

  return (
    <main
      dir="rtl"
      className="min-h-screen w-full bg-[#F5F8FC] font-[Tajawal] text-slate-800"
    >
      <div className="mx-auto min-h-screen w-full max-w-[480px] overflow-hidden bg-white">

        {/* Header */}
        <header className="flex items-center justify-between border-b border-slate-100 px-5 pb-4 pt-[calc(24px+env(safe-area-inset-top))]">
          <button
            type="button"
            onClick={() => navigate(routes.home)}
            aria-label="العودة إلى الصفحة الرئيسية"
            className="group flex h-11 w-11 items-center justify-center rounded-2xl border border-white/85 bg-white/70 text-[#0756AD] shadow-[0_8px_20px_rgba(7,86,173,0.10)] backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 active:scale-95"
          >
            <Send size={19} strokeWidth={2} className="transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>

          <h1 className="text-lg font-bold text-slate-900">
            المساعدة والدعم
          </h1>

          <div className="h-10 w-10" aria-hidden="true" />
        </header>

        {/* Welcome */}
        <section className="px-5 pb-6 pt-7">
          <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#0756B8] to-[#0878D8] p-6 text-white">
            <div className="pointer-events-none absolute -left-10 -top-10 h-32 w-32 rounded-full bg-white/10" />
            <div className="pointer-events-none absolute -bottom-14 right-20 h-36 w-36 rounded-full bg-white/10" />

            <div className="relative z-10">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
                <MessageCircle size={25} />
              </div>

              <h2 className="mb-2 text-2xl font-extrabold">
                كيف يمكننا مساعدتك؟
              </h2>

              <p className="max-w-[290px] text-sm leading-7 text-blue-50">
                نحن هنا لمساعدتك. اختر الخدمة التي تحتاجها أو تصفح
                الأسئلة الشائعة.
              </p>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="px-5 pb-7">
          <div className="mb-4">
            <h2 className="text-lg font-extrabold text-slate-900">
              ماذا تريد أن تفعل؟
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              اختر الخدمة المناسبة لك
            </p>
          </div>

          <div className="space-y-3">
            <button
              type="button"
              onClick={() => navigate(routes.newComplaint)}
              className="group flex w-full items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 text-right shadow-sm transition active:scale-[0.98] active:bg-slate-50"
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-[#0866C6]">
                <FilePlus2 size={27} strokeWidth={1.8} />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="text-base font-bold text-slate-900">
                  تقديم شكوى
                </h3>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  ابدأ بتقديم شكوى جديدة بكل سهولة
                </p>
              </div>

              <ArrowRight
                size={19}
                className="shrink-0 text-slate-400 transition-transform group-active:-translate-x-1"
              />
            </button>

            <button
              type="button"
              onClick={() => navigate(routes.trackComplaint)}
              className="group flex w-full items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 text-right shadow-sm transition active:scale-[0.98] active:bg-slate-50"
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                <SearchCheck size={27} strokeWidth={1.8} />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="text-base font-bold text-slate-900">
                  متابعة شكوى
                </h3>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  تحقق من حالة شكواك وآخر التحديثات
                </p>
              </div>

              <ArrowRight
                size={19}
                className="shrink-0 text-slate-400 transition-transform group-active:-translate-x-1"
              />
            </button>
          </div>
        </section>

        {/* FAQ */}
        <section className="border-t border-slate-100 px-5 py-7">
          <div className="mb-5">
            <h2 className="text-lg font-extrabold text-slate-900">
              الأسئلة الشائعة
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              إجابات عن أكثر الأسئلة التي قد تحتاجها
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;

              return (
                <div
                  key={faq.question}
                  className={`overflow-hidden rounded-2xl border transition-colors ${
                    isOpen
                      ? "border-blue-200 bg-blue-50/40"
                      : "border-slate-200 bg-white"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    className="flex w-full items-center justify-between gap-3 p-4 text-right"
                  >
                    <span className="text-sm font-bold leading-6 text-slate-800">
                      {faq.question}
                    </span>

                    <ChevronDown
                      size={19}
                      className={`shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-blue-600" : "text-slate-400"
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={`faq-answer-${index}`}
                      className="border-t border-blue-100 px-4 pb-4 pt-3"
                    >
                      <p className="text-sm leading-7 text-slate-600">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Contact */}
        <section className="border-t border-slate-100 bg-slate-50 px-5 py-7">
          <div className="mb-5 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
              <MessageCircle size={24} />
            </div>

            <h2 className="text-lg font-extrabold text-slate-900">
              هل تحتاج إلى مساعدة إضافية؟
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              فريق الدعم جاهز لمساعدتك والإجابة عن استفساراتك.
            </p>
          </div>

          <div className="space-y-3">
            <a
              href="tel:+213210000000"
              className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition active:bg-slate-50"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <Phone size={21} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-xs text-slate-500">اتصل بنا</p>
                <p
                  dir="ltr"
                  className="mt-1 text-right text-sm font-bold text-slate-800"
                >
                  00 213 21 00 00 00
                </p>
              </div>

              <ArrowRight size={18} className="text-slate-400" />
            </a>

            <a
              href="mailto:support@sijilak.dz"
              className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition active:bg-slate-50"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Mail size={21} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-xs text-slate-500">
                  راسلنا عبر البريد الإلكتروني
                </p>
                <p
                  dir="ltr"
                  className="mt-1 break-all text-right text-sm font-bold text-slate-800"
                >
                  support@sijilak.dz
                </p>
              </div>

              <ArrowRight size={18} className="text-slate-400" />
            </a>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-slate-100 px-5 py-5 text-center">
          <div className="mb-2 flex items-center justify-center gap-2 text-blue-700">
            <ShieldCheck size={18} />
            <span className="text-sm font-extrabold">سجّل</span>
          </div>

          <p className="text-xs leading-6 text-slate-400">
            بوابتك الرقمية لتقديم ومتابعة الشكاوى
          </p>

          <p className="mt-1 text-[11px] text-slate-400">
            جميع الحقوق محفوظة © {new Date().getFullYear()}
          </p>
        </footer>
      </div>
    </main>
  );
}
