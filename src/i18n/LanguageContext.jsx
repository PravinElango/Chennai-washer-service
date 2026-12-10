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
      phone: business.phoneDisplay,
      whatsapp: business.whatsappDisplay,
      availability: business.callHours,
      serviceArea: business.serviceArea,
      city: business.address.city,
      cityLocative: business.address.city,
      machineTypes: business.machineTypes.enDisplay,
      brandCoverage: business.brandCoverage.en,
      address: business.address.full,
      callHours: business.callHours,
      visitHours: business.visitHours,
      legalName: business.legalName,
      udyamNumber: business.udyamNumber,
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
