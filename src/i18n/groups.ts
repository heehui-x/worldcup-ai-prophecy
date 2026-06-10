import type { TranslationDict } from './types';
import { interpolate } from './utils';

export function translateGroupLabel(
  group: string,
  t: TranslationDict,
): string {
  const letterMatch = group.match(/^Group ([A-L])$/i);
  if (letterMatch) {
    return interpolate(t.groups.groupLetter, { letter: letterMatch[1].toUpperCase() });
  }
  if (group === 'World Cup') return t.groups.worldCup;
  if (group === 'Round of 16') return t.groups.roundOf16;
  if (group === 'Quarter-finals') return t.groups.quarterFinals;
  if (group === 'Semi-finals') return t.groups.semiFinals;
  if (group === 'Final') return t.groups.final;
  return group;
}
