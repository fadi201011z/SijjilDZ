import { useEffect, useState } from 'react';
import type { AdminComplaint } from '../types/complaint';
import { formatDateTime, formatRemaining, isComplaintOverdue } from '../utils/complaints';

type ClockListener = (now: number) => void;

/**
 * One shared clock for every countdown on the page. Ticks are derived from
 * timestamps, so filtering or navigating never restarts an individual timer.
 */
const clockListeners = new Set<ClockListener>();
let clockInterval: ReturnType<typeof setInterval> | null = null;

function startClock() {
  if (clockInterval !== null) return;
  clockInterval = setInterval(() => {
    const tick = Date.now();
    clockListeners.forEach((listener) => listener(tick));
  }, 1000);
}

function stopClockIfIdle() {
  if (clockListeners.size > 0 || clockInterval === null) return;
  clearInterval(clockInterval);
  clockInterval = null;
}

export function useNow(): number {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const listener: ClockListener = (value) => setNow(value);
    clockListeners.add(listener);
    startClock();
    return () => {
      clockListeners.delete(listener);
      stopClockIfIdle();
    };
  }, []);

  return now;
}

export function useComplaintCountdown(complaint: AdminComplaint) {
  const now = useNow();
  const isCompleted = complaint.status === 'completed';
  const isExpired = !isCompleted && isComplaintOverdue(complaint, now);
  const remainingMs = Math.max(0, complaint.dueAt - now);
  const remainingHours = Math.ceil(remainingMs / (60 * 60 * 1000));

  return {
    now,
    timer: formatRemaining(remainingMs),
    isCompleted,
    isExpired,
    timeLabel: isCompleted
      ? 'تمت المعالجة'
      : isExpired
        ? 'انتهت المهلة'
        : `متبقي ${remainingHours} ساعة`,
    completedAtLabel: complaint.completedAt ? formatDateTime(complaint.completedAt) : null,
  };
}
