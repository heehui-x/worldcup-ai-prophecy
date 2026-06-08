import type { Match } from '../types';
import '../styles/match-selector.css';

interface MatchSelectorProps {
  matches: Match[];
  selectedId: string;
  onSelect: (matchId: string) => void;
}

export function MatchSelector({ matches, selectedId, onSelect }: MatchSelectorProps) {
  return (
    <section className="panel match-selector">
      <header className="panel__header">
        <span className="panel__badge">STEP 01</span>
        <h2 className="panel__title">选择今晚对决</h2>
        <p className="panel__subtitle">Pick your battlefield tonight</p>
      </header>

      <div className="match-selector__list">
        {matches.map((match) => {
          const active = match.id === selectedId;
          return (
            <button
              key={match.id}
              type="button"
              className={`match-card ${active ? 'match-card--active' : ''}`}
              onClick={() => onSelect(match.id)}
            >
              <div className="match-card__meta">
                <span className="match-card__group">{match.group}</span>
                <span className="match-card__time">{match.kickoff}</span>
              </div>

              <div className="match-card__teams">
                <div className="match-card__team">
                  <span className="match-card__flag">{match.home.flag}</span>
                  <span className="match-card__name">{match.home.name}</span>
                </div>

                <div className="match-card__vs">
                  <span>VS</span>
                  <div className="match-card__vs-ring" />
                </div>

                <div className="match-card__team match-card__team--away">
                  <span className="match-card__flag">{match.away.flag}</span>
                  <span className="match-card__name">{match.away.name}</span>
                </div>
              </div>

              {active && <div className="match-card__active-bar" />}
            </button>
          );
        })}
      </div>
    </section>
  );
}
