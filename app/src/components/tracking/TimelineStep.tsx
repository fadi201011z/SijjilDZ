import { Check, Clock, Download, FileCheck, Handshake, Hourglass, Search, XCircle } from 'lucide-react';
import type { ComplaintRecord, ComplaintStage, StageKey } from '../../types/tracking';

function stageIcon(key: StageKey, className: string) {
  const props = { size: 20, strokeWidth: 1.8, className };
  switch (key) {
    case 'received': return <Download {...props} />;
    case 'under_review': return <Search {...props} />;
    case 'review_completed': return <FileCheck {...props} />;
    case 'action_taken': return <Handshake {...props} />;
  }
}

function StateBadge({ state, isFinalGreen, isRejected, isPending }: { state: ComplaintStage['state']; isFinalGreen: boolean; isRejected: boolean; isPending: boolean }) {
  if (state === 'upcoming') {
    return (
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#BFD7EE] bg-[#F5F9FF] text-[#8FAFCF] sm:h-8 sm:w-8">
        <span className="h-2 w-2 rounded-full bg-[#BFD7EE]" />
      </span>
    );
  }
  if (state === 'current') {
    return (
      <span className="relative inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#1674CC] text-white shadow-[0_0_0_4px_rgba(22,116,204,0.12)] sm:h-8 sm:w-8">
        <Hourglass size={14} strokeWidth={2} />
        <span className="absolute -inset-1 animate-ping rounded-full bg-[#1674CC]/20" />
      </span>
    );
  }
  if (isFinalGreen) {
    return (
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#269D4D] text-white shadow-[0_4px_10px_rgba(38,157,77,0.25)] sm:h-8 sm:w-8">
        <Check size={15} strokeWidth={2.4} />
      </span>
    );
  }
  if (isRejected) {
    return (
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#D9534F] text-white shadow-[0_4px_10px_rgba(217,83,79,0.2)] sm:h-8 sm:w-8">
        <XCircle size={15} strokeWidth={2.2} />
      </span>
    );
  }
  if (isPending) {
    return (
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#E9A23B] text-white shadow-[0_4px_10px_rgba(233,162,59,0.2)] sm:h-8 sm:w-8">
        <Clock size={14} strokeWidth={2.2} />
      </span>
    );
  }
  return (
    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#1674CC] text-white shadow-[0_4px_10px_rgba(22,116,204,0.2)] sm:h-8 sm:w-8">
      <Check size={15} strokeWidth={2.4} />
    </span>
  );
}

export function TimelineStep({
  stage,
  status,
  isLast,
}: {
  stage: ComplaintStage;
  status: ComplaintRecord['status'];
  isLast: boolean;
  nextState?: ComplaintStage['state'];
}) {
  const isFinalAction = stage.key === 'action_taken';
  const isFinalGreen = isFinalAction && status === 'completed' && stage.state === 'completed';
  const isRejected = isFinalAction && status === 'rejected' && stage.state !== 'upcoming';
  const isPending = isFinalAction && status === 'pending_information' && stage.state !== 'upcoming';

  const cardBase = 'relative flex min-h-[86px] items-center justify-between gap-3 rounded-[18px] border px-3 py-4 shadow-[0_4px_12px_rgba(7,86,173,0.05)] sm:min-h-[92px] sm:gap-4 sm:px-4';
  const cardStyle = isFinalGreen
    ? 'border-[#BFE3CB] bg-[#E9F7EE]'
    : isRejected
      ? 'border-[#F0D0D0] bg-[#FFF8F8]'
      : isPending
        ? 'border-[#F2DCA8] bg-[#FFFBF0]'
        : stage.state === 'upcoming'
          ? 'border-[#DCEAF7] bg-white/80'
          : 'border-[#CFE0F2] bg-white';

  const titleColor = isFinalGreen ? 'text-[#1E7A45]' : isRejected ? 'text-[#B23A3A]' : stage.state === 'upcoming' ? 'text-[#7A97B8]' : 'text-[#063B80]';
  const iconBox = isFinalGreen
    ? 'bg-[#D9F0E1] text-[#269D4D] border-[#BFE3CB]'
    : isRejected
      ? 'bg-[#FBEAEA] text-[#D9534F] border-[#F0D0D0]'
      : isPending
        ? 'bg-[#FFF3D9] text-[#D8921E] border-[#F2DCA8]'
        : stage.state === 'upcoming'
          ? 'bg-[#F0F6FC] text-[#8AA7C7] border-[#DCEAF7]'
          : 'bg-[#EAF3FF] text-[#1674CC] border-[#CFE0F2]';

  const lineCompleted = isFinalGreen || (status === 'completed' && stage.state === 'completed') || (stage.state === 'completed' && !isFinalAction);
  const connector = lineCompleted ? 'bg-[#9DD3AE]' : stage.state === 'completed' ? 'bg-[#7FB2E5]' : 'bg-[#D6E6F5]';

  return (
    <div className="relative flex gap-2 sm:gap-4">
      <div className="relative flex w-8 shrink-0 justify-center sm:w-10">
        {stage.key !== 'received' && (
          <span className={`absolute top-0 h-5 w-[3px] rounded-full ${stage.state === 'upcoming' ? 'bg-[#D6E6F5]' : lineCompleted || stage.state === 'current' ? 'bg-[#7FB2E5]' : 'bg-[#D6E6F5]'}`} />
        )}
        <div className="relative z-10 mt-7">
          <StateBadge state={stage.state} isFinalGreen={isFinalGreen} isRejected={isRejected} isPending={isPending} />
        </div>
        {!isLast && <span className={`absolute top-[52px] bottom-[-20px] w-[3px] rounded-full ${connector}`} />}
      </div>

      <div className={`mb-5 flex-1 ${cardBase} ${cardStyle}`}>
        <div className="min-w-0 flex-1 text-right">
          <p className={`text-[19px] font-bold leading-snug min-[390px]:text-[22px] sm:text-[24px] ${titleColor}`}>{stage.label}</p>
          {stage.date ? (
            <p className={`mt-2 text-[12px] font-medium min-[390px]:text-[13px] ${stage.state === 'upcoming' ? 'text-[#9AB0C8]' : 'text-[#5F7FA6]'}`} dir="rtl">
              <span className="inline-block" dir="ltr">
                {(() => {
                  const d = new Date(stage.date);
                  if (Number.isNaN(d.getTime())) return stage.date;
                  return new Intl.DateTimeFormat('en-GB', {
                    year: 'numeric',
                    month: '2-digit',
                    day: '2-digit',
                    hour: '2-digit',
                    minute: '2-digit',
                    hour12: false,
                  }).format(d);
                })()}
              </span>
            </p>
          ) : stage.state === 'current' ? (
            <p className="mt-2 text-[12px] font-semibold text-[#1674CC] min-[390px]:text-[13px]">الشكوى قيد المعالجة حالياً</p>
          ) : stage.state === 'upcoming' ? (
            <p className="mt-2 text-[12px] text-[#9AB0C8] min-[390px]:text-[13px]">بانتظار الوصول لهذه المرحلة</p>
          ) : null}
          {stage.note && (
            <p className={`mt-2 text-[13px] font-semibold min-[390px]:text-[14px] ${isFinalGreen ? 'text-[#269D4D]' : isRejected ? 'text-[#C44B4B]' : isPending ? 'text-[#B87400]' : 'text-[#3973A8]'}`}>
              {stage.note}
            </p>
          )}
        </div>
        <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] border sm:h-14 sm:w-14 ${iconBox}`}>
          {stageIcon(stage.key, 'currentColor')}
        </div>
      </div>
    </div>
  );
}
