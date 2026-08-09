import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { useLang } from "@/context/LangContext";
import { trackPageView } from "@/lib/track";

// Records one page view whenever the route path changes. Depends only on the
// pathname (not language), so toggling the UI language does not inflate views;
// the current language is read through a ref. A last-path guard makes it safe
// under React StrictMode's double-invoked effects in development.
export function AnalyticsTracker() {
  const { pathname } = useLocation();
  const { lang } = useLang();
  const langRef = useRef(lang);
  langRef.current = lang;
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    trackPageView(pathname, langRef.current);
  }, [pathname]);

  return null;
}
