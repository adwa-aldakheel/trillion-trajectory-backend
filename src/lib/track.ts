// ─────────────────────────────────────────────────────────────
// Client-side analytics helper. Manages the anonymous ids and forwards
// tracked interactions to the active backend. No PII is collected — just a
// persistent per-browser visitor id and a per-tab session id.
// ─────────────────────────────────────────────────────────────

import { backend } from "@/lib/backend";
import type { Lang } from "@/lib/i18n/strings";

const VISITOR_KEY = "tt.visitor"; // localStorage — persists across sessions
const SESSION_KEY = "tt.session"; // sessionStorage — one per tab session

function uid(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

function getVisitorId(): string {
  try {
    let v = localStorage.getItem(VISITOR_KEY);
    if (!v) {
      v = uid();
      localStorage.setItem(VISITOR_KEY, v);
    }
    return v;
  } catch {
    return "anon";
  }
}

function getSessionId(): string {
  try {
    let s = sessionStorage.getItem(SESSION_KEY);
    if (!s) {
      s = uid();
      sessionStorage.setItem(SESSION_KEY, s);
    }
    return s;
  } catch {
    return "anon";
  }
}

export function trackPageView(path: string, language: Lang): void {
  void backend.analytics.track({
    event: "page_view",
    path,
    sessionId: getSessionId(),
    visitorId: getVisitorId(),
    language,
  });
}

export function trackDiagnosticCompleted(language: Lang, meta?: Record<string, unknown>): void {
  void backend.analytics.track({
    event: "diagnostic_completed",
    sessionId: getSessionId(),
    visitorId: getVisitorId(),
    language,
    meta,
  });
}
