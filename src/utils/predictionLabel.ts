import type { TranslationDict } from '../i18n/types';
import type { Locale } from '../i18n/types';
import type { Match, PredictionSide, Team } from '../types';
import { translateTeamName } from '../i18n/teams';

export function getLocalizedTeamName(team: Team, locale: Locale): string {
  return translateTeamName(team.name, locale);
}

export function getPredictionLabel(
  match: Match,
  side: PredictionSide,
  t: TranslationDict,
  locale: Locale,
): string {
  if (side === 'home') {
    return t.prediction.homeWin.replace('{{team}}', getLocalizedTeamName(match.home, locale));
  }
  if (side === 'away') {
    return t.prediction.awayWin.replace('{{team}}', getLocalizedTeamName(match.away, locale));
  }
  return t.prediction.draw;
}

export function getPredictedTeamName(match: Match, side: PredictionSide, locale: Locale): string {
  if (side === 'home') return getLocalizedTeamName(match.home, locale);
  if (side === 'away') return getLocalizedTeamName(match.away, locale);
  return 'Draw';
}
