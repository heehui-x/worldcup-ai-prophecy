import type { Match, PredictionSide } from '../types';

export function getPredictionLabel(match: Match, side: PredictionSide): string {
  if (side === 'home') return `${match.home.name} 胜`;
  if (side === 'away') return `${match.away.name} 胜`;
  return '平局';
}

export function getPredictedTeamName(match: Match, side: PredictionSide): string {
  if (side === 'home') return match.home.name;
  if (side === 'away') return match.away.name;
  return '双方';
}
