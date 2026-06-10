import { useState } from 'react';
import '../styles/flag-icon.css';

interface FlagIconProps {
  iso2: string;
  size?: number;
  className?: string;
}

export function FlagIcon({ iso2, size = 40, className = '' }: FlagIconProps) {
  const [useEmoji, setUseEmoji] = useState(false);
  const code = iso2?.toLowerCase();

  if (!code || code.length !== 2 || code === 'xx' || useEmoji) {
    return (
      <span
        className={`flag-icon flag-icon--emoji ${className}`}
        style={{ fontSize: size * 0.85, lineHeight: 1 }}
        aria-hidden="true"
      >
        {iso2ToEmoji(iso2)}
      </span>
    );
  }

  return (
    <img
      className={`flag-icon flag-icon--img ${className}`}
      src={`https://flagcdn.com/w80/${code}.png`}
      srcSet={`https://flagcdn.com/w160/${code}.png 2x`}
      width={size}
      height={Math.round(size * 0.72)}
      alt=""
      loading="lazy"
      decoding="async"
      crossOrigin="anonymous"
      onError={() => setUseEmoji(true)}
    />
  );
}

function iso2ToEmoji(iso2: string): string {
  if (!iso2 || iso2.length !== 2 || iso2.toUpperCase() === 'XX') return '⚽';
  return [...iso2.toUpperCase()]
    .map((char) => String.fromCodePoint(127397 + char.charCodeAt(0)))
    .join('');
}

export { iso2ToEmoji };
