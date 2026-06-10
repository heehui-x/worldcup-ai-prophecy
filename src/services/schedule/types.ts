export interface ApiFootballTeam {
  id: number;
  name: string;
  logo: string;
}

export interface ApiFootballFixtureItem {
  fixture: {
    id: number;
    date: string;
    timestamp: number;
    timezone: string;
    status: { short: string };
    venue?: { name?: string; city?: string };
  };
  league: {
    round?: string;
    season: number;
  };
  teams: {
    home: ApiFootballTeam & { winner: boolean | null };
    away: ApiFootballTeam & { winner: boolean | null };
  };
}

export interface ApiFootballFixturesResponse {
  response: ApiFootballFixtureItem[];
  errors?: Record<string, string> | string[];
}

export type ScheduleSource = 'api' | 'fallback';

export type ScheduleNotice =
  | 'live_2026'
  | 'demo_no_key'
  | 'demo_season_locked'
  | 'demo_empty'
  | 'demo_error';

import type { ScheduleLabelKey } from '../../i18n/types';

export type { ScheduleLabelKey };

export interface ScheduleResult {
  matches: import('../../types').Match[];
  source: ScheduleSource;
  notice: ScheduleNotice;
  labelKey: ScheduleLabelKey;
}
