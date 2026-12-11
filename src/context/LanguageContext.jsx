import React, { createContext, useContext, useEffect, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { getLangFromPath, getLocalizedPath } from '../utils/bilingualRoutes';

const LanguageContext = createContext({
  lang: 'en',
  isHindi: false,
  t: (en) => en,
  localizedPath: (path) => path,
  rememberLang: () => {},
});

function isSearchBot() {
  if (typeof navigator === 'undefined' || !navigator.userAgent) return true;
  return /bot|crawl|spider|slurp|mediapartners|facebookexternalhit|whatsapp|lighthouse|pagespeed/i.test(
    navigator.userAgent
  );
}

function detectPreferredLanguage() {
  try {
    const saved = localStorage.getItem('jambudweep_lang');
    if (saved === 'hi' || saved === 'en') return saved;
  } catch {
    // ignore storage errors
  }

  if (typeof navigator !== 'undefined') {
    const prefs = Array.isArray(navigator.languages) && navigator.languages.length > 0
      ? navigator.languages
      : [navigator.language || 'en'];
    if (prefs.some((code) => typeof code === 'string' && code.toLowerCase().startsWith('hi'))) {
      return 'hi';
    }
  }
  return 'en';
}

export function LanguageProvider({ children }) {
  const location = useLocation();
  const navigate = useNavigate();
  const lang = getLangFromPath(location.pathname);

  // Sync explicit /en/ or /hi/ visits and auto-route human visitors on root "/"
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang === 'hi' ? 'hi' : 'en';
    }

    if (location.pathname === '/hi' || location.pathname.startsWith('/hi/')) {
      try {
        localStorage.setItem('jambudweep_lang', 'hi');
      } catch {
        // ignore
      }
      return;
    }

    if (location.pathname === '/en' || location.pathname.startsWith('/en/')) {
      try {
        localStorage.setItem('jambudweep_lang', 'en');
      } catch {
        // ignore
      }
      return;
    }

    // Only auto-route human visitors landing on "/" (never bots, never explicit /en/ or /hi/)
    if (location.pathname === '/' && !isSearchBot()) {
      const preferred = detectPreferredLanguage();
      if (preferred === 'hi') {
        navigate('/hi/', { replace: true });
      }
    }
  }, [lang, location.pathname, navigate]);

  const rememberLang = useCallback((nextLang) => {
    try {
      localStorage.setItem('jambudweep_lang', nextLang === 'hi' ? 'hi' : 'en');
    } catch {
      // ignore
    }
  }, []);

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
        rememberLang,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
