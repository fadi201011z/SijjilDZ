import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { routes } from '../../constants/routes';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { isValidEmail, loginAdmin } from '../../services/adminAuthService';
import { EmailInput } from './EmailInput';
import { LoginButton } from './LoginButton';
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
    setSuccess(false);

    let hasFieldError = false;
    if (!isValidEmail(normalizedEmail)) {
      setEmailError('أدخل بريداً إلكترونياً صحيحاً.');
      hasFieldError = true;
    }
    if (!password) {
      setPasswordError('أدخل كلمة المرور.');
      hasFieldError = true;
    }
    if (hasFieldError) return;

    setLoading(true);
    try {
      const user = await loginAdmin(normalizedEmail, password);
      signIn(user);
      redirectTimer.current = setTimeout(() => navigate(routes.adminDashboard), 850);
    } catch (err) {
      if (err instanceof Error && err.message) {
        setFormError(err.message);
      } else {
        setFormError('تعذّر تسجيل الدخول حالياً، حاول مرة أخرى.');
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-8 w-full">
      <div className="space-y-5">
        <EmailInput value={email} onChange={handleEmailChange} error={emailError} disabled={loading || success} />
        <PasswordInput value={password} onChange={handlePasswordChange} error={passwordError} disabled={loading || success} />
      </div>

      <div className="mt-5 flex items-center justify-between gap-3">
        <label htmlFor="remember-me" className="flex cursor-pointer items-center gap-2.5 select-none">
          <input
            id="remember-me"
            type="checkbox"
            checked={rememberMe}
            onChange={(event) => setRememberMe(event.target.checked)}
            disabled={loading || success}
            className="h-[18px] w-[18px] cursor-pointer rounded-[5px] border-[#BFD7F5] text-[#0756AD] accent-[#0756AD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1674CC] disabled:cursor-not-allowed"
          />
          <span className="text-[14px] font-medium text-[#64748B]">تذكرني</span>
        </label>
        <span className="text-[12px] text-[#94A3B8]">خيار تجريبي</span>
      </div>

      {formError && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2.5 rounded-[12px] border border-[#F0D0D0] bg-[#FFF8F8] px-4 py-3 text-[#B23A3A]"
        >
          <AlertCircle size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
          <p className="text-[13px] font-semibold leading-6">{formError}</p>
        </div>
      )}

      <div className="mt-7">
        <LoginButton loading={loading} disabled={success} />
      </div>

      {success && (
        <p role="status" aria-live="polite" className="mt-4 text-center text-[14px] font-bold text-[#269D4D]">
          تم تسجيل الدخول بنجاح، جارٍ الانتقال إلى لوحة التحكم...
        </p>
      )}

      <div className="mt-6 rounded-[12px] border border-[#DCEAFF] bg-[#F5F9FF] px-4 py-3 text-[11px] leading-6 text-[#5F7FA3]">
        <p className="font-extrabold text-[#063B80]">بيانات الدخول التجريبية</p>
        <p className="mt-1">
          مدير النظام: <span dir="ltr" className="font-mono font-bold text-[#0756AD]">admin@sajjalek.test</span> /{' '}
          <span dir="ltr" className="font-mono font-bold text-[#0756AD]">Admin123!</span>
        </p>
        <p>
          موظف مرتبط برمز QR: <span dir="ltr" className="font-mono font-bold text-[#0756AD]">officer1@sajjalek.test</span> /{' '}
          <span dir="ltr" className="font-mono font-bold text-[#0756AD]">Employee123!</span>
        </p>
      </div>
    </form>
  );
}
