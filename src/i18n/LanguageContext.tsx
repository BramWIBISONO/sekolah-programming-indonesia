import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { idTranslations } from './translations/id';
import { enTranslations } from './translations/en';
import { zhTranslations } from './translations/zh';
import { sectionTranslations, type TriText } from './translations/sections';
import { faqTranslations } from './translations/faq';
import { pageTranslations } from './translations/pages';
import { seoTranslations } from './translations/seo';
import { msTranslations } from './translations/ms';
import { jaTranslations } from './translations/ja';
import { neTranslations } from './translations/ne';
import { hiTranslations } from './translations/hi';

/** Trilingual sources (id/en/zh side by side), merged over the per-language dictionaries. */
const TRI_SOURCES: Record<string, TriText>[] = [sectionTranslations, faqTranslations, pageTranslations, seoTranslations];

export type Language = 'id' | 'en' | 'zh' | 'ms' | 'ja' | 'ne' | 'hi';

type TranslationDict = Record<string, string>;

const buildDict = (base: TranslationDict, lang: Language): TranslationDict => {
  // Other locales fallback to English for section translations if not yet fully localized
  const source: 'id' | 'en' | 'zh' = lang === 'zh' ? 'zh' : lang === 'id' || lang === 'ms' ? 'id' : 'en';
  const merged: TranslationDict = { ...base };
  for (const tri of TRI_SOURCES) {
    for (const [key, entry] of Object.entries(tri)) {
      merged[key] = entry[source];
    }
  }
  return merged;
};

const TRANSLATIONS: Record<Language, TranslationDict> = {
  id: buildDict(idTranslations, 'id'),
  en: buildDict(enTranslations, 'en'),
  zh: buildDict(zhTranslations, 'zh'),
  ms: { ...buildDict(idTranslations, 'ms'), ...msTranslations },
  ja: { ...buildDict(enTranslations, 'ja'), ...jaTranslations },
  ne: { ...buildDict(enTranslations, 'ne'), ...neTranslations },
  hi: { ...buildDict(enTranslations, 'hi'), ...hiTranslations },
};

/** Value for <html lang> */
const HTML_LANG: Record<Language, string> = {
  id: 'id',
  en: 'en',
  zh: 'zh-CN',
  ms: 'ms',
  ja: 'ja',
  ne: 'ne',
  hi: 'hi'
};

const warnedKeys = new Set<string>();
const warnMissing = (lang: Language, key: string) => {
  if (!import.meta.env.DEV) return;
  const id = `${lang}:${key}`;
  if (warnedKeys.has(id)) return;
  warnedKeys.add(id);
  console.warn(`[i18n] Missing "${lang}" translation for key "${key}"`);
};

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
  /** Translate into a fixed language, whatever the visitor chose (the home hero is always English). */
  tIn: (lang: Language, key: string) => string;
}

const tIn = (lang: Language, key: string): string => TRANSLATIONS[lang][key] ?? TRANSLATIONS['id'][key] ?? key;

// The default answers in Indonesian, so a component that ever renders outside the provider (or across a dev hot
// reload of this module) shows text, never raw keys.
const LanguageContext = createContext<LanguageContextType>({
  lang: 'id',
  setLang: () => {},
  t: (key: string) => tIn('id', key),
  tIn,
});

const STORAGE_KEY = 'spi-language';

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (['id', 'en', 'zh', 'ms', 'ja', 'ne', 'hi'].includes(stored as string)) return stored as Language;
    } catch {}
    return 'id';
  });

  const setLang = useCallback((newLang: Language) => {
    setLangState(newLang);
    try {
      localStorage.setItem(STORAGE_KEY, newLang);
    } catch {}
  }, []);

  const t = useCallback((key: string): string => {
    const value = TRANSLATIONS[lang][key];
    if (value !== undefined) return value;
    warnMissing(lang, key);
    return TRANSLATIONS['id'][key] ?? key;
  }, [lang]);

  useEffect(() => {
    document.documentElement.lang = HTML_LANG[lang];
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, tIn }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
