import { useCallback, useEffect, useState } from 'react';
import { addReport, getReportById, getReports } from '../services/reportService';
import type { ComplaintReport } from '../types/report';

export function useReports() {
  const [reports, setReports] = useState<ComplaintReport[]>([]);
  const [loading, setLoading] = useState(true);

  const loadReports = useCallback(async () => {
    try {
      const list = await getReports();
      setReports(list);
    } catch {
      // keep empty list on error
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadReports();
  }, [loadReports]);

  const getReport = useCallback(async (id: string): Promise<ComplaintReport | null> => {
    return getReportById(id);
  }, []);

  const createReport = useCallback(async (report: Omit<ComplaintReport, 'id' | 'createdAt'>) => {
    return addReport(report);
  }, []);

  return {
    reports,
    loading,
    getReport,
    createReport,
    refresh: loadReports,
  };
}
