import { Check } from 'lucide-react';
import type { ComplaintStageState } from '../../types/complaint';
import type { ComplaintProgressStageMeta } from '../../constants/complaintStages';
import { formatDate, formatTime } from '../../utils/complaints';

type Props = {
  stage: ComplaintProgressStageMeta;
  state: ComplaintStageState;
  timestamp: number | null;
};

export function ComplaintProgressStep({ stage, state, timestamp }: Props) {
  const Icon = stage.icon;
  const isCompleted = state === 'completed';
  const isCurrent = state === 'current';

  return (
    <div className="relative flex min-w-0 flex-1">
      <div className="relative z-10 flex w-full min-w-0 flex-col items-center px-0.5 text-center sm:min-w-[100px]">
        <div className="relative">
          {isCurrent && (
            <span className="absolute -inset-[6px] rounded-full bg-[#DCEAFF]/80" aria-hidden="true" />
          )}
          <span
            className={[
              'relative flex h-11 w-11 items-center justify-center rounded-full border-2 transition-all duration-300 sm:h-[52px] sm:w-[52px]',
              isCompleted
                ? 'border-[#0756AD] bg-[#0756AD] text-white shadow-[0_6px_16px_rgba(7,86,173,0.2)]'
                : isCurrent
                  ? 'border-[#0756AD] bg-[#0A63C7] text-white shadow-[0_8px_20px_rgba(7,86,173,0.24)] ring-4 ring-[#DCEAFF]'
                  : 'border-[#D5E4F8] bg-[#F5F9FF] text-[#94A3B8]',
            ].join(' ')}
          >
            <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
            {isCompleted && (
              <span className="absolute -bottom-1 -left-1 flex h-[18px] w-[18px] items-center justify-center rounded-full bg-white text-[#0756AD] ring-2 ring-[#0756AD]">
                <Check size={10} strokeWidth={3} aria-hidden="true" />
              </span>
            )}
          </span>
        </div>

        <p
          className={[
            'mt-2.5 text-[12px] font-extrabold leading-5 sm:text-[13px]',
            isCompleted || isCurrent ? 'text-[#063B80]' : 'text-[#94A3B8]',
          ].join(' ')}
        >
          {stage.title}
        </p>

        <div className="mt-1.5 min-h-[42px] space-y-0.5">
          {isCurrent && (
            <p className="text-[10px] font-extrabold text-[#1674CC]">المرحلة الحالية</p>
          )}
          {timestamp ? (
            <>
              <p className={`text-[10px] font-semibold leading-4 ${isCompleted || isCurrent ? 'text-[#3973A8]' : 'text-[#94A3B8]'}`}>
                {formatDate(timestamp)}
              </p>
              <p dir="ltr" className={`text-[10px] font-semibold leading-4 ${isCompleted || isCurrent ? 'text-[#3973A8]' : 'text-[#94A3B8]'}`}>
                {formatTime(timestamp)}
              </p>
            </>
          ) : (
            <p className="text-[10px] font-medium leading-4 text-[#94A3B8]">
              {state === 'pending' ? 'بانتظار الوصول لهذه المرحلة.' : 'لم يتم تسجيل وقت بعد.'}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
