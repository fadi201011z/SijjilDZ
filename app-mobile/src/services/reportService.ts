import { apiFetch } from './apiClient';
import type { ComplaintReport } from '../types/report';

export async function addReport(report: Omit<ComplaintReport, 'id' | 'createdAt'>): Promise<ComplaintReport> {
  const result = await apiFetch<ComplaintReport>('/api/admin/reports', {
    method: 'POST',
    body: report,
  });
  return result;
}

export async function getReports(): Promise<ComplaintReport[]> {
  const result = await apiFetch<ComplaintReport[]>('/api/admin/reports');
  return result;
}

export async function getReportById(id: string): Promise<ComplaintReport | null> {
  try {
    const result = await apiFetch<ComplaintReport>(`/api/admin/reports/${id}`);
    return result;
  } catch {
    return null;
  }
}
