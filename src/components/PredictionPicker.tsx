import type { Match, PredictionSide } from '../types';
import { useTranslation } from '../i18n';
import { getPredictionLabel } from '../utils/predictionLabel';
import { FlagIcon } from './FlagIcon';
import '../styles/prediction-picker.css';

interface PredictionPickerProps {
  match: Match;
  selected: PredictionSide | null;
  onSelect: (side: PredictionSide) => void;
}

export function PredictionPicker({ match, selected, onSelect }: PredictionPickerProps) {
  const { t, locale } = useTranslation();

  const options: { side: PredictionSide; label: string; sub: string; iso2?: string }[] = [
    {
      side: 'home',
      label: getPredictionLabel(match, 'home', t, locale),
      sub: t.prediction.homeSub,
      iso2: match.home.iso2,
    },
    { side: 'draw', label: t.prediction.draw, sub: t.prediction.drawSub },
    {
      side: 'away',
      label: getPredictionLabel(match, 'away', t, locale),
      sub: t.prediction.awaySub,
      iso2: match.away.iso2,
    },
  ];

  return (
    <section className="panel prediction-picker">
      <header className="panel__header">
        <span className="panel__badge">{t.steps.step} 02</span>
        <h2 className="panel__title">{t.steps.pickResult}</h2>
        <p className="panel__subtitle">{t.steps.pickResultSub}</p>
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
              {opt.iso2 && (
                <FlagIcon iso2={opt.iso2} size={28} className="prediction-chip__flag-img" />
              )}
              <span className="prediction-chip__label">{opt.label}</span>
              <span className="prediction-chip__sub">{opt.sub}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
