import { createContext, useContext, useEffect, useMemo } from 'react';
import { en } from './en.js';
import { business } from '../config/business.js';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const dictionary = en;

  useEffect(() => {
    document.documentElement.lang = 'en';
  }, []);

  const value = useMemo(() => ({
    t: dictionary,
    format: (value, vars = {}) => Object.entries({
      name: business.name,
      registeredName: business.registeredName,
      phone: business.phoneDisplay,
      whatsapp: business.whatsappDisplay,
      serviceArea: business.serviceArea,
      city: business.address.city,
      cityLocative: business.address.city,
      machineTypes: business.machineTypes.enDisplay,
      address: business.address.full,
      ...vars,
    }).reduce((result, [key, replacement]) => result.replaceAll(`{${key}}`, String(replacement)), value),
  }), [dictionary]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used inside LanguageProvider');
  return context;
}
