import '../styles/background.css';

export function BackgroundEffects() {
  return (
    <div className="bg-effects" aria-hidden="true">
      <div className="bg-effects__mesh" />
      <div className="bg-effects__orb bg-effects__orb--1" />
      <div className="bg-effects__orb bg-effects__orb--2" />
      <div className="bg-effects__orb bg-effects__orb--3" />
      <div className="bg-effects__lines" />
      <div className="bg-effects__grain" />
    </div>
  );
}
