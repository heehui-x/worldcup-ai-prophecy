import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { translations } from './locales';
import { translateGroupLabel } from './groups';
import { translateTeamName } from './teams';
import type { Locale, ScheduleLabelKey, TranslationDict } from './types';
import { DEFAULT_LOCALE } from './types';
import { detectLocale, interpolate, saveLocale } from './utils';

interface I18nContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: TranslationDict;
  fmt: (template: string, vars?: Record<string, string | number>) => string;
  scheduleLabel: (key: ScheduleLabelKey) => string;
  teamName: (englishName: string) => string;
  groupLabel: (group: string) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(detectLocale);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    saveLocale(next);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = translations[locale].meta.title;
  }, [locale]);

  const value = useMemo<I18nContextValue>(() => {
    const t = translations[locale];
    return {
      locale,
      setLocale,
      t,
      fmt: (template, vars = {}) => interpolate(template, vars),
      scheduleLabel: (key) => t.schedule[key],
      teamName: (englishName) => translateTeamName(englishName, locale),
      groupLabel: (group) => translateGroupLabel(group, t),
    };
  }, [locale, setLocale]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useTranslation() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useTranslation must be used within I18nProvider');
  return ctx;
}

export { DEFAULT_LOCALE };
