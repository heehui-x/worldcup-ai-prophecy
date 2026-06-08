import { useMemo, useState } from 'react';
import { BackgroundEffects } from '../components/BackgroundEffects';
import { MatchSelector } from '../components/MatchSelector';
import { PredictionPicker } from '../components/PredictionPicker';
import { PunishmentPicker } from '../components/PunishmentPicker';
import { ResultSheet } from '../components/ResultSheet';
import { TONIGHT_MATCHES } from '../data/matches';
import { PUNISHMENT_OPTIONS, type PunishmentId } from '../data/punishments';
import { generateProphecy } from '../services/prophecy';
import type { PredictionSide, ProphecyResult } from '../types';
import { getPredictionLabel } from '../utils/predictionLabel';
import '../styles/home.css';

export function HomePage() {
  const [selectedMatchId, setSelectedMatchId] = useState(TONIGHT_MATCHES[0].id);
  const [prediction, setPrediction] = useState<PredictionSide | null>(null);
  const [punishmentId, setPunishmentId] = useState<PunishmentId>(PUNISHMENT_OPTIONS[0].id);
  const [customPunishment, setCustomPunishment] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<ProphecyResult | null>(null);
  const [showResult, setShowResult] = useState(false);

  const selectedMatch = useMemo(
    () => TONIGHT_MATCHES.find((m) => m.id === selectedMatchId) ?? TONIGHT_MATCHES[0],
    [selectedMatchId],
  );

  const punishmentLabel = useMemo(() => {
    if (punishmentId === 'custom') {
      return customPunishment.trim() || '自定义惩罚';
    }
    return PUNISHMENT_OPTIONS.find((p) => p.id === punishmentId)?.label ?? '';
  }, [punishmentId, customPunishment]);

  const canGenerate =
    prediction !== null &&
    (punishmentId !== 'custom' || customPunishment.trim().length >= 2);

  const handleGenerate = async () => {
    if (!canGenerate || prediction === null) return;

    setIsGenerating(true);
    setShowResult(false);

    try {
      const prophecy = await generateProphecy({
        match: selectedMatch,
        prediction,
        punishment: punishmentLabel,
      });
      setResult(prophecy);
      setShowResult(true);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="home">
      <BackgroundEffects />

      <header className="home__hero">
        <div className="home__hero-tag">
          <span className="home__pulse" />
          2026 FIFA WORLD CUP · AI PROPHECY
        </div>
        <h1 className="home__title">
          <span className="home__title-line">天台</span>
          <span className="home__title-accent">军令状</span>
        </h1>
        <p className="home__desc">
          神棍式 AI 预测 · 输了就认 · 赢了发朋友圈
        </p>
        <div className="home__trophy-row">
          <span>🏆</span>
          <span className="home__trophy-divider" />
          <span>⚽</span>
          <span className="home__trophy-divider" />
          <span>🔮</span>
        </div>
      </header>

      <main className="home__main">
        <MatchSelector
          matches={TONIGHT_MATCHES}
          selectedId={selectedMatchId}
          onSelect={(id) => {
            setSelectedMatchId(id);
            setShowResult(false);
          }}
        />

        <PredictionPicker
          match={selectedMatch}
          selected={prediction}
          onSelect={(side) => {
            setPrediction(side);
            setShowResult(false);
          }}
        />

        <PunishmentPicker
          selectedId={punishmentId}
          customText={customPunishment}
          onSelect={(id) => {
            setPunishmentId(id);
            setShowResult(false);
          }}
          onCustomChange={(text) => {
            setCustomPunishment(text);
            setShowResult(false);
          }}
        />

        <section className="home__summary">
          <div className="summary-card">
            <span className="summary-card__label">当前军令</span>
            <p className="summary-card__text">
              我押{' '}
              <strong>
                {prediction !== null
                  ? getPredictionLabel(selectedMatch, prediction)
                  : '???'}
              </strong>
              ，输了就{' '}
              <strong className="summary-card__punish">{punishmentLabel || '???'}</strong>
            </p>
          </div>
        </section>

        <button
          type="button"
          className={`generate-btn ${isGenerating ? 'generate-btn--loading' : ''}`}
          disabled={!canGenerate || isGenerating}
          onClick={handleGenerate}
        >
          <span className="generate-btn__glow" />
          <span className="generate-btn__content">
            {isGenerating ? (
              <>
                <span className="generate-btn__spinner" />
                神棍正在通灵…
              </>
            ) : (
              <>
                <span className="generate-btn__icon">🔮</span>
                开启神棍预测 · 生成军令状
              </>
            )}
          </span>
        </button>

        {result && prediction !== null && (
          <ResultSheet
            open={showResult}
            match={selectedMatch}
            prediction={prediction}
            punishment={punishmentLabel}
            result={result}
            onClose={() => setShowResult(false)}
            onRegenerate={handleGenerate}
          />
        )}
      </main>

      <footer className="home__footer">
        <div className="home__qr-placeholder">
          <div className="home__qr-box">
            <span>QR</span>
          </div>
          <p>扫码体验 · 分享你的天台时刻</p>
        </div>
      </footer>
    </div>
  );
}
