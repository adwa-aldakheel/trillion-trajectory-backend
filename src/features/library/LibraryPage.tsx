import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ConsultCta } from "@/components/ConsultCta";
import { CaseStudyModal } from "@/components/CaseStudyModal";
import { useLang } from "@/context/LangContext";
import { useContent } from "@/lib/i18n/useContent";
import type { CasebankEntry, CaseGroup, CaseRoute } from "@/lib/data/casebank";

const ROUTE_COLOR: Record<CaseRoute, string> = {
  A: "#4A33EE", B: "#002AAD", C: "#7A5AF8", none: "#6E7191", bubble: "#E5484D",
};

/** A company is in the Trillion Club when its standing is quoted in $-trillions. */
const isTrillion = (standing: string): boolean => /\$\s*~?\s*[\d.]+\s*T\b/.test(standing);

type StudyFilter = CaseGroup | "all" | "trillion";

export function LibraryPage() {
  const navigate = useNavigate();
  const { t } = useLang();
  const l = t.ui.lib;
  const c = useContent();

  // The Case Studies library — the 90-company casebank, filterable.
  const [studyEntry, setStudyEntry] = useState<CasebankEntry | null>(null);
  const [csSearch, setCsSearch] = useState("");
  const [csGroup, setCsGroup] = useState<StudyFilter>("all");
  const [csRoute, setCsRoute] = useState<CaseRoute | "all">("all");

  const groupOpts: { key: StudyFilter; label: string }[] = [
    { key: "all", label: l.csAll },
    { key: "trillion", label: l.trillionClub },
    { key: "listed-success", label: l.csListedSuccess },
    { key: "listed-failure", label: l.csListedFailure },
    { key: "venture-success", label: l.csVentureSuccess },
    { key: "venture-failure", label: l.csVentureFailure },
  ];
  const ROUTE_ORDER: CaseRoute[] = ["A", "B", "C", "none", "bubble"];
  const routesPresent = ROUTE_ORDER.filter((r) => c.casebank.some((e) => e.route === r));

  const filteredStudies = useMemo(() => {
    const q = csSearch.trim().toLowerCase();
    return c.casebank.filter(
      (e) =>
        (csGroup === "all" || (csGroup === "trillion" ? isTrillion(e.standing) : e.group === csGroup)) &&
        (csRoute === "all" || e.route === csRoute) &&
        (q === "" || e.name.toLowerCase().includes(q)),
    );
  }, [c.casebank, csSearch, csGroup, csRoute]);
  const filtersActive = csSearch !== "" || csGroup !== "all" || csRoute !== "all";
  const clearFilters = () => { setCsSearch(""); setCsGroup("all"); setCsRoute("all"); };

  return (
    <div className="mx-auto w-full max-w-content px-5 py-10 sm:px-10">
      <h1 className="mb-2 font-serif text-[32px] font-semibold text-ink">{l.toolLibrary}</h1>
      <p className="mb-8 text-[15px] text-mud">{l.toolLibrarySub}</p>
      <div className="mb-12 grid gap-[18px] sm:grid-cols-2 lg:grid-cols-3">
        {c.instruments.map((tool) => (
          <button key={tool.id} onClick={() => navigate(tool.id === "locator" || tool.id === "scorecard" ? "/diagnostic" : "/results")}
            className="rounded-2xl border border-sand bg-white p-6 text-left">
            <div className="mb-4 flex h-[34px] w-[34px] items-center justify-center rounded-lg bg-paper text-sm font-bold text-ink">{tool.num}</div>
            <div className="mb-1.5 text-[17px] font-semibold text-ink">{tool.name}</div>
            <div className="mb-2.5 text-xs font-bold text-rust">{tool.question}</div>
            <div className="text-sm leading-[1.5] text-mud">{tool.description}</div>
          </button>
        ))}
      </div>

      {/* ══ CASE STUDIES — the 90-company casebank, filterable ══ */}
      <h2 className="mb-2 font-serif text-[26px] font-semibold text-ink">{l.caseStudies}</h2>
      <p className="mb-5 max-w-[760px] text-[15px] leading-[1.6] text-mud">{l.caseStudiesSub}</p>

      <div className="mb-6 flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {groupOpts.map((g) => (
            <button key={g.key} onClick={() => setCsGroup(g.key)}
              className="rounded-full border px-3.5 py-1.5 text-[12px] font-semibold transition"
              style={{
                borderColor: csGroup === g.key ? "#010126" : "#E2E4F2",
                background: csGroup === g.key ? "#010126" : "transparent",
                color: csGroup === g.key ? "#F4F5FA" : "#3D3D54",
              }}>
              {g.label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <input value={csSearch} onChange={(e) => setCsSearch(e.target.value)} placeholder={l.csSearch}
            className="min-w-[220px] flex-1 rounded-lg border border-sand px-3 py-2 text-sm outline-none focus:border-rust" />
          <select value={csRoute} onChange={(e) => setCsRoute(e.target.value as CaseRoute | "all")}
            className="rounded-lg border border-sand bg-white px-3 py-2 text-sm text-ink outline-none focus:border-rust">
            <option value="all">{l.csAllRoutes}</option>
            {routesPresent.map((r) => (<option key={r} value={r}>{c.phrases.routeLabel[r]}</option>))}
          </select>
          <span className="text-[13px] font-semibold text-stone">{filteredStudies.length} {l.csCompanies}</span>
          {filtersActive && (
            <button onClick={clearFilters} className="text-[13px] font-semibold text-rust hover:underline">{l.csClear}</button>
          )}
        </div>
      </div>

      {filteredStudies.length === 0 ? (
        <div className="mb-12 rounded-xl border border-dashed border-sand bg-paper/40 px-5 py-10 text-center text-[14px] text-stone">{l.csNoResults}</div>
      ) : (
        <div className="mb-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredStudies.map((e) => {
            const oc = e.outcome === "success" ? "#00A86B" : "#E5484D";
            return (
              <button key={e.id} onClick={() => setStudyEntry(e)}
                className="rounded-[14px] border border-sand bg-white p-5 text-left transition hover:border-ink/30 hover:shadow-sm"
                style={{ borderTop: `4px solid ${oc}` }}>
                <div className="mb-0.5 font-serif text-[17px] font-bold text-ink">{e.name}</div>
                <div className="mb-2.5 text-[11px] text-stone">{e.sector}</div>
                <div className="mb-3 text-[12.5px] leading-[1.45] text-mud">{e.thesis}</div>
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full bg-paper px-2.5 py-1 text-[11px] font-bold text-ink">L{e.altitude}</span>
                  <span className="rounded-full bg-paper px-2.5 py-1 text-[11px] font-bold text-ink">ALI {e.abi}</span>
                  <span className="rounded-full bg-paper px-2.5 py-1 text-[11px] font-bold" style={{ color: ROUTE_COLOR[e.route] }}>{c.phrases.routeLabel[e.route]}</span>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {studyEntry && (
        <CaseStudyModal
          entry={studyEntry} attrMeta={c.attrMeta} routeLabel={c.phrases.routeLabel[studyEntry.route]}
          v={t.ui.results.v2} onClose={() => setStudyEntry(null)}
        />
      )}

      <ConsultCta />
    </div>
  );
}
