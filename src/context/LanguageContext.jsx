import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const LanguageContext = createContext({
  lang: 'en',
  isHindi: false,
  setLang: () => {},
  toggleLang: () => {},
  t: (en) => en,
});

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try {
      const saved = localStorage.getItem('jambudweep_lang');
      return saved === 'hi' ? 'hi' : 'en';
    } catch {
      return 'en';
    }
  });

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang === 'hi' ? 'hi' : 'en';
    }
    try {
      localStorage.setItem('jambudweep_lang', lang);
    } catch {
      // Ignore storage errors in private browsing
    }
  }, [lang]);

  const setLang = useCallback((nextLang) => {
    setLangState(nextLang === 'hi' ? 'hi' : 'en');
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => (prev === 'hi' ? 'en' : 'hi'));
  }, []);

  const t = useCallback(
    (enText, hiText) => {
      if (lang === 'hi' && hiText) return hiText;
      return enText;
    },
    [lang]
  );

  return (
    <LanguageContext.Provider
      value={{
        lang,
        isHindi: lang === 'hi',
        setLang,
        toggleLang,
        t,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
