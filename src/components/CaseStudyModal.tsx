import { useEffect } from "react";
import { FAMILY_COLORS, type AttrMeta } from "@/lib/data/framework";
import type { Scores } from "@/lib/data/cases";
import type { CasebankEntry } from "@/lib/data/casebank";
import { CASEBANK_STUDIES } from "@/lib/data/casebankStudies";

/** The v2 string bundle the modal reads from (shared with the results page). */
export type V2Strings = import("@/lib/i18n/strings").Strings["ui"]["results"]["v2"];

/**
 * The full case-study read-out for a casebank company. Used both by Shadow Match
 * (with `userScores`/`distance`, showing a scorecard-vs-yours comparison) and by
 * the Library's Case Studies grid (solo, no comparison).
 */
export function CaseStudyModal({
  entry, attrMeta, routeLabel, v, onClose, userScores, distance,
}: {
  entry: CasebankEntry;
  attrMeta: AttrMeta[];
  routeLabel: string;
  v: V2Strings;
  onClose: () => void;
  /** When provided, the scorecard overlays the user's scores and shows the distance. */
  userScores?: Scores;
  distance?: number;
}) {
  const study = CASEBANK_STUDIES[entry.id];
  const outcomeColor = entry.outcome === "success" ? "#00A86B" : "#E5484D";
  const compare = !!userScores;

  useEffect(() => {
    const onKey = (ev: KeyboardEvent) => ev.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (!study) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-ink/60 p-4 sm:p-8" onClick={onClose}>
      <div className="my-auto w-full max-w-2xl rounded-2xl bg-white shadow-2xl" onClick={(ev) => ev.stopPropagation()}>
        {/* Header */}
        <div className="sticky top-0 flex items-start justify-between gap-4 rounded-t-2xl border-b border-sand bg-white px-6 py-4" style={{ borderTop: `4px solid ${outcomeColor}` }}>
          <div>
            <div className="font-serif text-[22px] font-bold text-ink">{entry.name}</div>
            <div className="mt-0.5 text-[12px] text-stone">{entry.sector} · {entry.standing}</div>
          </div>
          <button onClick={onClose} className="flex-none rounded-lg border border-sand px-3 py-1.5 text-[12px] font-semibold text-mud hover:bg-paper">{v.shadows.studyClose} ✕</button>
        </div>

        <div className="px-6 py-5">
          {/* Snapshot chips */}
          <div className="mb-4 flex flex-wrap gap-2 font-mono text-[11px]">
            <span className="rounded-full bg-paper px-2.5 py-1 text-ink">{v.shadows.alt} L{entry.altitude}</span>
            <span className="rounded-full bg-paper px-2.5 py-1 text-ink">{v.shadows.abi} {entry.abi}</span>
            <span className="rounded-full bg-paper px-2.5 py-1 text-ink">{v.shadows.route} {routeLabel}</span>
            {compare && distance != null && (
              <span className="rounded-full px-2.5 py-1 font-sans font-semibold text-white" style={{ background: outcomeColor }}>{v.shadows.distance} {distance} {v.shadows.distanceMax}</span>
            )}
          </div>

          <div className="mb-4 font-serif text-[16px] italic leading-snug text-ink">{entry.thesis}</div>

          <Section label={v.shadows.studyBusiness}>{study.business}</Section>
          <Section label={v.shadows.studyDecisive}>{study.decisive}</Section>
          <Section label={v.shadows.studyVerdict} highlight={outcomeColor}>{study.verdict}</Section>

          {/* Metrics */}
          {study.metrics.length > 0 && (
            <div className="mb-4 grid gap-x-5 gap-y-2 rounded-xl border border-sand bg-oat/30 p-4 sm:grid-cols-2">
              {study.metrics.map((m) => (
                <div key={m.label}>
                  <div className="text-[10.5px] font-bold uppercase tracking-wide text-stone">{m.label}</div>
                  <div className="text-[13px] font-semibold text-ink">{m.figure}</div>
                </div>
              ))}
            </div>
          )}

          {/* Scorecard (with the user's overlay when comparing) */}
          <div className="mb-1 text-[11px] font-bold uppercase tracking-[0.08em] text-stone">{compare ? v.shadows.studyScorecard : v.shadows.studyScorecardSolo}</div>
          <p className="mb-2.5 text-[11px] leading-snug text-stone">{v.shadows.studyScorecardLegend}</p>
          {compare && (
            <div className="mb-2 flex gap-4 text-[11px]">
              <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm" style={{ background: outcomeColor }} />{v.shadows.studyThisCompany}</span>
              <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-ink" />{v.shadows.studyYou}</span>
            </div>
          )}
          <div className="space-y-2">
            {attrMeta.map((a) => (
              <div key={a.code} className="flex items-center gap-2.5 text-[11px]" title={`${a.code} · ${a.name} — ${a.def}`}>
                <span className="w-7 flex-none font-mono font-bold" style={{ color: FAMILY_COLORS[a.family] }}>{a.code}</span>
                <div className="w-32 flex-none sm:w-44">
                  <div className="truncate font-semibold text-ink">{a.name}</div>
                  <div className="hidden truncate text-[10px] leading-tight text-stone sm:block">{a.def}</div>
                </div>
                <div className="flex flex-1 flex-col gap-1">
                  <Bar value={entry.scores[a.code]} color={outcomeColor} />
                  {compare && userScores && <Bar value={userScores[a.code]} color="#010126" />}
                </div>
                <span className="w-12 flex-none text-right font-mono text-stone">
                  {entry.scores[a.code]}{compare && userScores ? ` · ${userScores[a.code]}` : ""}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Section({ label, children, highlight }: { label: string; children: React.ReactNode; highlight?: string }) {
  return (
    <div className="mb-4">
      <div className="mb-1 text-[11px] font-bold uppercase tracking-[0.08em]" style={{ color: highlight ?? "#6E7191" }}>{label}</div>
      <div className="text-[13.5px] leading-[1.6] text-mud">{children}</div>
    </div>
  );
}

function Bar({ value, color }: { value: number; color: string }) {
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-paper">
      <div className="h-full rounded-full" style={{ width: `${(value / 5) * 100}%`, background: color }} />
    </div>
  );
}
