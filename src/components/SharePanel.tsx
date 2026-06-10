import { useState } from 'react';
import { useTranslation } from '../i18n';
import {
  buildShareText,
  copyPosterImage,
  downloadBlob,
  nativeSharePoster,
  openShareUrl,
  posterToBlob,
} from '../services/sharePoster';
import '../styles/share-panel.css';

interface SharePanelProps {
  posterElementId?: string;
  shareTitle: string;
  shareText: string;
  prominent?: boolean;
}

const SOCIAL = [
  { id: 'whatsapp' as const, icon: '💬', className: 'share-btn--wa' },
  { id: 'telegram' as const, icon: '✈️', className: 'share-btn--tg' },
  { id: 'twitter' as const, icon: '𝕏', className: 'share-btn--x' },
  { id: 'facebook' as const, icon: 'f', className: 'share-btn--fb' },
];

export function SharePanel({
  posterElementId = 'prophecy-poster',
  shareTitle,
  shareText,
  prominent = false,
}: SharePanelProps) {
  const { t } = useTranslation();
  const [status, setStatus] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [expanded, setExpanded] = useState(prominent);

  const getPosterEl = () => document.getElementById(posterElementId);
  const fullText = buildShareText(shareTitle, shareText);

  const run = async (action: () => Promise<void>) => {
    setBusy(true);
    setStatus(null);
    try {
      await action();
    } catch {
      setStatus(t.share.failed);
    } finally {
      setBusy(false);
    }
  };

  const handleDownload = () =>
    run(async () => {
      const el = getPosterEl();
      if (!el) throw new Error('missing poster');
      const blob = await posterToBlob(el);
      downloadBlob(blob, 'worldcup-bet-pact-2026.png');
    });

  const handleCopy = () =>
    run(async () => {
      const el = getPosterEl();
      if (!el) throw new Error('missing poster');
      await copyPosterImage(el);
      setStatus(t.share.copied);
    });

  const handleNative = () =>
    run(async () => {
      const el = getPosterEl();
      if (!el) throw new Error('missing poster');
      const ok = await nativeSharePoster(el, shareTitle, shareText);
      if (!ok) throw new Error('share unavailable');
    });

  const handleWhatsApp = () => {
    openShareUrl(`https://wa.me/?text=${encodeURIComponent(fullText)}`);
  };

  const handleTelegram = () => {
    openShareUrl(
      `https://t.me/share/url?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(fullText)}`,
    );
  };

  const handleTwitter = () => {
    openShareUrl(`https://twitter.com/intent/tweet?text=${encodeURIComponent(fullText)}`);
  };

  const handleFacebook = () => {
    openShareUrl(
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}&quote=${encodeURIComponent(fullText)}`,
    );
  };

  const socialHandlers = {
    whatsapp: handleWhatsApp,
    telegram: handleTelegram,
    twitter: handleTwitter,
    facebook: handleFacebook,
  };

  const socialLabels = {
    whatsapp: t.share.whatsapp,
    telegram: t.share.telegram,
    twitter: t.share.twitter,
    facebook: t.share.facebook,
  };

  return (
    <div className={`share-panel ${prominent ? 'share-panel--prominent' : ''}`}>
      {!expanded && (
        <button
          type="button"
          className="share-panel__hero-btn"
          onClick={() => setExpanded(true)}
        >
          <span className="share-panel__hero-icon">↗</span>
          {t.result.share}
        </button>
      )}

      {(expanded || prominent) && (
        <>
          <p className="share-panel__title">{t.share.title}</p>

          {'share' in navigator && (
            <button
              type="button"
              className="share-panel__native"
              disabled={busy}
              onClick={handleNative}
            >
              {t.share.native}
            </button>
          )}

          <div className="share-panel__social">
            {SOCIAL.map((s) => (
              <button
                key={s.id}
                type="button"
                className={`share-social-btn ${s.className}`}
                disabled={busy}
                onClick={socialHandlers[s.id]}
              >
                <span className="share-social-btn__icon">{s.icon}</span>
                <span className="share-social-btn__label">{socialLabels[s.id]}</span>
              </button>
            ))}
          </div>

          <div className="share-panel__tools">
            <button type="button" className="share-tool-btn" disabled={busy} onClick={handleDownload}>
              ⬇ {t.share.download}
            </button>
            <button type="button" className="share-tool-btn" disabled={busy} onClick={handleCopy}>
              📋 {t.share.copyImage}
            </button>
          </div>
        </>
      )}

      {status && <p className="share-panel__status">{status}</p>}
    </div>
  );
}
