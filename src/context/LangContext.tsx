import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { I18N, type Lang, type Strings } from "@/lib/i18n/strings";

interface LangContextValue {
  lang: Lang;
  t: Strings;
  dir: "ltr" | "rtl";
  toggle: () => void;
  setLang: (l: Lang) => void;
}

const LangContext = createContext<LangContextValue | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => (localStorage.getItem("tt.lang") as Lang) || "en");

  const t = I18N[lang];
  const dir = t.dir;

  useEffect(() => {
    localStorage.setItem("tt.lang", lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang, dir]);

  const value = useMemo<LangContextValue>(
    () => ({ lang, t, dir, toggle: () => setLang((l) => (l === "en" ? "ar" : "en")), setLang }),
    [lang, t, dir],
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang(): LangContextValue {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used within LangProvider");
  return ctx;
}
