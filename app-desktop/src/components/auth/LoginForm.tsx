import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Loader2, LogIn, ShieldCheck, ArrowLeft, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { routes } from '../../constants/routes';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { isValidEmail, loginAdmin } from '../../services/adminAuthService';
import { EmailInput } from './EmailInput';
import { PasswordInput } from './PasswordInput';

export function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const { signIn } = useAdminAuth();
  const navigate = useNavigate();
  const redirectTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (redirectTimer.current) clearTimeout(redirectTimer.current);
    };
  }, []);

  function handleEmailChange(value: string) {
    setEmail(value);
    setEmailError(null);
    setFormError(null);
  }

  function handlePasswordChange(value: string) {
    setPassword(value);
    setPasswordError(null);
    setFormError(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading || success) return;
    const normalizedEmail = email.trim();
    setEmailError(null);
    setPasswordError(null);
    setFormError(null);

    let hasFieldError = false;
    if (!normalizedEmail) {
      setEmailError('يرجى إدخال البريد الإلكتروني.');
      hasFieldError = true;
    } else if (!isValidEmail(normalizedEmail)) {
      setEmailError('صيغة البريد الإلكتروني غير صحيحة.');
      hasFieldError = true;
    }
    if (!password) {
      setPasswordError('يرجى إدخال كلمة المرور.');
      hasFieldError = true;
    }
    if (hasFieldError) return;

    setLoading(true);
    try {
      const user = await loginAdmin(normalizedEmail, password);
      setSuccess(true);
      signIn(user);
      redirectTimer.current = setTimeout(() => {
        navigate(routes.adminComplaints);
      }, 850);
    } catch (err) {
      if (err instanceof Error && err.message) setFormError(err.message);
      else setFormError('تعذر تسجيل الدخول حالياً. يرجى المحاولة مرة أخرى.');
    } finally {
      setLoading(false);
    }
  }

  const disabled = loading || success;

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full">
      <div className="space-y-5">
        <EmailInput value={email} onChange={handleEmailChange} error={emailError} disabled={disabled} />
        <PasswordInput value={password} onChange={handlePasswordChange} error={passwordError} disabled={disabled} />
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <label htmlFor="remember-me" className="group inline-flex cursor-pointer select-none items-center gap-2.5">
          <span className={`relative flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[6px] border transition-all duration-200 ${rememberMe ? 'border-[#1A7AF2] bg-[#1A7AF2]' : 'border-[#C9D9EA] bg-white group-hover:border-[#7EB2EA]'}`}>
            <input
              id="remember-me"
              type="checkbox"
              checked={rememberMe}
              onChange={(event) => setRememberMe(event.target.checked)}
              disabled={disabled}
              className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
            />
            {rememberMe && <CheckCircle2 size={12} className="text-white" strokeWidth={2.8} />}
          </span>
          <span className="text-[12px] font-semibold text-[#5F7690] transition-colors group-hover:text-[#1A5FA8]">
            تذكّرني على هذا الجهاز
          </span>
        </label>

        <span className="cursor-default text-[11px] font-semibold text-[#8A9CAE]">
          نسيت كلمة المرور؟
        </span>
      </div>

      {formError && (
        <div
          key={formError}
          role="alert"
          className="mt-5 flex items-start gap-3 rounded-[16px] border border-[#F1D6D6] bg-[#FFF8F8] px-4 py-3.5 text-[#C14B4B]"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FBECEC]">
            <AlertCircle size={18} />
          </div>
          <div className="min-w-0 pt-0.5">
            <p className="text-[12px] font-extrabold">تعذر تسجيل الدخول</p>
            <p className="mt-1 text-[11px] font-medium leading-6">{formError}</p>
          </div>
        </div>
      )}

      {success && (
        <div
          role="status"
          aria-live="polite"
          className="mt-5 flex items-start gap-3 rounded-[16px] border border-[#CFE8D9] bg-[#F3FBF7] px-4 py-3.5 text-[#1F7A52]"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E3F5EC]">
            <CheckCircle2 size={18} />
          </div>
          <div className="pt-0.5">
            <p className="text-[12px] font-extrabold">تم تسجيل الدخول بنجاح</p>
            <p className="mt-1 text-[11px] font-medium leading-6">جارٍ تحويلك إلى لوحة التحكم...</p>
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={disabled}
        aria-busy={loading}
        className={`group relative mt-7 flex h-[54px] w-full items-center justify-center gap-3 overflow-hidden rounded-[16px] px-6 text-[14px] font-extrabold text-white transition-all duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#1A7AF2]/20 disabled:cursor-not-allowed disabled:opacity-75 ${
          success
            ? 'bg-gradient-to-l from-[#179A6A] to-[#22B07C] shadow-[0_10px_26px_rgba(34,176,124,0.25)]'
            : 'bg-gradient-to-l from-[#0A4F9C] via-[#1570D6] to-[#1E8BF0] shadow-[0_10px_28px_rgba(21,112,214,0.30)] hover:-translate-y-[1px] hover:shadow-[0_16px_34px_rgba(21,112,214,0.36)]'
        }`}
      >
        <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(110deg,transparent_30%,rgba(255,255,255,0.22)_50%,transparent_70%)] translate-x-[-130%] transition-transform duration-700 group-hover:translate-x-[130%]" />
        {loading ? (
          <>
            <Loader2 size={18} className="animate-spin" aria-hidden="true" />
            <span>جارٍ التحقق من البيانات...</span>
          </>
        ) : success ? (
          <>
            <CheckCircle2 size={19} aria-hidden="true" />
            <span>تم الدخول بنجاح</span>
          </>
        ) : (
          <>
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/15">
              <LogIn size={17} aria-hidden="true" />
            </span>
            <span>تسجيل الدخول إلى اللوحة</span>
            <ArrowLeft size={16} className="mr-auto opacity-75 transition-transform duration-300 group-hover:-translate-x-1" aria-hidden="true" />
          </>
        )}
      </button>

      <div className="mt-5 flex items-center justify-center gap-2 text-[#8A9BB0]">
        <ShieldCheck size={13} className="text-[#7FA6CC]" aria-hidden="true" />
        <span className="text-[10px] font-medium">دخول مخصص للمسؤولين المصرّح لهم فقط</span>
        <Sparkles size={11} className="text-[#9BC2E8]" aria-hidden="true" />
      </div>
    </form>
  );
}
