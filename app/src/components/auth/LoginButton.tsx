import { LoaderCircle, LogIn } from 'lucide-react';

type Props = {
  loading: boolean;
  disabled?: boolean;
};

export function LoginButton({ loading, disabled = false }: Props) {
  return (
    <button
      type="submit"
      disabled={loading || disabled}
      className="flex h-[54px] w-full items-center justify-center gap-3 rounded-[14px] bg-[#0756AD] px-6 text-[16px] font-bold text-white shadow-[0_10px_24px_rgba(7,86,173,0.26)] ring-1 ring-[#0A63C7]/30 transition duration-200 hover:bg-[#063B80] hover:shadow-[0_14px_28px_rgba(7,86,173,0.32)] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-75 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#DCEAFF]"
    >
      {loading ? (
        <>
          <LoaderCircle size={20} className="animate-spin text-white" aria-hidden="true" />
          <span>جارٍ تسجيل الدخول...</span>
        </>
      ) : (
        <>
          <LogIn size={20} strokeWidth={1.9} aria-hidden="true" />
          <span>تسجيل الدخول</span>
        </>
      )}
    </button>
  );
}
