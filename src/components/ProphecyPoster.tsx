import type { Match, PredictionSide, ProphecyResult } from '../types';
import { getPredictionLabel } from '../utils/predictionLabel';
import '../styles/poster.css';

interface ProphecyPosterProps {
  match: Match;
  prediction: PredictionSide;
  punishment: string;
  result: ProphecyResult;
}

export function ProphecyPoster({ match, prediction, punishment, result }: ProphecyPosterProps) {
  const pickLabel = getPredictionLabel(match, prediction);

  return (
    <article className="prophecy-poster" id="prophecy-poster">
      <div className="prophecy-poster__corner prophecy-poster__corner--tl" />
      <div className="prophecy-poster__corner prophecy-poster__corner--tr" />
      <div className="prophecy-poster__corner prophecy-poster__corner--bl" />
      <div className="prophecy-poster__corner prophecy-poster__corner--br" />

      <header className="prophecy-poster__header">
        <span className="prophecy-poster__stamp">军令状</span>
        <h3 className="prophecy-poster__title">天台神棍 · 赛事预言书</h3>
        <p className="prophecy-poster__meta">2026 FIFA WORLD CUP · {match.group}</p>
      </header>

      <div className="prophecy-poster__match">
        <div className="prophecy-poster__team">
          <span className="prophecy-poster__flag">{match.home.flag}</span>
          <span>{match.home.name}</span>
        </div>
        <div className="prophecy-poster__vs">VS</div>
        <div className="prophecy-poster__team">
          <span className="prophecy-poster__flag">{match.away.flag}</span>
          <span>{match.away.name}</span>
        </div>
      </div>

      <div className="prophecy-poster__bet">
        <div className="prophecy-poster__bet-row">
          <span className="prophecy-poster__bet-label">押注</span>
          <strong>{pickLabel}</strong>
        </div>
        <div className="prophecy-poster__bet-row">
          <span className="prophecy-poster__bet-label">惩罚</span>
          <strong className="prophecy-poster__bet-punish">{punishment}</strong>
        </div>
      </div>

      <blockquote className="prophecy-poster__quote">
        <span className="prophecy-poster__quote-mark">"</span>
        {result.prophecyText}
        <span className="prophecy-poster__quote-mark">"</span>
      </blockquote>

      <footer className="prophecy-poster__footer">
        <div className="prophecy-poster__confidence">
          <span>神棍置信度</span>
          <strong>{result.confidence}%</strong>
        </div>
        <div className="prophecy-poster__qr">
          <div className="prophecy-poster__qr-box">QR</div>
          <span>扫码立字据</span>
        </div>
      </footer>

      <p className="prophecy-poster__disclaimer">* 本预测纯属娱乐，输了请自觉履行军令</p>
    </article>
  );
}
