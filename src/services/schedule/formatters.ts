const ISO3_TO_ISO2: Record<string, string> = {
  MEX: 'MX',
  RSA: 'ZA',
  ZAF: 'ZA',
  KOR: 'KR',
  MAR: 'MA',
  BRA: 'BR',
  ARG: 'AR',
  FRA: 'FR',
  GER: 'DE',
  DEU: 'DE',
  ESP: 'ES',
  ENG: 'GB',
  POR: 'PT',
  NED: 'NL',
  USA: 'US',
  CAN: 'CA',
  JPN: 'JP',
  CRO: 'HR',
  HOM: 'XX',
  AWY: 'XX',
};

export function toIso2(code: string): string {
  const upper = code.toUpperCase();
  if (upper.length === 2) return upper;
  return ISO3_TO_ISO2[upper] ?? upper.slice(0, 2);
}

/** ISO 3166-1 alpha-2 → flag emoji */
export function iso2ToFlagEmoji(iso2: string): string {
  if (!iso2 || iso2.length !== 2 || iso2 === 'XX') return '⚽';
  return [...iso2.toUpperCase()]
    .map((char) => String.fromCodePoint(127397 + char.charCodeAt(0)))
    .join('');
}

/** @deprecated use iso2ToFlagEmoji(toIso2(code)) */
export function countryCodeToFlag(code: string): string {
  return iso2ToFlagEmoji(toIso2(code));
}

export function formatKickoffLabel(isoDate: string, timezone: string, locale: string): string {
  const kickoff = new Date(isoDate);

  const dateFmt = new Intl.DateTimeFormat(locale, {
    timeZone: timezone,
    month: 'short',
    day: 'numeric',
  });

  const timeFmt = new Intl.DateTimeFormat(locale, {
    timeZone: timezone,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  return `${dateFmt.format(kickoff)} · ${timeFmt.format(kickoff)}`;
}

export function parseGroupLabel(round?: string): string {
  if (!round) return 'World Cup';
  const match = round.match(/Group\s+([A-L])/i);
  if (match) return `Group ${match[1].toUpperCase()}`;
  if (round.includes('Round of 16')) return 'Round of 16';
  if (round.includes('Quarter')) return 'Quarter-finals';
  if (round.includes('Semi')) return 'Semi-finals';
  if (round.includes('Final')) return 'Final';
  return round;
}

export function toDateStringInTimezone(date: Date, timezone: string): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: timezone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date);
}
