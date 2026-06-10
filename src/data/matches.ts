import type { Match } from '../types';

export const FALLBACK_MATCHES: Match[] = [
  {
    id: 'mex-zaf',
    home: { id: 'mex', name: 'Mexico', iso2: 'MX', flag: '🇲🇽', code: 'MX' },
    away: { id: 'zaf', name: 'South Africa', iso2: 'ZA', flag: '🇿🇦', code: 'ZA' },
    kickoff: '21:00',
    group: 'Group A',
  },
  {
    id: 'kor-mar',
    home: { id: 'kor', name: 'Korea Republic', iso2: 'KR', flag: '🇰🇷', code: 'KR' },
    away: { id: 'mar', name: 'Morocco', iso2: 'MA', flag: '🇲🇦', code: 'MA' },
    kickoff: '23:30',
    group: 'Group B',
  },
  {
    id: 'bra-arg',
    home: { id: 'bra', name: 'Brazil', iso2: 'BR', flag: '🇧🇷', code: 'BR' },
    away: { id: 'arg', name: 'Argentina', iso2: 'AR', flag: '🇦🇷', code: 'AR' },
    kickoff: '03:00',
    group: 'Group H',
  },
];

export const TONIGHT_MATCHES = FALLBACK_MATCHES;
