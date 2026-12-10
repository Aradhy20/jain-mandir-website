import React, { createContext, useContext, useEffect, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import { getLangFromPath, getLocalizedPath } from '../utils/bilingualRoutes';

const LanguageContext = createContext({
  lang: 'en',
  isHindi: false,
  t: (en) => en,
  localizedPath: (path) => path,
});

export function LanguageProvider({ children }) {
  const location = useLocation();
  const lang = getLangFromPath(location.pathname);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang === 'hi' ? 'hi' : 'en';
    }
  }, [lang]);

  const t = useCallback(
    (enText, hiText) => {
      if (lang === 'hi' && hiText) return hiText;
      return enText;
    },
    [lang]
  );

  const localizedPath = useCallback(
    (path) => getLocalizedPath(path, lang),
    [lang]
  );

  return (
    <LanguageContext.Provider
      value={{
        lang,
        isHindi: lang === 'hi',
        t,
        localizedPath,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
