export type ComplaintStatus =
  | 'received'
  | 'under_review'
  | 'review_completed'
  | 'completed'
  | 'rejected'
  | 'pending_information';

export type StageKey = 'received' | 'under_review' | 'review_completed' | 'action_taken';

export type StageState = 'completed' | 'current' | 'upcoming';

export type ComplaintStage = {
  key: StageKey;
  label: string;
  date: string | null;
  note?: string;
  state: StageState;
};

export type ComplaintRecord = {
  id: string;
  code: string; // what user types (can be same as id)
  status: ComplaintStatus;
  fullName: string;
  submittedAt: string;
  stages: Array<{
    key: StageKey;
    date: string | null;
    note?: string;
  }>;
};
