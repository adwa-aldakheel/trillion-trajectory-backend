import { useCallback, useEffect, useState } from "react";
import { backend } from "@/lib/backend";
import type { AnalyticsOverview } from "@/lib/backend/contract";
import { useLang } from "@/context/LangContext";

const RANGES = [7, 30, 90] as const;
type Range = (typeof RANGES)[number];

const STATUS_META: { key: keyof AnalyticsOverview["consultationsByStatus"]; label: string; color: string }[] = [
  { key: "new", label: "New", color: "#4A33EE" },
  { key: "contacted", label: "Contacted", color: "#00A86B" },
  { key: "scheduled", label: "Scheduled", color: "#7A5AF8" },
  { key: "closed", label: "Closed", color: "#6E7191" },
];

export function AnalyticsDashboard() {
  const { lang } = useLang();
  const [days, setDays] = useState<Range>(30);
  const [data, setData] = useState<AnalyticsOverview | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async (range: Range) => {
    setLoading(true);
    setError(null);
    const res = await backend.analytics.overview(range);
    if (res.ok) setData(res.data);
    else setError(res.error);
    setLoading(false);
  }, []);

  useEffect(() => {
    void load(days);
  }, [days, load]);

  const nf = new Intl.NumberFormat(lang === "ar" ? "ar" : "en");
  const fmt = (n: number) => nf.format(n);

  return (
    <div>
      {/* Range selector */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex overflow-hidden rounded-lg border border-sand">
          {RANGES.map((r) => (
            <button
              key={r}
              onClick={() => setDays(r)}
              className={`px-4 py-2 text-sm font-semibold transition ${
                days === r ? "bg-ink text-cream" : "bg-white text-mud hover:bg-ink/5"
              }`}
            >
              {r}d
            </button>
          ))}
        </div>
        <button
          onClick={() => void load(days)}
          className="rounded-lg border border-sand bg-white px-4 py-2 text-sm font-semibold text-mud hover:bg-ink/5"
        >
          Refresh
        </button>
      </div>

      {error && <p className="mb-4 text-sm text-clay">{error}</p>}
      {loading && !data ? (
        <p className="text-stone">Loading analytics…</p>
      ) : !data ? null : (
        <div className="space-y-6">
          {/* ── Stat tiles ─────────────────────────────────── */}
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            <Stat label="Page views" value={fmt(data.totals.pageViews)} hint={`last ${days} days`} />
            <Stat label="Unique visitors" value={fmt(data.totals.uniqueVisitors)} hint={`${fmt(data.totals.sessions)} sessions`} />
            <Stat label="Bounce rate" value={`${data.totals.bounceRate}%`} hint={`${data.totals.avgPagesPerSession} pages / session`} />
            <Stat label="Diagnostics done" value={fmt(data.totals.diagnosticsCompleted)} hint={`last ${days} days`} accent="#00A86B" />
            <Stat label="Consultations" value={fmt(data.totals.consultations)} hint={`last ${days} days`} accent="#C1440E" />
            <Stat label="New sign-ups" value={fmt(data.totals.signups)} hint={`last ${days} days`} />
            <Stat label="Total users" value={fmt(data.totals.users)} hint="all time" />
            <Stat label="Pages / session" value={`${data.totals.avgPagesPerSession}`} hint="engagement depth" />
          </div>

          {/* ── Traffic over time ──────────────────────────── */}
          <Panel title="Traffic" subtitle={`Page views per day · last ${days} days`}>
            <TrafficChart series={data.timeseries} />
          </Panel>

          <div className="grid gap-4 lg:grid-cols-2">
            {/* ── Funnel ───────────────────────────────────── */}
            <Panel title="Engagement funnel" subtitle="Visitors who go deeper">
              <Funnel
                rows={[
                  { label: "Visitors", value: data.funnel.visitors, color: "#010126" },
                  { label: "Diagnostics done", value: data.funnel.diagnostics, color: "#00A86B" },
                  { label: "Consultations", value: data.funnel.consultations, color: "#C1440E" },
                ]}
                fmt={fmt}
              />
            </Panel>

            {/* ── Consultations by status ──────────────────── */}
            <Panel title="Consultations by status" subtitle="Pipeline, all time">
              <div className="space-y-2.5">
                {STATUS_META.map((s) => (
                  <BarRow
                    key={s.key}
                    label={s.label}
                    value={data.consultationsByStatus[s.key]}
                    max={Math.max(1, ...STATUS_META.map((x) => data.consultationsByStatus[x.key]))}
                    color={s.color}
                    fmt={fmt}
                  />
                ))}
              </div>
            </Panel>

            {/* ── Top pages ────────────────────────────────── */}
            <Panel title="Top pages" subtitle={`Most-viewed routes · last ${days} days`}>
              {data.topPages.length === 0 ? (
                <Empty />
              ) : (
                <div className="space-y-2.5">
                  {data.topPages.map((p) => (
                    <BarRow
                      key={p.path}
                      label={p.path}
                      value={p.views}
                      max={data.topPages[0].views}
                      color="#4A33EE"
                      mono
                      fmt={fmt}
                    />
                  ))}
                </div>
              )}
            </Panel>

            {/* ── Language split ───────────────────────────── */}
            <Panel title="Language" subtitle="Page views by UI language">
              {data.byLanguage.length === 0 ? (
                <Empty />
              ) : (
                <div className="space-y-2.5">
                  {data.byLanguage.map((l) => (
                    <BarRow
                      key={l.language}
                      label={l.language === "ar" ? "Arabic" : l.language === "en" ? "English" : l.language}
                      value={l.count}
                      max={Math.max(...data.byLanguage.map((x) => x.count))}
                      color="#7A5AF8"
                      fmt={fmt}
                    />
                  ))}
                </div>
              )}
            </Panel>
          </div>

          {/* ── Recent users ───────────────────────────────── */}
          <Panel title="Users & emails" subtitle={`${fmt(data.totals.users)} total · newest first`}>
            {data.recentUsers.length === 0 ? (
              <Empty />
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-sand text-[11px] uppercase tracking-wide text-stone">
                      <th className="pb-2 pe-4 font-bold">Email</th>
                      <th className="pb-2 pe-4 font-bold">Name</th>
                      <th className="pb-2 font-bold">Joined</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.recentUsers.map((u) => (
                      <tr key={u.id} className="border-b border-sand/60">
                        <td className="py-2 pe-4">
                          <a href={`mailto:${u.email}`} className="font-medium text-rust hover:underline">{u.email}</a>
                        </td>
                        <td className="py-2 pe-4 text-mud">{u.name || "—"}</td>
                        <td className="py-2 text-stone">
                          {u.createdAt ? new Date(u.createdAt).toLocaleDateString() : "—"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Panel>

          {backend.mode === "demo" && (
            <p className="text-center text-xs text-stone/70">
              Demo mode — analytics are stored in this browser only. Live data appears once Supabase is connected.
            </p>
          )}
        </div>
      )}
    </div>
  );
}

// ── Small presentational building blocks ──────────────────────

function Stat({ label, value, hint, accent }: { label: string; value: string; hint?: string; accent?: string }) {
  return (
    <div className="rounded-2xl border border-sand bg-white p-4">
      <div className="text-[11px] font-bold uppercase tracking-wide text-stone">{label}</div>
      <div className="mt-1 font-serif text-[26px] font-bold leading-none" style={{ color: accent ?? "#010126" }}>{value}</div>
      {hint && <div className="mt-1 text-[11px] text-stone">{hint}</div>}
    </div>
  );
}

function Panel({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-sand bg-white p-5">
      <div className="mb-4">
        <h3 className="font-serif text-lg font-semibold text-ink">{title}</h3>
        {subtitle && <p className="text-xs text-stone">{subtitle}</p>}
      </div>
      {children}
    </section>
  );
}

function TrafficChart({ series }: { series: AnalyticsOverview["timeseries"] }) {
  const max = Math.max(1, ...series.map((d) => d.views));
  return (
    <div>
      <div className="flex h-40 items-end gap-[3px]">
        {series.map((d) => (
          <div
            key={d.date}
            className="group relative flex-1 rounded-t-sm bg-rust/80 transition hover:bg-rust"
            style={{ height: `${Math.max(2, (d.views / max) * 100)}%` }}
            title={`${d.date}: ${d.views} views · ${d.visitors} visitors`}
          />
        ))}
      </div>
      <div className="mt-2 flex justify-between text-[10px] text-stone">
        <span>{series[0]?.date}</span>
        <span>{series[series.length - 1]?.date}</span>
      </div>
    </div>
  );
}

function BarRow({
  label, value, max, color, mono, fmt,
}: { label: string; value: number; max: number; color: string; mono?: boolean; fmt: (n: number) => string }) {
  return (
    <div className="flex items-center gap-3 text-[12px]">
      <span className={`w-28 flex-none truncate text-mud sm:w-40 ${mono ? "font-mono" : ""}`} title={label}>{label}</span>
      <div className="h-2 flex-1 overflow-hidden rounded-full bg-paper">
        <div className="h-full rounded-full" style={{ width: `${max > 0 ? (value / max) * 100 : 0}%`, background: color }} />
      </div>
      <span className="w-10 flex-none text-right font-mono text-stone">{fmt(value)}</span>
    </div>
  );
}

function Funnel({ rows, fmt }: { rows: { label: string; value: number; color: string }[]; fmt: (n: number) => string }) {
  // Bars are scaled to the largest step so none overflows — a later step can
  // legitimately exceed an earlier one (e.g. repeat diagnostics per visitor).
  const top = Math.max(1, ...rows.map((r) => r.value));
  return (
    <div className="space-y-3">
      {rows.map((r, i) => {
        const prev = i === 0 ? null : rows[i - 1].value;
        // Only surface a conversion badge for a normal narrowing step (≤100%);
        // a step that grows vs the prior one would make ">100%" read as a bug.
        const conv = prev && prev > 0 ? Math.round((r.value / prev) * 100) : null;
        const showConv = conv != null && conv <= 100;
        return (
          <div key={r.label}>
            <div className="mb-1 flex items-baseline justify-between text-[12px]">
              <span className="font-semibold text-ink">{r.label}</span>
              <span className="font-mono text-stone">
                {fmt(r.value)}
                {showConv && <span className="ms-2 text-[11px] text-stone/70">{conv}% of prev</span>}
              </span>
            </div>
            <div className="h-6 overflow-hidden rounded-md bg-paper">
              <div className="h-full rounded-md" style={{ width: `${Math.min(100, (r.value / top) * 100)}%`, background: r.color }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

function Empty() {
  return <p className="py-6 text-center text-sm text-stone">No data in this window yet.</p>;
}
