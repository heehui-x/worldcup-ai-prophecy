import { useEffect, useState } from 'react';
import { getUpcomingMatches } from '../services/schedule';
import type { ScheduleLabelKey } from '../i18n/types';
import type { ScheduleSource } from '../services/schedule/types';
import type { Match } from '../types';

interface UseScheduleResult {
  matches: Match[];
  loading: boolean;
  source: ScheduleSource | 'idle';
  labelKey: ScheduleLabelKey | null;
}

export function useSchedule(): UseScheduleResult {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);
  const [source, setSource] = useState<ScheduleSource | 'idle'>('idle');
  const [labelKey, setLabelKey] = useState<ScheduleLabelKey | null>(null);

  useEffect(() => {
    let cancelled = false;

    getUpcomingMatches().then((result) => {
      if (cancelled) return;
      setMatches(result.matches);
      setSource(result.source);
      setLabelKey(result.labelKey);
      setLoading(false);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  return { matches, loading, source, labelKey };
}
