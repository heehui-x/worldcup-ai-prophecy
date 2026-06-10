import { useEffect, useMemo, useState } from 'react';
import { BackgroundEffects } from '../components/BackgroundEffects';
import { LanguageSwitcher } from '../components/LanguageSwitcher';
import { MatchSelector } from '../components/MatchSelector';
import { PredictionPicker } from '../components/PredictionPicker';
import { PunishmentPicker } from '../components/PunishmentPicker';
import { ResultSheet } from '../components/ResultSheet';
import { StepProgress } from '../components/StepProgress';
import { WorldCup2026Logo } from '../components/WorldCup2026Logo';
import { PUNISHMENT_OPTIONS, type PunishmentId } from '../data/punishments';
import { useTranslation } from '../i18n';
import { useSchedule } from '../hooks/useSchedule';
import { generateProphecy } from '../services/prophecy';
import type { PredictionSide, ProphecyResult } from '../types';
import { getPredictionLabel } from '../utils/predictionLabel';
import '../styles/home.css';

export function HomePage() {
  const { t, fmt, locale, scheduleLabel } = useTranslation();
  const { matches, loading: scheduleLoading, source: scheduleSource, labelKey } = useSchedule();

  const [selectedMatchId, setSelectedMatchId] = useState('');
  const [prediction, setPrediction] = useState<PredictionSide | null>(null);
  const [punishmentId, setPunishmentId] = useState<PunishmentId>(PUNISHMENT_OPTIONS[0].id);
  const [customPunishment, setCustomPunishment] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<ProphecyResult | null>(null);
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    if (matches.length === 0) return;
    setSelectedMatchId((current) =>
      current && matches.some((m) => m.id === current) ? current : matches[0].id,
    );
  }, [matches]);

  const selectedMatch = useMemo(
    () => matches.find((m) => m.id === selectedMatchId) ?? matches[0],
    [matches, selectedMatchId],
  );

  const punishmentLabel = useMemo(() => {
    if (punishmentId === 'custom') {
      return customPunishment.trim() || t.punishment.customDefault;
    }
    return t.punishment[punishmentId];
  }, [punishmentId, customPunishment, t]);

  const canGenerate =
    Boolean(selectedMatch) &&
    prediction !== null &&
    (punishmentId !== 'custom' || customPunishment.trim().length >= 2);

  const currentStep: 1 | 2 | 3 = prediction === null ? 2 : 3;

  const handleGenerate = async () => {
    if (!canGenerate || prediction === null || !selectedMatch) return;

    setIsGenerating(true);
    setShowResult(false);

    try {
      const prophecy = await generateProphecy({
        match: selectedMatch,
        prediction,
        punishment: punishmentLabel,
        locale,
        t,
      });
      setResult(prophecy);
      setShowResult(true);
    } finally {
      setIsGenerating(false);
    }
  };

  const resetSelections = () => setShowResult(false);

  const scheduleStatusLabel = labelKey
    ? scheduleLabel(labelKey)
    : scheduleLoading
      ? t.schedule.loading
      : null;

  return (
    <div className="home">
      <LanguageSwitcher />
      <BackgroundEffects />

      <header className="home__hero">
        <div className="home__hero-bg" aria-hidden="true">26</div>
        <WorldCup2026Logo size={160} />
        <div className="home__hero-tag">
          <span className="home__pulse" />
          {t.hero.live}
        </div>
        <h1 className="home__title">
          <span className="home__title-line">{t.hero.title}</span>
          <span className="home__title-accent">{t.hero.titleAccent}</span>
        </h1>
        <p className="home__desc">{t.hero.desc}</p>
      </header>

      <StepProgress current={currentStep} />

      <main className="home__main">
        <MatchSelector
          matches={matches}
          selectedId={selectedMatchId}
          loading={scheduleLoading}
          scheduleSource={scheduleSource}
          scheduleLabel={scheduleStatusLabel}
          onSelect={(id) => {
            setSelectedMatchId(id);
            resetSelections();
          }}
        />

        {selectedMatch && (
          <>
            <PredictionPicker
              match={selectedMatch}
              selected={prediction}
              onSelect={(side) => {
                setPrediction(side);
                resetSelections();
              }}
            />

            <PunishmentPicker
              selectedId={punishmentId}
              customText={customPunishment}
              onSelect={(id) => {
                setPunishmentId(id);
                resetSelections();
              }}
              onCustomChange={(text) => {
                setCustomPunishment(text);
                resetSelections();
              }}
            />

            <section className="home__summary">
              <div className="summary-card">
                <span className="summary-card__label">{t.summary.label}</span>
                <p className="summary-card__text">
                  {fmt(t.summary.template, {
                    pick:
                      prediction !== null
                        ? getPredictionLabel(selectedMatch, prediction, t, locale)
                        : t.summary.unknown,
                    forfeit: punishmentLabel || t.summary.unknown,
                  })}
                </p>
              </div>
            </section>
          </>
        )}
      </main>

      {selectedMatch && !showResult && (
        <div className="home__sticky-bar">
          <button
            type="button"
            className={`generate-btn ${isGenerating ? 'generate-btn--loading' : ''}`}
            disabled={!canGenerate || isGenerating || scheduleLoading}
            onClick={handleGenerate}
          >
            <span className="generate-btn__shine" />
            <span className="generate-btn__content">
              {isGenerating ? (
                <>
                  <span className="generate-btn__spinner" />
                  {t.cta.generating}
                </>
              ) : (
                <>
                  <span className="generate-btn__icon">✦</span>
                  {t.cta.generate}
                </>
              )}
            </span>
          </button>
        </div>
      )}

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
    </div>
  );
}
