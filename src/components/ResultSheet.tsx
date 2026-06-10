import { useEffect, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import type { Match, PredictionSide, ProphecyResult } from '../types';
import { useTranslation } from '../i18n';
import { getPredictionLabel } from '../utils/predictionLabel';
import { ProphecyPoster } from './ProphecyPoster';
import { SharePanel } from './SharePanel';
import '../styles/result-sheet.css';

interface ResultSheetProps {
  open: boolean;
  match: Match;
  prediction: PredictionSide;
  punishment: string;
  result: ProphecyResult;
  onClose: () => void;
  onRegenerate: () => void;
}

export function ResultSheet({
  open,
  match,
  prediction,
  punishment,
  result,
  onClose,
  onRegenerate,
}: ResultSheetProps) {
  const { t, locale, fmt } = useTranslation();
  const scrollRef = useRef<HTMLDivElement>(null);

  const pickLabel = useMemo(
    () => getPredictionLabel(match, prediction, t, locale),
    [match, prediction, t, locale],
  );

  const shareTitle = `${t.hero.title} ${t.hero.titleAccent}`;
  const shareText = fmt(t.summary.template, { pick: pickLabel, forfeit: punishment });

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  if (!open) return null;

  return createPortal(
    <div className="result-modal" role="dialog" aria-modal="true" aria-labelledby="result-modal-title">
      <button type="button" className="result-modal__backdrop" onClick={onClose} aria-label={t.result.close} />

      <div className="result-modal__frame">
        <header className="result-modal__header">
          <div>
            <p className="result-modal__eyebrow">{t.common.fifaWorldCup}</p>
            <h2 id="result-modal-title" className="result-modal__title">{t.result.title}</h2>
          </div>
          <button type="button" className="result-modal__close" onClick={onClose}>
            ✕
          </button>
        </header>

        <div className="result-modal__scroll" ref={scrollRef}>
          <ProphecyPoster
            match={match}
            prediction={prediction}
            punishment={punishment}
            result={result}
            pickLabel={pickLabel}
          />

          <button type="button" className="result-modal__regen" onClick={onRegenerate}>
            ↻ {t.result.regenerate}
          </button>
        </div>

        <div className="result-modal__dock">
          <SharePanel shareTitle={shareTitle} shareText={shareText} prominent />
        </div>
      </div>
    </div>,
    document.body,
  );
}
