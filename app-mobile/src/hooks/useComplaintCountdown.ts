import { useEffect, useState } from 'react';

export function useNow(): number {
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  return now;
}

export function useComplaintCountdown(complaint: { dueAt: number; status: string; completedAt: number | null }) {
  const now = useNow();
  const remainingMs = Math.max(0, complaint.dueAt - now);
  const isExpired = complaint.status !== 'completed' && now >= complaint.dueAt;
  return { now, remainingMs, isExpired };
}
