import type { Locale, TranslationDict } from '../i18n/types';
import { translateGroupLabel } from '../i18n/groups';
import type { Match, PredictionSide, ProphecyResult } from '../types';
import { getLocalizedTeamName, getPredictionLabel } from '../utils/predictionLabel';
import { interpolate } from '../i18n/utils';

export interface GenerateProphecyInput {
  match: Match;
  prediction: PredictionSide;
  punishment: string;
  locale: Locale;
  t: TranslationDict;
}

function pickRandom<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

export async function generateProphecy(input: GenerateProphecyInput): Promise<ProphecyResult> {
  const { match, prediction, punishment, locale, t } = input;
  const pick = getPredictionLabel(match, prediction, t, locale);
  const confidence = 86 + Math.floor(Math.random() * 13);

  await new Promise((resolve) => setTimeout(resolve, 900));

  const prophecyText = interpolate(pickRandom(t.prophecy.bodies), {
    opener: pickRandom(t.prophecy.openers),
    home: getLocalizedTeamName(match.home, locale),
    homeFlag: match.home.flag,
    away: getLocalizedTeamName(match.away, locale),
    awayFlag: match.away.flag,
    pick,
    kickoff: match.kickoff,
    group: translateGroupLabel(match.group, t),
    punishment,
    confidence,
    detail: pickRandom(t.prophecy.details),
  });

  return { prophecyText, confidence };
}
