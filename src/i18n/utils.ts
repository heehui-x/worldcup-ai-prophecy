export function interpolate(
  template: string,
  vars: Record<string, string | number>,
): string {
  return template.replace(/\{\{(\w+)\}\}/g, (_, key: string) => String(vars[key] ?? ''));
}

export function detectLocale(): import('./types').Locale {
  const stored = localStorage.getItem('wc2026-locale');
  if (stored && isLocale(stored)) return stored;

  const browser = navigator.language.slice(0, 2);
  if (isLocale(browser)) return browser;
  return 'en';
}

export function isLocale(value: string): value is import('./types').Locale {
  return ['en', 'es', 'pt', 'fr', 'de', 'zh', 'ja', 'ko'].includes(value);
}

export function saveLocale(locale: import('./types').Locale): void {
  localStorage.setItem('wc2026-locale', locale);
  document.documentElement.lang = locale;
}
