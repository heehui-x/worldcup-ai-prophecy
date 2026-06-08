import type { Match, PredictionSide } from '../types';
import '../styles/prediction-picker.css';

interface PredictionPickerProps {
  match: Match;
  selected: PredictionSide | null;
  onSelect: (side: PredictionSide) => void;
}

export function PredictionPicker({ match, selected, onSelect }: PredictionPickerProps) {
  const options: { side: PredictionSide; label: string; sub: string; flag?: string }[] = [
    { side: 'home', label: `${match.home.name} 胜`, sub: '主队狂飙', flag: match.home.flag },
    { side: 'draw', label: '平局', sub: '玄学守恒' },
    { side: 'away', label: `${match.away.name} 胜`, sub: '客队逆袭', flag: match.away.flag },
  ];

  return (
    <section className="panel prediction-picker">
      <header className="panel__header">
        <span className="panel__badge">STEP 02</span>
        <h2 className="panel__title">押注赛果</h2>
        <p className="panel__subtitle">Where does your gut point?</p>
      </header>

      <div className="prediction-picker__grid">
        {options.map((opt) => {
          const active = selected === opt.side;
          return (
            <button
              key={opt.side}
              type="button"
              className={`prediction-chip ${active ? 'prediction-chip--active' : ''}`}
              onClick={() => onSelect(opt.side)}
            >
              {opt.flag && <span className="prediction-chip__flag">{opt.flag}</span>}
              <span className="prediction-chip__label">{opt.label}</span>
              <span className="prediction-chip__sub">{opt.sub}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
