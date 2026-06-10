export type Locale = 'en' | 'es' | 'pt' | 'fr' | 'de' | 'zh' | 'ja' | 'ko';

export const LOCALES: { code: Locale; label: string; flag: string }[] = [
  { code: 'en', label: 'English', flag: '🇺🇸' },
  { code: 'es', label: 'Español', flag: '🇪🇸' },
  { code: 'pt', label: 'Português', flag: '🇧🇷' },
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
  { code: 'de', label: 'Deutsch', flag: '🇩🇪' },
  { code: 'zh', label: '中文', flag: '🇨🇳' },
  { code: 'ja', label: '日本語', flag: '🇯🇵' },
  { code: 'ko', label: '한국어', flag: '🇰🇷' },
];

export const DEFAULT_LOCALE: Locale = 'en';

export type TranslationDict = {
  meta: { title: string; description: string };
  hero: {
    live: string;
    title: string;
    titleAccent: string;
    desc: string;
  };
  steps: {
    step: string;
    pickMatch: string;
    pickMatchSub: string;
    pickResult: string;
    pickResultSub: string;
    pickForfeit: string;
    pickForfeitSub: string;
  };
  schedule: {
    loading: string;
    live2026: string;
    demoNoKey: string;
    demoSeasonLocked: string;
    demoEmpty: string;
    demoError: string;
  };
  prediction: {
    homeWin: string;
    awayWin: string;
    draw: string;
    homeSub: string;
    awaySub: string;
    drawSub: string;
  };
  punishment: Record<
    | 'headwash'
    | 'copy'
    | 'milktea'
    | 'run'
    | 'avatar'
    | 'sing'
    | 'pushup'
    | 'custom'
    | 'customPlaceholder'
    | 'customDefault',
    string
  >;
  summary: {
    label: string;
    template: string;
    unknown: string;
  };
  cta: {
    generate: string;
    generating: string;
  };
  result: {
    title: string;
    close: string;
    regenerate: string;
    share: string;
    hint: string;
  };
  poster: {
    stamp: string;
    title: string;
    pick: string;
    forfeit: string;
    confidence: string;
    scan: string;
    disclaimer: string;
  };
  footer: {
    scan: string;
  };
  groups: {
    worldCup: string;
    groupLetter: string;
    roundOf16: string;
    quarterFinals: string;
    semiFinals: string;
    final: string;
  };
  share: {
    title: string;
    whatsapp: string;
    twitter: string;
    facebook: string;
    telegram: string;
    copyImage: string;
    download: string;
    native: string;
    copied: string;
    failed: string;
  };
  common: {
    vs: string;
    qr: string;
    fifaWorldCup: string;
  };
  prophecy: {
    openers: string[];
    bodies: string[];
    details: string[];
  };
};

export type ScheduleLabelKey = keyof TranslationDict['schedule'];
