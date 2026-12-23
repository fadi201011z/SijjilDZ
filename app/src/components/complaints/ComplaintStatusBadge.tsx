import { COMPLAINT_STATUS_META } from '../../constants/complaints';
import type { AdminComplaintStatus } from '../../types/complaint';

type Props = {
  status: AdminComplaintStatus;
};

export function ComplaintStatusBadge({ status }: Props) {
  const meta = COMPLAINT_STATUS_META[status];

  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-bold leading-none ring-1 ${meta.badgeClass}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${meta.dotClass}`} aria-hidden="true" />
      {meta.label}
    </span>
  );
}
