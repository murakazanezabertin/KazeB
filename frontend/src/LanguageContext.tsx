import {
  createContext,
  useContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { getCsrfToken, getTranslations } from "./api/client";

type SupportedLanguage = "rw" | "en" | "fr";

export type { SupportedLanguage };

type TranslationContextType = {
  language: SupportedLanguage;
  labels: Record<string, string>;
  t: (key: string) => string;
  setLanguage: (language: SupportedLanguage) => Promise<void>;
};

const LANGUAGE_KEY = "kazeb_language";
const DEFAULT_LANGUAGE: SupportedLanguage = "rw";

const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

export function TranslationProvider({
  children,
  initialLanguage,
}: {
  children: ReactNode;
  initialLanguage: SupportedLanguage;
}) {
  const [language, setLanguageState] = useState<SupportedLanguage>(initialLanguage);
  const [labels, setLabels] = useState<Record<string, string>>({});

  const t = useCallback(
    (key: string) => labels[key] || key,
    [labels],
  );

  useEffect(() => {
    let cancelled = false;
    async function loadTranslations() {
      const data = await getTranslations();
      if (!cancelled) setLabels(data.labels);
    }
    loadTranslations();
    return () => {
      cancelled = true;
    };
  }, [language]);

  const setLanguage = useCallback(
    async (nextLanguage: SupportedLanguage) => {
      const token = await getCsrfToken();
      const body = new URLSearchParams();
      body.set("language", nextLanguage);
      body.set("csrfmiddlewaretoken", token);
      const djangoUrl = window.location.origin.replace(/:5173$/, ":8000");
      const response = await fetch(`${djangoUrl}/i18n/setlang/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          "X-CSRFToken": token,
        },
        credentials: "include",
        body,
      });
      if (!response.ok) {
        throw new Error(`Language change failed (${response.status}).`);
      }
      setLanguageState(nextLanguage);
      setLabels({});
      localStorage.setItem(LANGUAGE_KEY, nextLanguage);
      document.documentElement.lang = nextLanguage;
    },
    [],
  );

  const value: TranslationContextType = useMemo(
    () => ({ language, labels, t, setLanguage }),
    [language, labels, setLanguage],
  );

  return <TranslationContext.Provider value={value}>{children}</TranslationContext.Provider>;
}

export function useTranslation() {
  const context = useContext(TranslationContext);
  if (!context) {
    throw new Error("useTranslation must be used within a TranslationProvider");
  }
  return context;
}

export function getStoredLanguage(): SupportedLanguage {
  if (typeof window === "undefined") return DEFAULT_LANGUAGE;
  const stored = localStorage.getItem(LANGUAGE_KEY);
  if (stored === "en" || stored === "fr" || stored === "rw") return stored;
  return DEFAULT_LANGUAGE;
}
