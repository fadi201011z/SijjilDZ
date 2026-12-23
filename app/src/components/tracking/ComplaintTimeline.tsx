import { getStatusMessage } from '../../utils/tracking';
import type { ComplaintRecord, ComplaintStage } from '../../types/tracking';
import { TimelineStep } from './TimelineStep';

export function ComplaintTimeline({
  stages,
  status,
}: {
  stages: ComplaintStage[];
  status: ComplaintRecord['status'];
}) {
  const statusMsg = getStatusMessage(status);

  return (
    <div className="mt-6">
      {status !== 'completed' && (
        <div
          className={`mb-5 rounded-2xl px-4 py-3 text-[13px] font-semibold leading-6 ring-1 ${
            statusMsg.tone === 'green'
              ? 'bg-[#EAF7F0] text-[#1E7A45] ring-[#BFE3CB]'
              : statusMsg.tone === 'amber'
                ? 'bg-[#FFF8EC] text-[#A86800] ring-[#F2D9A6]'
                : statusMsg.tone === 'red'
                  ? 'bg-[#FFF5F5] text-[#B23A3A] ring-[#F2CACA]'
                  : 'bg-[#EEF6FF] text-[#0A5CAD] ring-[#D3E6F8]'
          }`}
        >
          {statusMsg.title}
        </div>
      )}

      <div className="relative pr-1">
        {stages.map((stage, index) => (
          <TimelineStep
            key={stage.key}
            stage={stage}
            status={status}
            isLast={index === stages.length - 1}
            nextState={stages[index + 1]?.state}
          />
        ))}
      </div>
    </div>
  );
}
