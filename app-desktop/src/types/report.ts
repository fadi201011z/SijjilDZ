export type ReportOutcome = 'accepted' | 'rejected';

export type ComplaintReport = {
  id: string;
  complaintId: string;
  complaintTitle: string;
  complaintSubmittedAt: number;
  complaintDetails: string;
  reportText: string;
  createdAt: number;
  authorName: string;
  outcome: ReportOutcome;
};
