
import React, { createContext, useState, useContext, ReactNode, useCallback } from 'react';
import { translations } from '../data/translations';
import { LanguageCode } from '../types';

type Translations = typeof translations.en;

interface LanguageContextType {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: (key: keyof Translations, replacements?: { [key: string]: string | number }) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<LanguageCode>('en');

  const t = useCallback((key: keyof Translations, replacements?: { [key: string]: string | number }) => {
    let text = translations[language][key] || translations.en[key];
    if (replacements) {
        Object.keys(replacements).forEach(rKey => {
            text = text.replace(`{{${rKey}}}`, String(replacements[rKey]));
        });
    }
    return text;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
