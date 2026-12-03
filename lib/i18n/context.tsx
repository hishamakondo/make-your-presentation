"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { translations, type LanguageCode, type Translations } from "./translations";
import { getLanguageProfile } from "./content";

interface LanguageContextType {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: (key: keyof Translations) => string;
  dir: "ltr" | "rtl";
  isRtl: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

function applyDocumentLanguage(lang: LanguageCode) {
  const profile = getLanguageProfile(lang);
  document.documentElement.lang = profile.code;
  document.documentElement.dir = profile.dir;
  document.documentElement.setAttribute("data-lang", profile.code);
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // Default language is 'bn' (বাংলা) as specified
  const [language, setLanguageState] = useState<LanguageCode>("bn");

  useEffect(() => {
    const saved = localStorage.getItem("myp_lang") as LanguageCode | null;
    if (saved && translations[saved]) {
      setLanguageState(saved);
      applyDocumentLanguage(saved);
    } else {
      applyDocumentLanguage("bn");
    }
  }, []);

  const setLanguage = (lang: LanguageCode) => {
    if (translations[lang]) {
      setLanguageState(lang);
      localStorage.setItem("myp_lang", lang);
      applyDocumentLanguage(lang);
    }
  };

  const t = (key: keyof Translations): string => {
    const currentDict = translations[language];
    if (currentDict && currentDict[key]) {
      return currentDict[key];
    }
    // Fallback: English -> Bengali -> key
    if (translations.en && translations.en[key]) {
      return translations.en[key];
    }
    if (translations.bn && translations.bn[key]) {
      return translations.bn[key];
    }
    return String(key);
  };

  const profile = getLanguageProfile(language);
  const isRtl = profile.dir === "rtl";
  const dir = profile.dir;

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, dir, isRtl }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    // Provide a safe fallback during SSR
    return {
      language: "bn" as LanguageCode,
      setLanguage: () => {},
      t: (key: keyof Translations) => translations.bn[key] || translations.en[key] || String(key),
      dir: "ltr" as const,
      isRtl: false,
    };
  }
  return context;
}
