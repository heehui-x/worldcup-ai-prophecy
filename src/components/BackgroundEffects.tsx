import type { CSSProperties } from 'react';
import '../styles/background.css';

export function BackgroundEffects() {
  return (
    <div className="bg-effects" aria-hidden="true">
      <div className="bg-effects__grid" />
      <div className="bg-effects__glow bg-effects__glow--left" />
      <div className="bg-effects__glow bg-effects__glow--right" />
      <div className="bg-effects__scanline" />
      <div className="bg-effects__particles">
        {Array.from({ length: 18 }).map((_, i) => (
          <span key={i} className="bg-effects__particle" style={{ '--i': i } as CSSProperties} />
        ))}
      </div>
      <div className="bg-effects__confetti">
        {['⚽', '🏆', '⭐', '🎉', '🔥'].map((icon, i) => (
          <span key={i} className="bg-effects__confetti-item" style={{ '--i': i } as CSSProperties}>
            {icon}
          </span>
        ))}
      </div>
    </div>
  );
}
