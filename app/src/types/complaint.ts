export type ComplaintFormData = {
  fullName: string;
  phone: string;
  email: string;
  details: string;
};

export type ComplaintSubmissionStatus = 'idle' | 'submitting' | 'success' | 'error';

export type ComplaintFlowState = {
  qrCodeValue: string | null;
  form: ComplaintFormData;
  status: ComplaintSubmissionStatus;
  referenceId: string | null;
};

/** Administrative statuses used across the admin portal. */
export type AdminComplaintStatus =
  | 'received'
  | 'under_review'
  | 'review_completed'
  | 'action_taken'
  | 'pending_information'
  | 'rejected'
  | 'completed';

export type ComplaintStageKey =
  | 'received'
  | 'under_review'
  | 'review_completed'
  | 'action_taken';

export type ComplaintStageState = 'completed' | 'current' | 'pending';

export type ComplaintStageTimestamps = Partial<Record<ComplaintStageKey, number>>;

/** One shared complaint record used by the citizen flow and the admin portal. */
export type AdminComplaint = {
  id: string;
  title: string;
  status: AdminComplaintStatus;
  /** Epoch milliseconds - all timing is derived from timestamps. */
  submittedAt: number;
  /** submittedAt + 48 hours. */
  dueAt: number;
  /** Set only when the complaint becomes completed. */
  completedAt: number | null;
  fullName: string;
  details: string;
  phone: string;
  email: string;
  qrCodeValue: string | null;
  /** QR code used by the citizen when submitting this complaint (if recognized). */
  qrCodePayload?: string | null;
  qrCodeLabel?: string | null;
  /** Actual timestamps for each processing stage (when reached). */
  stageTimestamps: ComplaintStageTimestamps;
};

export type ComplaintFilterValue = 'all' | 'overdue' | AdminComplaintStatus;

export type ComplaintSortValue =
  | 'newest'
  | 'oldest'
  | 'deadline_nearest'
  | 'deadline_farthest';

export type ComplaintChangeEvent = {
  type: 'added' | 'updated';
  complaintId: string;
};

export type NewComplaintInput = {
  title?: string;
  fullName?: string;
  phone?: string;
  email?: string;
  details?: string;
  qrCodeValue?: string | null;
  qrCodePayload?: string | null;
  qrCodeLabel?: string | null;
};
