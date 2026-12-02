import { useLanguage } from '../i18n/LanguageContext.jsx';

export default function LanguageToggle({ compact = false }) {
  const { language, setLanguage, t } = useLanguage();
  return (
    <div className={`language-toggle${compact ? ' language-toggle--compact' : ''}`} role="group" aria-label={t.language}>
      <button type="button" aria-pressed={language === 'en'} onClick={() => setLanguage('en')}>{t.languageOptions.en}</button>
      <span aria-hidden="true">·</span>
      <button type="button" aria-pressed={language === 'ta'} onClick={() => setLanguage('ta')}>{t.languageOptions.ta}</button>
    </div>
  );
}
