// ─────────────────────────────────────────────────────────────
// Shared analytics aggregation. Both backends (local + supabase) gather
// the same raw inputs — page-view / diagnostic events, the user list, and
// the consultation list — and hand them to buildOverview(), which does all
// the maths in one place. Keeping the aggregation here means the demo and
// live dashboards always compute identical metrics.
// ─────────────────────────────────────────────────────────────

import type {
  AnalyticsOverview, AnalyticsUser, ConsultationRequest, ConsultationStatus,
} from "./contract";

/** A normalized analytics event, as either backend reads it back. */
export interface RawAnalyticsEvent {
  event: string;
  sessionId: string;
  visitorId: string;
  path?: string;
  language?: string;
  createdAt: string; // ISO timestamp
}

const STATUSES: ConsultationStatus[] = ["new", "contacted", "scheduled", "closed"];

/** UTC calendar day (YYYY-MM-DD) of an ISO timestamp. */
function dayKey(iso: string): string {
  return iso.slice(0, 10);
}

function pct(part: number, whole: number): number {
  if (whole <= 0) return 0;
  return Math.round((part / whole) * 1000) / 10; // one decimal place
}

export function buildOverview(args: {
  events: RawAnalyticsEvent[];
  users: AnalyticsUser[];
  consultations: ConsultationRequest[];
  days: number;
  now: Date;
}): AnalyticsOverview {
  const { events, users, consultations, days, now } = args;

  const cutoff = new Date(now.getTime() - days * 24 * 60 * 60 * 1000);
  const cutoffMs = cutoff.getTime();
  const inWindow = (iso: string) => new Date(iso).getTime() >= cutoffMs;

  const windowEvents = events.filter((e) => inWindow(e.createdAt));
  const pageViews = windowEvents.filter((e) => e.event === "page_view");
  const diagnostics = windowEvents.filter((e) => e.event === "diagnostic_completed");

  // ── Sessions + bounce ──────────────────────────────────────
  const viewsBySession = new Map<string, number>();
  for (const e of pageViews) {
    viewsBySession.set(e.sessionId, (viewsBySession.get(e.sessionId) ?? 0) + 1);
  }
  const sessions = viewsBySession.size;
  const bounced = [...viewsBySession.values()].filter((n) => n <= 1).length;
  const uniqueVisitors = new Set(pageViews.map((e) => e.visitorId)).size;

  // ── Timeseries (one bucket per day across the window) ───────
  const viewsByDay = new Map<string, number>();
  const visitorsByDay = new Map<string, Set<string>>();
  for (const e of pageViews) {
    const k = dayKey(e.createdAt);
    viewsByDay.set(k, (viewsByDay.get(k) ?? 0) + 1);
    if (!visitorsByDay.has(k)) visitorsByDay.set(k, new Set());
    visitorsByDay.get(k)!.add(e.visitorId);
  }
  const timeseries: AnalyticsOverview["timeseries"] = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
    const k = d.toISOString().slice(0, 10);
    timeseries.push({
      date: k,
      views: viewsByDay.get(k) ?? 0,
      visitors: visitorsByDay.get(k)?.size ?? 0,
    });
  }

  // ── Top pages ──────────────────────────────────────────────
  const byPath = new Map<string, number>();
  for (const e of pageViews) {
    const p = e.path || "/";
    byPath.set(p, (byPath.get(p) ?? 0) + 1);
  }
  const topPages = [...byPath.entries()]
    .map(([path, views]) => ({ path, views }))
    .sort((a, b) => b.views - a.views)
    .slice(0, 8);

  // ── Language split ─────────────────────────────────────────
  const byLang = new Map<string, number>();
  for (const e of pageViews) {
    const l = e.language || "en";
    byLang.set(l, (byLang.get(l) ?? 0) + 1);
  }
  const byLanguage = [...byLang.entries()]
    .map(([language, count]) => ({ language, count }))
    .sort((a, b) => b.count - a.count);

  // ── Consultations ──────────────────────────────────────────
  const consultsInWindow = consultations.filter((c) => inWindow(c.createdAt));
  const consultationsByStatus = STATUSES.reduce((acc, s) => {
    acc[s] = consultations.filter((c) => c.status === s).length;
    return acc;
  }, {} as Record<ConsultationStatus, number>);

  // ── Users / signups ────────────────────────────────────────
  const signups = users.filter((u) => inWindow(u.createdAt)).length;
  const recentUsers = [...users]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 25);

  return {
    generatedAt: now.toISOString(),
    days,
    totals: {
      pageViews: pageViews.length,
      uniqueVisitors,
      sessions,
      bounceRate: pct(bounced, sessions),
      avgPagesPerSession: sessions > 0 ? Math.round((pageViews.length / sessions) * 10) / 10 : 0,
      diagnosticsCompleted: diagnostics.length,
      consultations: consultsInWindow.length,
      signups,
      users: users.length,
    },
    timeseries,
    topPages,
    byLanguage,
    funnel: {
      visitors: uniqueVisitors,
      diagnostics: diagnostics.length,
      consultations: consultsInWindow.length,
    },
    consultationsByStatus,
    recentUsers,
  };
}
