import { LOCALES } from '../i18n/types';
import { useTranslation } from '../i18n';
import '../styles/language-switcher.css';

export function LanguageSwitcher() {
  const { locale, setLocale } = useTranslation();

  return (
    <div className="lang-switcher">
      <label className="lang-switcher__label" htmlFor="lang-select">
        🌐
      </label>
      <select
        id="lang-select"
        className="lang-switcher__select"
        value={locale}
        onChange={(e) => setLocale(e.target.value as typeof locale)}
        aria-label="Language"
      >
        {LOCALES.map((item) => (
          <option key={item.code} value={item.code}>
            {item.flag} {item.label}
          </option>
        ))}
      </select>
    </div>
  );
}
