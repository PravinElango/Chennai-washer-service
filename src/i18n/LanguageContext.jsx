import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { en } from './en.js';
import { ta } from './ta.js';
import { business } from '../config/business.js';

const dictionaries = { en, ta };
const LanguageContext = createContext(null);

function getInitialLanguage() {
  try {
    const urlLanguage = new URLSearchParams(window.location.search).get('lang');
    if (urlLanguage === 'ta' || urlLanguage === 'en') return urlLanguage;
    const savedLanguage = window.localStorage.getItem('chennai-service-language');
    if (savedLanguage === 'ta' || savedLanguage === 'en') return savedLanguage;
  } catch {
    // Storage and URL access can be unavailable in restricted browsing contexts.
  }
  return 'en';
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(getInitialLanguage);
  const dictionary = dictionaries[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = dictionary.pageTitle
      .replaceAll('{name}', business.name)
      .replaceAll('{city}', language === 'en' ? business.address.city : business.cityTamil)
      .replaceAll('{cityLocative}', language === 'en' ? business.address.city : business.cityLocativeTamil)
      .replaceAll('{availabilitySeo}', business.availability.replace('×', 'x'));
    const description = document.querySelector('meta[name="description"]');
    if (description) {
      const metaDescription = language === 'en' ? business.seo.description : dictionary.pageDescription;
      description.content = metaDescription
        .replaceAll('{name}', business.name)
        .replaceAll('{phone}', business.phoneDisplay)
        .replaceAll('{availability}', business.availability)
        .replaceAll('{serviceArea}', language === 'en' ? business.serviceArea : business.serviceAreaTamil)
        .replaceAll('{city}', language === 'en' ? business.address.city : business.cityTamil)
        .replaceAll('{machineTypes}', language === 'en' ? business.machineTypes.enDisplay : business.machineTypes.taDisplay)
        .replaceAll('{machineTypesMeta}', `${business.machineTypes.en[0].toLowerCase()}, ${business.machineTypes.en[1].toLowerCase()} and ${business.machineTypes.en[2].toLowerCase()}`)
        .replaceAll('{availabilitySeo}', business.availability.replace('×', 'x'));
    }
    try {
      window.localStorage.setItem('chennai-service-language', language);
    } catch {
      // Language switching still works for this visit if storage is disabled.
    }
  }, [dictionary.pageTitle, language]);

  const toggleLanguage = useCallback(() => {
    setLanguage((current) => (current === 'en' ? 'ta' : 'en'));
  }, []);

  const value = useMemo(() => ({
    language,
    setLanguage,
    toggleLanguage,
    t: dictionary,
    format: (value, vars = {}) => Object.entries({
      name: business.name,
      phone: business.phoneDisplay,
      availability: business.availability,
      serviceArea: language === 'en' ? business.serviceArea : business.serviceAreaTamil,
      city: language === 'en' ? business.address.city : business.cityTamil,
      cityLocative: language === 'en' ? business.address.city : business.cityLocativeTamil,
      machineTypes: language === 'en' ? business.machineTypes.enDisplay : business.machineTypes.taDisplay,
      brandCoverage: business.brandCoverage[language],
      address: business.address.full,
      ...vars,
    }).reduce((result, [key, replacement]) => result.replaceAll(`{${key}}`, String(replacement)), value),
  }), [dictionary, language, setLanguage, toggleLanguage]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used inside LanguageProvider');
  return context;
}
