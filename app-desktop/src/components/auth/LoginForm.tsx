
import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';

import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  LogIn,
  ShieldCheck,
  ArrowLeft,
  Sparkles,
} from 'lucide-react';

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
      if (redirectTimer.current) {
        clearTimeout(redirectTimer.current);
      }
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
      if (err instanceof Error && err.message) {
        setFormError(err.message);
      } else {
        setFormError(
          'تعذّر تسجيل الدخول حالياً. يرجى المحاولة مرة أخرى.'
        );
      }
    } finally {
      setLoading(false);
    }
  }

  const disabled = loading || success;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="login-form-premium w-full"
    >
      <style>{`
        .login-field-wrap {
          transition:
            transform .3s ease,
            border-color .3s ease,
            box-shadow .3s ease;
        }

        .login-field-wrap:focus-within {
          transform: translateY(-1px);
          border-color: #6CAFEA;
          box-shadow:
            0 0 0 4px rgba(22,116,204,.08),
            0 8px 25px rgba(22,116,204,.07);
        }

        .login-submit {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          transition:
            transform .25s ease,
            box-shadow .3s ease,
            filter .3s ease;
        }

        .login-submit::before {
          content: "";
          position: absolute;
          z-index: -1;
          inset: 0;
          background: linear-gradient(
            110deg,
            transparent 25%,
            rgba(255,255,255,.2) 50%,
            transparent 75%
          );
          transform: translateX(110%);
          transition: transform .65s ease;
        }

        .login-submit:hover::before {
          transform: translateX(-110%);
        }

        .login-submit:not(:disabled):hover {
          transform: translateY(-2px);
          box-shadow:
            0 14px 30px rgba(7,86,173,.25),
            0 4px 12px rgba(7,86,173,.12);
          filter: brightness(1.06);
        }

        .login-submit:not(:disabled):active {
          transform: scale(.985);
        }

        .login-message {
          animation: loginMessageIn .35s cubic-bezier(.2,.8,.2,1) both;
        }

        .login-check {
          animation: loginCheckIn .5s cubic-bezier(.2,1.5,.5,1) both;
        }

        .login-remember-box {
          transition: all .25s ease;
        }

        .login-remember-box:has(input:checked) {
          border-color: #A9CFF2;
          background: #EDF6FF;
        }

        @keyframes loginMessageIn {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes loginCheckIn {
          from {
            opacity: 0;
            transform: scale(.5) rotate(-25deg);
          }
          to {
            opacity: 1;
            transform: scale(1) rotate(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .login-form-premium *,
          .login-form-premium *::before {
            animation-duration: .01ms !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>

      {/* Form fields */}
      <div className="space-y-5">

        {/* Email */}
        <div className="relative">
          <EmailInput
            value={email}
            onChange={handleEmailChange}
            error={emailError}
            disabled={disabled}
          />
        </div>

        {/* Password */}
        <div className="relative">
          <PasswordInput
            value={password}
            onChange={handlePasswordChange}
            error={passwordError}
            disabled={disabled}
          />
        </div>
      </div>

      {/* Remember me / Forgot password */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">

        <label
          htmlFor="remember-me"
          className="login-remember-box group inline-flex cursor-pointer items-center gap-2.5 rounded-xl border border-transparent py-1.5 pl-2 pr-1 select-none"
        >
          <span className="relative flex h-[19px] w-[19px] shrink-0 items-center justify-center rounded-[6px] border border-[#C6D8EB] bg-white transition-all duration-200 group-hover:border-[#1674CC]">

            <input
              id="remember-me"
              type="checkbox"
              checked={rememberMe}
              onChange={(event) => setRememberMe(event.target.checked)}
              disabled={disabled}
              className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
            />

            {rememberMe && (
              <CheckCircle2
                size={15}
                className="login-check text-[#1263AE]"
                strokeWidth={2.5}
              />
            )}
          </span>

          <span className="text-[12px] font-semibold text-[#61758F] transition-colors group-hover:text-[#1768B5]">
            تذكرني على هذا الجهاز
          </span>
        </label>

        <span
          className="cursor-help text-[11px] font-semibold text-[#8B9BB0] transition-colors hover:text-[#1768B5]"
          title="تواصل مع مسؤول النظام لإعادة تعيين كلمة المرور"
        >
          نسيت كلمة المرور؟
        </span>
      </div>

      {/* Error */}
      {formError && (
        <div
          key={formError}
          role="alert"
          className="login-message mt-5 flex items-start gap-3 rounded-2xl border border-[#F2D6D6] bg-[#FFF7F7] px-4 py-3.5 text-[#B84A4A]"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FCE8E8]">
            <AlertCircle size={19} />
          </div>

          <div className="min-w-0 pt-0.5">
            <p className="text-[12px] font-extrabold">
              تعذّر تسجيل الدخول
            </p>

            <p className="mt-1 text-[11px] font-medium leading-6">
              {formError}
            </p>
          </div>
        </div>
      )}

      {/* Success */}
      {success && (
        <div
          role="status"
          aria-live="polite"
          className="login-message mt-5 flex items-start gap-3 rounded-2xl border border-[#CBEBDD] bg-[#F2FBF6] px-4 py-3.5 text-[#20794F]"
        >
          <div className="login-check flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#DDF5E8]">
            <CheckCircle2 size={20} />
          </div>

          <div className="pt-0.5">
            <p className="text-[12px] font-extrabold">
              تم تسجيل الدخول بنجاح
            </p>

            <p className="mt-1 text-[11px] font-medium leading-6">
              جارٍ تحويلك إلى لوحة التحكم الإدارية...
            </p>
          </div>
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={disabled}
        aria-busy={loading}
        className={`
          login-submit mt-7 flex h-[56px] w-full items-center
          justify-center gap-3 rounded-2xl px-6
          text-[14px] font-extrabold text-white
          focus-visible:outline-none focus-visible:ring-4
          focus-visible:ring-[#1674CC]/20
          disabled:cursor-not-allowed disabled:opacity-75
          ${
            success
              ? 'bg-gradient-to-l from-[#168A60] to-[#20A875] shadow-[0_9px_25px_rgba(32,168,117,.2)]'
              : 'bg-gradient-to-l from-[#063B80] via-[#0756AD] to-[#167DD0] shadow-[0_9px_25px_rgba(7,86,173,.22)]'
          }
        `}
      >

        {loading ? (
          <>
            <Loader2
              size={19}
              className="animate-spin"
              aria-hidden="true"
            />
            <span>جارٍ التحقق من بياناتك...</span>
          </>
        ) : success ? (
          <>
            <CheckCircle2
              size={20}
              className="login-check"
              aria-hidden="true"
            />
            <span>تم تسجيل الدخول بنجاح</span>
          </>
        ) : (
          <>
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/15">
              <LogIn size={18} aria-hidden="true" />
            </span>

            <span>تسجيل الدخول إلى النظام</span>

            <ArrowLeft
              size={17}
              className="mr-auto opacity-70 transition-transform duration-300 group-hover:-translate-x-1"
              aria-hidden="true"
            />
          </>
        )}
      </button>

      {/* Secure access note */}
      <div className="mt-5 flex items-center justify-center gap-2">

        <ShieldCheck
          size={14}
          className="text-[#8AA7C6]"
          aria-hidden="true"
        />

        <span className="text-[10px] font-medium text-[#9AA8B9]">
          اتصال آمن ومخصص للمستخدمين المصرح لهم
        </span>

        <Sparkles
          size={12}
          className="text-[#8DBCE8]"
          aria-hidden="true"
        />
      </div>
    </form>
  );
}
