import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { defaultLanguage, languages, translations, type Language } from '@/data/translations';
import { LANGUAGE_STORAGE_KEY, LanguageContext } from '@/hooks/useLanguage';

export function readStoredLanguage(): Language {
  if (typeof window === 'undefined') return defaultLanguage; // build-time pre-render
  try {
    const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (stored && (languages as readonly string[]).includes(stored)) return stored as Language;
  } catch {
    /* storage unavailable (private mode) – fall back to default */
  }
  return defaultLanguage;
}

/** Instant, reload-free language switching; the choice persists across visits. */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(readStoredLanguage);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = translations[lang].meta.title;
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    } catch {
      /* ignore */
    }
  }, [lang]);

  const setLang = useCallback((next: Language) => setLangState(next), []);

  const value = useMemo(() => ({ lang, t: translations[lang], setLang }), [lang, setLang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
