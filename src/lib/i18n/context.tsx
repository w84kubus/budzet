"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import type { Language, Translations } from "./types";
import { pl } from "./translations/pl";
import { en } from "./translations/en";

const STORAGE_KEY = "budzetLang";

const dictionaries: Record<Language, Translations> = { pl, en };

type LanguageContextValue = {
  lang: Language;
  setLang: (lang: Language) => void;
  t: Translations;
  /** Alias for lang */
  language: Language;
  /** Alias for setLang */
  setLanguage: (lang: Language) => void;
};

const LanguageContext = createContext<LanguageContextValue>({
  lang: "pl",
  setLang: () => {},
  t: pl,
  language: "pl",
  setLanguage: () => {},
});

function getInitialLang(): Language {
  if (typeof window === "undefined") return "pl";
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "en" || stored === "pl") return stored;
  } catch {
    // SSR or storage unavailable
  }
  return "pl";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(getInitialLang);

  // Sync with localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // storage unavailable
    }
  }, [lang]);

  // Update <html lang>
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((newLang: Language) => {
    setLangState(newLang);
  }, []);

  const t = dictionaries[lang];

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, language: lang, setLanguage: setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useTranslation() {
  return useContext(LanguageContext);
}

/**
 * Get translations outside of React (e.g. in domain utilities).
 * Returns the current language's dictionary based on localStorage.
 */
export function getTranslations(): Translations {
  if (typeof window === "undefined") return pl;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "en") return en;
  } catch {
    // storage unavailable
  }
  return pl;
}

/**
 * Get current language outside of React.
 */
export function getCurrentLanguage(): Language {
  if (typeof window === "undefined") return "pl";
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "en" || stored === "pl") return stored;
  } catch {
    // storage unavailable
  }
  return "pl";
}
