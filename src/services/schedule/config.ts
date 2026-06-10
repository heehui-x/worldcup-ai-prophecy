export const WORLD_CUP_LEAGUE_ID = 1;
export const WORLD_CUP_SEASON = Number(import.meta.env.VITE_API_FOOTBALL_SEASON) || 2026;
export const SCHEDULE_TIMEZONE =
  import.meta.env.VITE_SCHEDULE_TIMEZONE ?? 'Asia/Shanghai';

export const API_FOOTBALL_BASE =
  import.meta.env.VITE_API_FOOTBALL_PROXY ?? '/api/football';

export const API_FOOTBALL_KEY = import.meta.env.VITE_API_FOOTBALL_KEY ?? '';

/** Direct browser calls expose the key — use only for quick tests. */
export const API_FOOTBALL_DIRECT =
  import.meta.env.VITE_API_FOOTBALL_DIRECT === 'true';

export const API_FOOTBALL_ORIGIN = 'https://v3.football.api-sports.io';

/** Official guide: fixtures?league=1&season=2026 returns all 104 WC matches. */
export const WC_2026_GUIDE =
  'https://www.api-football.com/news/post/fifa-world-cup-2026-guide-to-using-data-with-api-sports';
