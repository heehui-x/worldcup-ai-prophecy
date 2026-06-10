import { de } from './de';
import { en } from './en';
import { es } from './es';
import { fr } from './fr';
import { ja } from './ja';
import { ko } from './ko';
import { pt } from './pt';
import { zh } from './zh';
import type { Locale, TranslationDict } from '../types';

export const translations: Record<Locale, TranslationDict> = {
  en,
  es,
  pt,
  fr,
  de,
  zh,
  ja,
  ko,
};
