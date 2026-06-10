import type { Match } from '../types';
import type { ScheduleSource } from '../services/schedule/types';
import { useTranslation } from '../i18n';
import { FlagIcon } from './FlagIcon';
import '../styles/match-selector.css';

interface MatchSelectorProps {
  matches: Match[];
  selectedId: string;
  loading?: boolean;
  scheduleSource?: ScheduleSource | 'idle';
  scheduleLabel?: string | null;
  onSelect: (matchId: string) => void;
}

export function MatchSelector({
  matches,
  selectedId,
  loading = false,
  scheduleSource = 'idle',
  scheduleLabel,
  onSelect,
}: MatchSelectorProps) {
  const { t, teamName, groupLabel } = useTranslation();

  const chipClass =
    scheduleSource === 'api'
      ? 'match-selector__chip match-selector__chip--live'
      : 'match-selector__chip match-selector__chip--fallback';

  return (
    <section className="panel match-selector">
      <header className="panel__header">
        <span className="panel__badge">{t.steps.step} 01</span>
        <h2 className="panel__title">{t.steps.pickMatch}</h2>
        <p className="panel__subtitle">{t.steps.pickMatchSub}</p>
        <div className="match-selector__status">
          {loading && (
            <span className="match-selector__chip match-selector__chip--loading">
              {t.schedule.loading}
            </span>
          )}
          {!loading && scheduleLabel && <span className={chipClass}>{scheduleLabel}</span>}
        </div>
      </header>

      <div className="match-selector__list">
        {loading &&
          Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="match-card match-card--skeleton" aria-hidden="true">
              <div className="match-card__skeleton-line match-card__skeleton-line--short" />
              <div className="match-card__skeleton-teams">
                <span className="match-card__skeleton-circle" />
                <span className="match-card__skeleton-vs" />
                <span className="match-card__skeleton-circle" />
              </div>
            </div>
          ))}

        {!loading &&
          matches.map((match) => {
            const active = match.id === selectedId;
            return (
              <button
                key={match.id}
                type="button"
                className={`match-card ${active ? 'match-card--active' : ''}`}
                onClick={() => onSelect(match.id)}
              >
                <div className="match-card__meta">
                  <span className="match-card__group">{groupLabel(match.group)}</span>
                  <span className="match-card__time">{match.kickoff}</span>
                </div>

                <div className="match-card__teams">
                  <div className="match-card__team">
                    <FlagIcon iso2={match.home.iso2} size={32} className="match-card__flag-img" />
                    <span className="match-card__name">{teamName(match.home.name)}</span>
                  </div>

                  <div className="match-card__vs">
                    <span>{t.common.vs}</span>
                    <div className="match-card__vs-ring" />
                  </div>

                  <div className="match-card__team match-card__team--away">
                    <FlagIcon iso2={match.away.iso2} size={32} className="match-card__flag-img" />
                    <span className="match-card__name">{teamName(match.away.name)}</span>
                  </div>
                </div>

                {match.venue && <p className="match-card__venue">{match.venue}</p>}

                {active && <div className="match-card__active-bar" />}
              </button>
            );
          })}
      </div>
    </section>
  );
}
