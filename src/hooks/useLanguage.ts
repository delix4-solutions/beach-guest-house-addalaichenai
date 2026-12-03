import { createContext, useContext } from 'react';
import type { Language, Translation } from '@/data/translations';

export interface LanguageContextValue {
  lang: Language;
  t: Translation;
  setLang: (lang: Language) => void;
}

export const LanguageContext = createContext<LanguageContextValue | null>(null);

export const LANGUAGE_STORAGE_KEY = 'bgh-lang';

/** Current language, its dictionary and a setter. Must be used inside <LanguageProvider>. */
export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within <LanguageProvider>');
  return ctx;
}
