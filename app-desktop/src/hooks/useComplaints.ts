import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  filterComplaints,
  searchComplaints,
  sortComplaints,
} from '../services/complaintService';
import { apiGetComplaints, apiUpdateComplaintStatus } from '../services/complaintService';
import type {
  AdminComplaint,
  AdminComplaintStatus,
  ComplaintFilterValue,
  ComplaintSortValue,
} from '../types/complaint';
import { isComplaintOverdue } from '../utils/complaints';
import { useNow } from './useComplaintCountdown';

export type ComplaintCounts = Record<ComplaintFilterValue, number>;

function emptyCounts(): ComplaintCounts {
  return {
    all: 0,
    received: 0,
    under_review: 0,
    review_completed: 0,
    action_taken: 0,
    pending_information: 0,
    rejected: 0,
    completed: 0,
    overdue: 0,
  };
}

export function useComplaints() {
  const now = useNow();
  const [complaints, setComplaints] = useState<AdminComplaint[]>([]);
  const [filter, setFilter] = useState<ComplaintFilterValue>('all');
  const [sort, setSort] = useState<ComplaintSortValue>('newest');
  const [query, setQuery] = useState('');
  const [newComplaintId, setNewComplaintId] = useState<string | null>(null);
  const mountedRef = useRef(true);

  // Fetch complaints from the API on mount.
  useEffect(() => {
    mountedRef.current = true;
    let cancelled = false;
    const fetchLatest = async () => {
      try {
        const list = await apiGetComplaints(filter);
        if (!cancelled && mountedRef.current) setComplaints(list);
      } catch {
        // Keep existing list on transient error
      }
    };
    void fetchLatest();
    const timer = window.setInterval(() => {
      void fetchLatest();
    }, 10000);
    return () => {
      cancelled = true;
      mountedRef.current = false;
      window.clearInterval(timer);
    };
  }, [filter]);

  const counts = useMemo(() => {
    const result = emptyCounts();
    complaints.forEach((complaint) => {
      result.all += 1;
      result[complaint.status as ComplaintFilterValue] += 1;
      if (isComplaintOverdue(complaint, now)) result.overdue += 1;
    });
    return result;
  }, [complaints, now]);

  const visibleComplaints = useMemo(
    () =>
      sortComplaints(searchComplaints(filterComplaints(complaints, filter, now), query), sort),
    [complaints, filter, now, query, sort],
  );

  const updateStatus = useCallback(
    async (id: string, status: AdminComplaintStatus) => {
      try {
        const updated = await apiUpdateComplaintStatus(id, status);
        if (mountedRef.current) {
          setComplaints((prev) =>
            prev.map((c) => (c.id === id ? updated : c)),
          );
          setNewComplaintId(id);
        }
      } catch {
        // Update failed; the UI will show the previous state.
      }
    },
    [],
  );

  return {
    complaints,
    visibleComplaints,
    counts,
    filter,
    setFilter,
    sort,
    setSort,
    query,
    setQuery,
    newComplaintId,
    dismissNewComplaint: () => setNewComplaintId(null),
    updateStatus,
  };
}
