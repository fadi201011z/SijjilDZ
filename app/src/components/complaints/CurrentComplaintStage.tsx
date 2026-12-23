import { Clock3, Info } from 'lucide-react';
import { COMPLAINT_PROGRESS_STAGES } from '../../constants/complaintStages';
import type { AdminComplaint } from '../../types/complaint';
import { getCurrentStageKey } from '../../utils/complaintStages';

type Props = {
  complaint: AdminComplaint;
};

export function CurrentComplaintStage({ complaint }: Props) {
  const currentKey = getCurrentStageKey(complaint.status);
  const meta = COMPLAINT_PROGRESS_STAGES.find((stage) => stage.key === currentKey) ?? COMPLAINT_PROGRESS_STAGES[0];
  const Icon = meta.icon;
  const isDone = complaint.status === 'completed' || complaint.status === 'action_taken' || complaint.status === 'rejected';

  return (
    <section className="rounded-[16px] border border-[#CFE0F5] bg-[#F0F7FF] p-3.5 shadow-[0_6px_18px_rgba(7,86,173,0.04)]">
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[#DCEAFF] text-[#0756AD] ring-1 ring-[#BFD8F5]">
          <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-[15px] font-extrabold text-[#063B80]">{meta.currentTitle}</h3>
            <span className="inline-flex items-center gap-1 rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-[#1674CC] ring-1 ring-[#D5E4F8]">
              <Clock3 size={11} aria-hidden="true" />
              {isDone ? 'مرحلة نهائية' : 'المرحلة الحالية'}
            </span>
          </div>
          <p className="mt-1 text-[12px] font-medium leading-6 text-[#3973A8]">
            {meta.currentDescription}
          </p>
          {complaint.status === 'pending_information' && (
            <p className="mt-2 flex items-start gap-2 rounded-[10px] bg-white/80 px-3 py-2 text-[11px] font-semibold leading-5 text-[#8A6A00] ring-1 ring-[#F2E3A8]">
              <Info size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
              <span>الشكوى بانتظار معلومات إضافية من مقدم الشكوى قبل استكمال الدراسة.</span>
            </p>
          )}
          {complaint.status === 'rejected' && (
            <p className="mt-2 flex items-start gap-2 rounded-[10px] bg-white/80 px-3 py-2 text-[11px] font-semibold leading-5 text-[#A12B2B] ring-1 ring-[#F3CACA]">
              <Info size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
              <span>تم اتخاذ إجراء بخصوص الشكوى وتم تصنيفها كمرفوضة وفق بيانات المعالجة.</span>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
