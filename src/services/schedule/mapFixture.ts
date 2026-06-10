import type { Match, Team } from '../../types';
import type { ApiFootballFixtureItem } from './types';
import { iso2ToFlagEmoji, parseGroupLabel, formatKickoffLabel, toIso2 } from './formatters';
import { SCHEDULE_TIMEZONE } from './config';

const TEAM_ISO2: Record<string, string> = {
  Mexico: 'MX',
  'South Africa': 'ZA',
  'Korea Republic': 'KR',
  Morocco: 'MA',
  Brazil: 'BR',
  Argentina: 'AR',
  France: 'FR',
  Germany: 'DE',
  Spain: 'ES',
  England: 'GB',
  Portugal: 'PT',
  Netherlands: 'NL',
  USA: 'US',
  Canada: 'CA',
  Japan: 'JP',
  Croatia: 'HR',
};

function slugify(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

function resolveIso2(team: ApiFootballFixtureItem['teams']['home'], side: 'home' | 'away'): string {
  if (TEAM_ISO2[team.name]) return TEAM_ISO2[team.name];
  const fromLogo = team.logo?.match(/\/([a-z]{2})\.(png|svg|jpg)/i)?.[1];
  if (fromLogo) return fromLogo.toUpperCase();
  return side === 'home' ? 'XX' : 'XX';
}

function mapTeam(apiTeam: ApiFootballFixtureItem['teams']['home'], iso2: string): Team {
  const code = iso2 === 'XX' ? (apiTeam.name.slice(0, 3).toUpperCase()) : iso2;
  return {
    id: slugify(apiTeam.name) || iso2.toLowerCase(),
    name: apiTeam.name,
    iso2,
    flag: iso2ToFlagEmoji(iso2),
    code: toIso2(code),
  };
}

export function mapFixtureToMatch(item: ApiFootballFixtureItem, locale = 'en'): Match {
  const homeIso2 = resolveIso2(item.teams.home, 'home');
  const awayIso2 = resolveIso2(item.teams.away, 'away');

  return {
    id: String(item.fixture.id),
    home: mapTeam(item.teams.home, homeIso2),
    away: mapTeam(item.teams.away, awayIso2),
    kickoff: formatKickoffLabel(item.fixture.date, SCHEDULE_TIMEZONE, locale),
    kickoffAt: item.fixture.date,
    group: parseGroupLabel(item.league.round),
    venue: item.fixture.venue?.name,
  };
}

export function isUpcomingFixture(item: ApiFootballFixtureItem): boolean {
  return ['NS', 'TBD', '1H', 'HT', '2H', 'ET', 'P', 'BT'].includes(item.fixture.status.short);
}

export function sortFixtures(items: ApiFootballFixtureItem[]): ApiFootballFixtureItem[] {
  return [...items].sort((a, b) => a.fixture.timestamp - b.fixture.timestamp);
}
