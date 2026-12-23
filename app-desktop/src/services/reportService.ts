import type { ComplaintReport, ReportOutcome } from '../types/report';

type NewReportInput = {
  complaintId: string;
  complaintTitle: string;
  complaintSubmittedAt: number;
  complaintDetails: string;
  reportText: string;
  authorName: string;
  outcome: ReportOutcome;
};

let reports: ComplaintReport[] = [];
const listeners = new Set<(items: ComplaintReport[]) => void>();

function notify() {
  const snapshot = [...reports];
  listeners.forEach((l) => l(snapshot));
}

function nextId() {
  return `R-${Date.now().toString().slice(-6)}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
}

export function getReports(): ComplaintReport[] {
  return reports;
}

export function subscribeToReports(listener: (items: ComplaintReport[]) => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function addReport(input: NewReportInput): ComplaintReport {
  const report: ComplaintReport = {
    id: nextId(),
    complaintId: input.complaintId,
    complaintTitle: input.complaintTitle,
    complaintSubmittedAt: input.complaintSubmittedAt,
    complaintDetails: input.complaintDetails,
    reportText: input.reportText.trim(),
    createdAt: Date.now(),
    authorName: input.authorName,
    outcome: input.outcome,
  };
  reports = [report, ...reports];
  notify();
  return report;
}

export function getReportById(reportId: string): ComplaintReport | undefined {
  return reports.find((r) => r.id === reportId);
}
