import '../styles/wc-logo.css';
import { useTranslation } from '../i18n';

interface WorldCup2026LogoProps {
  size?: number;
  showTitle?: boolean;
}

export function WorldCup2026Logo({ size = 128, showTitle = true }: WorldCup2026LogoProps) {
  const { t } = useTranslation();

  return (
    <div className="wc-logo-wrap" style={{ width: size }}>
      <svg
        className="wc-logo__svg"
        viewBox="0 0 240 280"
        width={size}
        height={size * 1.12}
        role="img"
        aria-label={t.common.fifaWorldCup}
      >
        <defs>
          <linearGradient id="wc26-bg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0a1a3a" />
            <stop offset="100%" stopColor="#1a0a2e" />
          </linearGradient>
          <linearGradient id="wc26-ring" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00a651" />
            <stop offset="50%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#ce1126" />
          </linearGradient>
          <linearGradient id="wc26-gold" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffe066" />
            <stop offset="100%" stopColor="#c9a227" />
          </linearGradient>
        </defs>
        <circle cx="120" cy="118" r="108" fill="url(#wc26-bg)" stroke="url(#wc26-ring)" strokeWidth="6" />
        <path
          d="M48 146 Q72 106 96 126 T144 126 T192 106"
          fill="none"
          stroke="url(#wc26-ring)"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <text x="120" y="86" textAnchor="middle" fill="#ffffff" fontSize="18" fontWeight="900" fontFamily="Bebas Neue, Arial Black, sans-serif" letterSpacing="3">
          FIFA
        </text>
        <text x="120" y="108" textAnchor="middle" fill="rgba(255,255,255,0.9)" fontSize="13" fontWeight="700" fontFamily="Bebas Neue, Arial, sans-serif" letterSpacing="2">
          WORLD CUP
        </text>
        <text x="120" y="158" textAnchor="middle" fill="url(#wc26-gold)" fontSize="58" fontWeight="900" fontFamily="Bebas Neue, Arial Black, sans-serif">
          26
        </text>
        <text x="120" y="182" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="9" fontWeight="600" letterSpacing="1">
          USA · MEXICO · CANADA
        </text>
        <ellipse cx="120" cy="44" rx="10" ry="6" fill="url(#wc26-gold)" />
        <path d="M96 56 L120 40 L144 56" fill="none" stroke="url(#wc26-gold)" strokeWidth="3" strokeLinecap="round" />
      </svg>
      {showTitle && (
        <p className="wc-logo__headline">{t.common.fifaWorldCup}</p>
      )}
    </div>
  );
}
