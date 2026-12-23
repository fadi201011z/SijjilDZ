import { COMPLAINT_PROGRESS_STAGES } from '../../constants/complaintStages';
import type { AdminComplaint } from '../../types/complaint';
import { getProgressPercent, getStageState } from '../../utils/complaintStages';
import { ComplaintProgressLine } from './ComplaintProgressLine';
import { ComplaintProgressStep } from './ComplaintProgressStep';

type Props = {
  complaint: AdminComplaint;
};

export function ComplaintProgressTracker({ complaint }: Props) {
  const progressPercent = getProgressPercent(complaint.status);

  return (
    <section className="rounded-[18px] border border-[#D5E4F8] bg-white p-4 shadow-[0_8px_22px_rgba(7,86,173,0.05)]">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 className="text-[17px] font-extrabold text-[#063B80]">مراحل معالجة الشكوى</h3>
          <p className="mt-1 text-[12px] font-medium leading-6 text-[#3973A8]">
            تابع المراحل التي مرت بها الشكوى منذ استلامها وحتى اكتمال معالجتها.
          </p>
        </div>
        <span className="inline-flex items-center rounded-full bg-[#F0F7FF] px-2.5 py-1 text-[10px] font-bold text-[#0756AD] ring-1 ring-[#DCEAFF]">
          نسبة التقدم: {Math.round(progressPercent)}%
        </span>
      </div>

      {/* Desktop / tablet horizontal tracker */}
      <div className="relative mt-5 hidden sm:block">
        <ComplaintProgressLine progressPercent={progressPercent} />
        <div className="relative z-10 flex items-start justify-between gap-1">
          {COMPLAINT_PROGRESS_STAGES.map((stage, index) => (
            <ComplaintProgressStep
              key={stage.key}
              stage={stage}
              state={getStageState(index, complaint.status)}
              timestamp={complaint.stageTimestamps[stage.key] ?? null}
            />
          ))}
        </div>
      </div>

      {/* Mobile vertical timeline */}
      <div className="mt-4 space-y-0 sm:hidden">
        {COMPLAINT_PROGRESS_STAGES.map((stage, index) => {
          const state = getStageState(index, complaint.status);
          const timestamp = complaint.stageTimestamps[stage.key] ?? null;
          const isLast = index === COMPLAINT_PROGRESS_STAGES.length - 1;
          const Icon = stage.icon;
          const isCompleted = state === 'completed';
          const isCurrent = state === 'current';
          return (
            <div key={stage.key} className="relative flex gap-3 pb-4 last:pb-0">
              {!isLast && (
                <span
                  aria-hidden="true"
                  className={`absolute right-[17px] top-9 bottom-0 w-[2px] rounded-full ${isCompleted ? 'bg-[#0756AD]' : 'bg-[#DCEAFF]'}`}
                />
              )}
              <span
                className={[
                  'relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2',
                  isCompleted
                    ? 'border-[#0756AD] bg-[#0756AD] text-white'
                    : isCurrent
                      ? 'border-[#0756AD] bg-white text-[#0756AD] shadow-[0_0_0_4px_rgba(220,234,255,0.9)]'
                      : 'border-[#D5E4F8] bg-[#F5F9FF] text-[#94A3B8]',
                ].join(' ')}
              >
                <Icon size={16} strokeWidth={1.9} aria-hidden="true" />
              </span>
              <div className="min-w-0 pt-0.5">
                <p className={`text-[13px] font-extrabold ${isCompleted || isCurrent ? 'text-[#063B80]' : 'text-[#94A3B8]'}`}>
                  {stage.title}
                </p>
                {isCurrent && <p className="mt-0.5 text-[10px] font-extrabold text-[#1674CC]">المرحلة الحالية</p>}
                <p className="mt-0.5 text-[11px] font-medium leading-5 text-[#64748B]">{stage.description}</p>
                {timestamp ? (
                  <p className="mt-0.5 text-[10px] font-semibold text-[#3973A8]">
                    {new Date(timestamp).toLocaleString('ar-DZ', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' })}
                  </p>
                ) : (
                  <p className="mt-0.5 text-[10px] font-medium text-[#94A3B8]">بانتظار الوصول لهذه المرحلة.</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
