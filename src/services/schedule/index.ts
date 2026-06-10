import { FALLBACK_MATCHES } from '../../data/matches';
import type { ScheduleLabelKey } from '../../i18n/types';
import type { Match } from '../../types';
import {
  API_FOOTBALL_BASE,
  API_FOOTBALL_DIRECT,
  API_FOOTBALL_KEY,
  API_FOOTBALL_ORIGIN,
  SCHEDULE_TIMEZONE,
  WORLD_CUP_LEAGUE_ID,
  WORLD_CUP_SEASON,
} from './config';
import { toDateStringInTimezone } from './formatters';
import { mapFixtureToMatch, sortFixtures } from './mapFixture';
import type { ApiFootballFixturesResponse } from './types';
import type { ScheduleNotice, ScheduleResult } from './types';

interface FetchSeasonOptions {
  season: number;
  from?: string;
  to?: string;
}

function parseApiErrors(payload: ApiFootballFixturesResponse): string {
  if (!payload.errors) return '';
  if (Array.isArray(payload.errors)) return payload.errors.join('; ');
  return Object.values(payload.errors).join('; ');
}

export function isSeasonAccessError(message: string): boolean {
  const lower = message.toLowerCase();
  return (
    lower.includes('free plan') ||
    lower.includes('do not have access to this season') ||
    lower.includes('try from 2022 to 2024')
  );
}

async function fetchFixturesForSeason(options: FetchSeasonOptions): Promise<Match[]> {
  const params = new URLSearchParams({
    league: String(WORLD_CUP_LEAGUE_ID),
    season: String(options.season),
    timezone: SCHEDULE_TIMEZONE,
  });

  if (options.from) params.set('from', options.from);
  if (options.to) params.set('to', options.to);

  const useProxy = !API_FOOTBALL_DIRECT;
  const url = `${useProxy ? API_FOOTBALL_BASE : API_FOOTBALL_ORIGIN}/fixtures?${params}`;

  const headers: HeadersInit = { Accept: 'application/json' };
  if (!useProxy && API_FOOTBALL_KEY) {
    headers['x-apisports-key'] = API_FOOTBALL_KEY;
  }

  const response = await fetch(url, { headers });

  if (!response.ok) {
    throw new Error(`API-Football HTTP ${response.status}`);
  }

  const payload = (await response.json()) as ApiFootballFixturesResponse;
  const apiError = parseApiErrors(payload);

  if (apiError) {
    throw new Error(apiError);
  }

  return sortFixtures(payload.response).map((item) => mapFixtureToMatch(item));
}

function pickDisplayFixtures(all: Match[]): Match[] {
  const now = Date.now();

  const upcoming = all.filter((m) => {
    if (!m.kickoffAt) return true;
    return new Date(m.kickoffAt).getTime() >= now - 3 * 60 * 60 * 1000;
  });

  const sorted = [...upcoming].sort(
    (a, b) => new Date(a.kickoffAt ?? 0).getTime() - new Date(b.kickoffAt ?? 0).getTime(),
  );

  if (sorted.length > 0) return sorted.slice(0, 8);
  return all.slice(0, 8);
}

function demoResult(notice: ScheduleNotice, labelKey: ScheduleLabelKey): ScheduleResult {
  return {
    matches: FALLBACK_MATCHES,
    source: 'fallback',
    notice,
    labelKey,
  };
}

export async function getUpcomingMatches(): Promise<ScheduleResult> {
  const hasKeyOrProxy = Boolean(API_FOOTBALL_KEY) || API_FOOTBALL_BASE.startsWith('/api/');

  if (!hasKeyOrProxy && !API_FOOTBALL_DIRECT) {
    return demoResult('demo_no_key', 'demoNoKey');
  }

  try {
    let all = await fetchFixturesForSeason({ season: WORLD_CUP_SEASON });
    let matches = pickDisplayFixtures(all);

    if (matches.length === 0) {
      const now = new Date();
      const from = toDateStringInTimezone(now, SCHEDULE_TIMEZONE);
      const to = toDateStringInTimezone(new Date(now.getTime() + 7 * 86_400_000), SCHEDULE_TIMEZONE);
      all = await fetchFixturesForSeason({ season: WORLD_CUP_SEASON, from, to });
      matches = pickDisplayFixtures(all);
    }

    if (matches.length === 0) {
      return demoResult('demo_empty', 'demoEmpty');
    }

    return {
      matches,
      source: 'api',
      notice: 'live_2026',
      labelKey: 'live2026',
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Schedule fetch failed';

    if (isSeasonAccessError(message)) {
      return demoResult('demo_season_locked', 'demoSeasonLocked');
    }

    return demoResult('demo_error', 'demoError');
  }
}
