import { useTranslation } from '../i18n';
import '../styles/step-progress.css';

interface StepProgressProps {
  current: 1 | 2 | 3;
}

const STEPS = [
  { num: 1, key: 'pickMatch' as const },
  { num: 2, key: 'pickResult' as const },
  { num: 3, key: 'pickForfeit' as const },
];

export function StepProgress({ current }: StepProgressProps) {
  const { t } = useTranslation();

  return (
    <nav className="step-progress" aria-label="Progress">
      {STEPS.map((step, i) => {
        const done = step.num < current;
        const active = step.num === current;
        return (
          <div
            key={step.num}
            className={`step-progress__item ${done ? 'step-progress__item--done' : ''} ${active ? 'step-progress__item--active' : ''}`}
          >
            <div className="step-progress__dot">
              {done ? '✓' : step.num}
            </div>
            <span className="step-progress__label">
              {t.steps[step.key]}
            </span>
            {i < STEPS.length - 1 && <div className="step-progress__line" />}
          </div>
        );
      })}
    </nav>
  );
}
