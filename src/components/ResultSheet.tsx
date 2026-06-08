import { useEffect, useRef } from 'react';
import type { Match, PredictionSide, ProphecyResult } from '../types';
import { ProphecyPoster } from './ProphecyPoster';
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
  const sheetRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (open) {
      sheetRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [open, result]);

  if (!open) return null;

  return (
    <section className="result-sheet" ref={sheetRef} aria-live="polite">
      <div className="result-sheet__header">
        <h2 className="result-sheet__title">🔮 神棍预言已生成</h2>
        <button type="button" className="result-sheet__close" onClick={onClose}>
          收起
        </button>
      </div>

      <ProphecyPoster
        match={match}
        prediction={prediction}
        punishment={punishment}
        result={result}
      />

      <div className="result-sheet__actions">
        <button type="button" className="result-sheet__btn result-sheet__btn--ghost" onClick={onRegenerate}>
          再算一卦
        </button>
        <button type="button" className="result-sheet__btn result-sheet__btn--primary" onClick={onClose}>
          截图发朋友圈
        </button>
      </div>
      <p className="result-sheet__hint">长按上方军令状保存图片 · 猜错请自觉兑现惩罚</p>
    </section>
  );
}
