import type { Match, PredictionSide, ProphecyResult } from '../types';
import { useTranslation } from '../i18n';
import { WorldCup2026Logo } from './WorldCup2026Logo';
import { FlagIcon } from './FlagIcon';
import '../styles/poster.css';

interface ProphecyPosterProps {
  match: Match;
  prediction: PredictionSide;
  punishment: string;
  result: ProphecyResult;
  pickLabel: string;
}

export function ProphecyPoster({ match, punishment, result, pickLabel }: ProphecyPosterProps) {
  const { t, teamName, groupLabel } = useTranslation();

  return (
    <article className="prophecy-poster" id="prophecy-poster">
      <div className="prophecy-poster__corner prophecy-poster__corner--tl" />
      <div className="prophecy-poster__corner prophecy-poster__corner--tr" />
      <div className="prophecy-poster__corner prophecy-poster__corner--bl" />
      <div className="prophecy-poster__corner prophecy-poster__corner--br" />

      <header className="prophecy-poster__header">
        <div className="prophecy-poster__logo-wrap">
          <WorldCup2026Logo size={88} showTitle={false} />
        </div>
        <span className="prophecy-poster__stamp">{t.poster.stamp}</span>
        <h3 className="prophecy-poster__title">{t.poster.title}</h3>
        <p className="prophecy-poster__meta">{t.common.fifaWorldCup} · {groupLabel(match.group)}</p>
      </header>

      <div className="prophecy-poster__match">
        <div className="prophecy-poster__team">
          <FlagIcon iso2={match.home.iso2} size={36} className="prophecy-poster__flag-img" />
          <span>{teamName(match.home.name)}</span>
        </div>
        <div className="prophecy-poster__vs">{t.common.vs}</div>
        <div className="prophecy-poster__team">
          <FlagIcon iso2={match.away.iso2} size={36} className="prophecy-poster__flag-img" />
          <span>{teamName(match.away.name)}</span>
        </div>
      </div>

      <div className="prophecy-poster__bet">
        <div className="prophecy-poster__bet-row">
          <span className="prophecy-poster__bet-label">{t.poster.pick}</span>
          <strong>{pickLabel}</strong>
        </div>
        <div className="prophecy-poster__bet-row">
          <span className="prophecy-poster__bet-label">{t.poster.forfeit}</span>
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
          <span>{t.poster.confidence}</span>
          <strong>{result.confidence}%</strong>
        </div>
        <div className="prophecy-poster__qr">
          <div className="prophecy-poster__qr-box">{t.common.qr}</div>
          <span>{t.poster.scan}</span>
        </div>
      </footer>

      <p className="prophecy-poster__disclaimer">{t.poster.disclaimer}</p>
    </article>
  );
}
