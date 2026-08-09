import { useCallback, useEffect, useMemo, useState } from "react";
import { Container, Eyebrow } from "@/components/ui";
import { backend } from "@/lib/backend";
import type { ConsultationRequest, ConsultationStatus } from "@/lib/backend/contract";
import { useAuth } from "@/context/AuthContext";
import { useLang } from "@/context/LangContext";
import { useUI } from "@/context/UIContext";
import { isAdmin } from "@/lib/admin";
import { AnalyticsDashboard } from "./AnalyticsDashboard";

type AdminTab = "dashboard" | "consultations";

const STATUS_ORDER: ConsultationStatus[] = ["new", "contacted", "scheduled", "closed"];

const STATUS_STYLE: Record<ConsultationStatus, { bg: string; color: string }> = {
  new: { bg: "#4A33EE18", color: "#4A33EE" },
  contacted: { bg: "#5FE3B822", color: "#00A86B" },
  scheduled: { bg: "#7A5AF818", color: "#7A5AF8" },
  closed: { bg: "#6E719118", color: "#6E7191" },
};

export function AdminPage() {
  const { t } = useLang();
  const a = t.ui.admin;
  const { user, loading: authLoading } = useAuth();
  const { openAuth } = useUI();
  const admin = isAdmin(user?.email);

  const [tab, setTab] = useState<AdminTab>("dashboard");
  const [items, setItems] = useState<ConsultationRequest[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<ConsultationStatus | "all">("all");

  const statusLabel = useCallback(
    (s: ConsultationStatus) =>
      ({ new: a.statusNew, contacted: a.statusContacted, scheduled: a.statusScheduled, closed: a.statusClosed })[s],
    [a],
  );

  const load = useCallback(async () => {
    const res = await backend.consultations.list();
    if (res.ok) setItems(res.data);
    else setError(res.error);
  }, []);

  useEffect(() => {
    if (admin) void load();
  }, [admin, load]);

  const setStatus = async (id: string, status: ConsultationStatus) => {
    // Optimistic — reflect the change immediately, then persist.
    setItems((prev) => prev?.map((r) => (r.id === id ? { ...r, status } : r)) ?? prev);
    const res = await backend.consultations.updateStatus(id, status);
    if (!res.ok) {
      setError(res.error);
      void load();
    }
  };

  const filtered = useMemo(() => {
    if (!items) return [];
    const q = query.trim().toLowerCase();
    return items.filter((r) => {
      if (statusFilter !== "all" && r.status !== statusFilter) return false;
      if (!q) return true;
      return [r.name, r.company, r.email, r.objective, r.brief]
        .filter(Boolean)
        .some((v) => v!.toLowerCase().includes(q));
    });
  }, [items, query, statusFilter]);

  if (authLoading) return null;

  // Not signed in → invite sign-in (no silent redirect).
  if (!user) {
    return (
      <Container className="py-16">
        <div className="mx-auto max-w-md rounded-2xl border border-sand bg-cream/50 p-8 text-center">
          <h1 className="mb-2 font-serif text-2xl text-ink">{a.signInTitle}</h1>
          <p className="mb-5 text-sm text-stone">{a.signInSub}</p>
          <button
            onClick={() => openAuth("signin")}
            className="rounded-lg bg-rust px-6 py-2.5 text-sm font-semibold text-cream hover:bg-rust/90"
          >
            {a.signInCta}
          </button>
        </div>
      </Container>
    );
  }

  // Signed in but not an admin → explain, don't redirect.
  if (!admin) {
    return (
      <Container className="py-16">
        <div className="mx-auto max-w-md rounded-2xl border border-sand bg-cream/50 p-8 text-center">
          <h1 className="mb-2 font-serif text-2xl text-ink">{a.denied}</h1>
          <p className="text-sm text-stone">{a.deniedSub}</p>
        </div>
      </Container>
    );
  }

  return (
    <Container className="py-12">
      <div className="mb-5">
        <Eyebrow>{a.eyebrow}</Eyebrow>
        <h1 className="font-serif text-3xl text-ink">{a.title}</h1>
        <p className="mt-1 text-sm text-stone">{a.sub}</p>
      </div>

      {/* Tab bar */}
      <div className="mb-6 flex gap-1 border-b border-sand">
        {([
          { id: "dashboard", label: a.tabDashboard },
          { id: "consultations", label: a.tabConsultations },
        ] as const).map((tb) => (
          <button
            key={tb.id}
            onClick={() => setTab(tb.id)}
            className={`-mb-px border-b-2 px-4 py-2.5 text-sm font-semibold transition ${
              tab === tb.id
                ? "border-rust text-ink"
                : "border-transparent text-stone hover:text-ink"
            }`}
          >
            {tb.label}
            {tb.id === "consultations" && items && items.length > 0 && (
              <span className="ms-2 rounded-full bg-oat px-2 py-0.5 text-[11px] font-bold text-mud">{items.length}</span>
            )}
          </button>
        ))}
      </div>

      {tab === "dashboard" ? <AnalyticsDashboard /> : renderInbox()}
    </Container>
  );

  // A plain render helper (not a component) so it inlines into the tree above
  // and the search input keeps focus across re-renders.
  function renderInbox() {
    return (
      <>
        <div className="mb-3 text-sm text-stone">{items ? `${items.length} ${a.total}` : ""}</div>
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <input
          className="min-w-[220px] flex-1 rounded-lg border border-sand bg-white px-3.5 py-2 text-sm outline-none focus:border-rust"
          placeholder={a.searchPh}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select
          className="rounded-lg border border-sand bg-white px-3 py-2 text-sm outline-none focus:border-rust"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as ConsultationStatus | "all")}
        >
          <option value="all">{a.allStatuses}</option>
          {STATUS_ORDER.map((s) => (
            <option key={s} value={s}>{statusLabel(s)}</option>
          ))}
        </select>
        <button onClick={() => void load()} className="rounded-lg border border-sand bg-white px-4 py-2 text-sm font-semibold text-mud hover:bg-ink/5">
          {a.refresh}
        </button>
      </div>

      {error && <p className="mb-4 text-sm text-clay">{error}</p>}

      {items === null ? (
        <p className="text-stone">{a.loading}</p>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-sand bg-cream/40 p-10 text-center text-stone">{a.empty}</div>
      ) : (
        <div className="space-y-4">
          {filtered.map((r) => (
            <article key={r.id} className="rounded-2xl border border-sand bg-white p-5">
              <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-serif text-lg font-semibold text-ink">{r.name}</h3>
                    {r.company && <span className="text-sm text-stone">· {r.company}</span>}
                  </div>
                  <div className="mt-0.5 flex flex-wrap gap-x-3 gap-y-0.5 text-xs text-stone">
                    <a href={`mailto:${r.email}`} className="font-medium text-rust hover:underline">{r.email}</a>
                    {r.phone && <span>{r.phone}</span>}
                    {r.role && <span>{r.role}</span>}
                    {r.website && <span>{r.website}</span>}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] text-stone">{new Date(r.createdAt).toLocaleString()}</span>
                  <select
                    value={r.status}
                    onChange={(e) => void setStatus(r.id, e.target.value as ConsultationStatus)}
                    className="rounded-full border-0 px-3 py-1 text-xs font-bold outline-none"
                    style={STATUS_STYLE[r.status]}
                  >
                    {STATUS_ORDER.map((s) => (
                      <option key={s} value={s}>{statusLabel(s)}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <Detail label={a.objectiveCol} value={r.objective} />
                <Detail label={a.briefCol} value={r.brief} />
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {r.sessionType && <Chip>{r.sessionType}</Chip>}
                {r.timeline && <Chip>{r.timeline}</Chip>}
                {r.companySize && <Chip>{r.companySize}</Chip>}
                {r.source && <Chip>{a.sourceCol}: {r.source}</Chip>}
              </div>

              {r.diagnosticContext && (
                <div className="mt-3 rounded-lg bg-oat px-3.5 py-2.5 text-xs text-mud">
                  <span className="font-semibold text-rust">{a.contextCol}: </span>{r.diagnosticContext}
                </div>
              )}
            </article>
          ))}
        </div>
      )}
      </>
    );
  }
}

function Detail({ label, value }: { label: string; value: string }) {
  if (!value) return null;
  return (
    <div>
      <div className="mb-1 text-[11px] font-bold uppercase tracking-wide text-stone">{label}</div>
      <p className="whitespace-pre-wrap text-sm leading-relaxed text-mud">{value}</p>
    </div>
  );
}

function Chip({ children }: { children: React.ReactNode }) {
  return <span className="rounded-full bg-oat px-2.5 py-1 text-[11px] font-semibold text-mud">{children}</span>;
}
