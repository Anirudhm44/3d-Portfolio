"use client";

import {
  createContext,
  useCallback,
  useContext,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  DEFAULT_LANG,
  LANGUAGES,
  translate,
  type Lang,
} from "@/lib/i18n";

type LanguageCtx = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (path: string) => string;
};

const Ctx = createContext<LanguageCtx | null>(null);

const STORAGE_KEY = "portfolio-lang";
const langListeners = new Set<() => void>();

function subscribeLang(listener: () => void) {
  langListeners.add(listener);
  return () => langListeners.delete(listener);
}

function getClientLang(): Lang {
  const domLang = document.documentElement.lang;
  return domLang === "en" || domLang === "ta" ? domLang : DEFAULT_LANG;
}

function getServerLang(): Lang {
  return DEFAULT_LANG;
}

// Inlined in <head> before hydration so the document lang attribute matches
// the user's stored preference (avoids FOUC and wrong screen-reader lang).
export const LANG_BOOT_SCRIPT = `(function(){try{var l=localStorage.getItem(${JSON.stringify(STORAGE_KEY)});var ok=${JSON.stringify(LANGUAGES)};if(l&&ok.indexOf(l)>-1){document.documentElement.lang=l;}}catch(e){}})();`;

export default function LanguageProvider({ children }: { children: ReactNode }) {
  // Reads document.documentElement.lang via useSyncExternalStore so SSR and
  // initial hydration match DEFAULT_LANG without a cascading setState effect.
  const lang = useSyncExternalStore(subscribeLang, getClientLang, getServerLang);

  const setLang = useCallback((next: Lang) => {
    document.documentElement.lang = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore — listeners still update in-memory.
    }
    langListeners.forEach((l) => l());
  }, []);

  const t = useCallback((path: string) => translate(path, lang), [lang]);

  return <Ctx.Provider value={{ lang, setLang, t }}>{children}</Ctx.Provider>;
}

export function useLanguage(): LanguageCtx {
  const ctx = useContext(Ctx);
  if (!ctx) {
    // Safe fallback outside the provider: default language, no-op setter.
    return {
      lang: DEFAULT_LANG,
      setLang: () => {},
      t: (path) => translate(path, DEFAULT_LANG),
    };
  }
  return ctx;
}
