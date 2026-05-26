// context/LanguageContext.tsx
'use client';

import React, { createContext, useState, useContext, useEffect } from 'react';
import translationsRaw from '../data/translations.json';

interface TranslationsType {
  [key: string]: string | TranslationsType;
}

const translations = translationsRaw as unknown as TranslationsType;

interface LanguageContextProps {
  language: string;
  setLanguage: (lang: string) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextProps | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<string>('fr');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('app_lang');
      if (stored) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setLanguage(stored);
      }
    }
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('app_lang', language);
      document.documentElement.lang = language;
      document.documentElement.dir = 'ltr';
    }
  }, [language]);

  // Token lookup function
  const t = (key: string): string => {
    const keys = key.split('.');
    let value: string | TranslationsType | undefined = translations[language];
    if (!value) return key;

    for (const k of keys) {
      if (typeof value === 'object' && value !== null) {
        const obj = value as TranslationsType;
        if (obj[k] !== undefined) {
          value = obj[k];
        } else {
          return key;
        }
      } else {
        return key;
      }
    }
    return typeof value === 'string' ? value : key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
