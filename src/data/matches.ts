import type { Match } from '../types';

export const TONIGHT_MATCHES: Match[] = [
  {
    id: 'mex-zaf',
    home: { id: 'mex', name: '墨西哥', flag: '🇲🇽', code: 'MEX' },
    away: { id: 'zaf', name: '南非', flag: '🇿🇦', code: 'ZAF' },
    kickoff: '今晚 21:00',
    group: 'A 组',
  },
  {
    id: 'kor-mar',
    home: { id: 'kor', name: '韩国', flag: '🇰🇷', code: 'KOR' },
    away: { id: 'mar', name: '摩洛哥', flag: '🇲🇦', code: 'MAR' },
    kickoff: '今晚 23:30',
    group: 'B 组',
  },
  {
    id: 'bra-arg',
    home: { id: 'bra', name: '巴西', flag: '🇧🇷', code: 'BRA' },
    away: { id: 'arg', name: '阿根廷', flag: '🇦🇷', code: 'ARG' },
    kickoff: '明晨 03:00',
    group: 'H 组',
  },
];
