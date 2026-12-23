import { useSyncExternalStore } from 'react';
import { getReports, subscribeToReports } from '../services/reportService';

export function useReports() {
  return useSyncExternalStore(subscribeToReports, getReports, getReports);
}
