import type { Match, PredictionSide, ProphecyResult } from '../types';
import { getPredictionLabel, getPredictedTeamName } from '../utils/predictionLabel';

export interface GenerateProphecyInput {
  match: Match;
  prediction: PredictionSide;
  punishment: string;
}

const OPENERS = [
  '本座夜观天象，紫微南移，',
  '刚掐指一算，塔罗牌自己翻面，',
  '水晶球刚冒热气，',
  '天台的风告诉我，',
  'AI 神经网络与玄学共振，',
];

const BODY_TEMPLATES = [
  '{opener}{home}{homeFlag} 与 {away}{awayFlag} 此战，星象显示 {pick} 气运加身。{detail} 若敢反着押，宇宙会记小本本。',
  '{opener}本场 {kickoff} 开球，{pick} 胜率被本座算到 {confidence}%。{detail} 输了别找本座，找你的 {punishment} 去。',
  '{opener}{group} 暗流涌动，{pick} 将成今夜主旋律。{detail} 军令状已立：猜错就 {punishment}，朋友圈见。',
  '{opener}老夫观 {home} 队魂与 {away} 队运，最终指向 {pick}。{detail} 此预测含 0 科学、100% 节目效果。',
];

const DETAILS = [
  '进球数可能像奶茶珍珠一样随机弹出。',
  '上半场像悬疑片，下半场像喜剧片。',
  'VAR 可能会成为今晚最大的玄学变量。',
  '门将今晚的手感，决定你是英雄还是表情包。',
  '角球数量可能比你的心跳还快。',
];

function pickRandom<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

function fillTemplate(
  template: string,
  vars: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(vars[key] ?? ''));
}

export async function generateProphecy(input: GenerateProphecyInput): Promise<ProphecyResult> {
  const { match, prediction, punishment } = input;
  const pick = getPredictionLabel(match, prediction);
  const team = getPredictedTeamName(match, prediction);
  const confidence = 86 + Math.floor(Math.random() * 13);

  await new Promise((resolve) => setTimeout(resolve, 900));

  const prophecyText = fillTemplate(pickRandom(BODY_TEMPLATES), {
    opener: pickRandom(OPENERS),
    home: match.home.name,
    homeFlag: match.home.flag,
    away: match.away.name,
    awayFlag: match.away.flag,
    pick,
    team,
    kickoff: match.kickoff,
    group: match.group,
    punishment,
    confidence,
    detail: pickRandom(DETAILS),
  });

  return { prophecyText, confidence };
}
