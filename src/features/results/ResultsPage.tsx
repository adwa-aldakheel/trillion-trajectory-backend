import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Radar } from "@/components/Radar";
import { useDiagnostic } from "@/context/DiagnosticContext";
import { useLang } from "@/context/LangContext";
import { useContent } from "@/lib/i18n/useContent";
import {
  computeAltitude, computeDiagnosis, diagnosisSentence,
  familyNarratives, priorities, nextMove, flagChips, resultsLadder, matrixPosition,
  computeRouteStudio, computeCeilingV2, shadowPair, shadowDistance, type CeilingV2,
} from "@/lib/engine";
import type { AttrCode, AttrMeta } from "@/lib/data/framework";
import type { RoutePlayId } from "@/lib/data/routes";
import type { Scores } from "@/lib/data/cases";
import type { CasebankEntry } from "@/lib/data/casebank";
import { CASEBANK_STUDIES } from "@/lib/data/casebankStudies";

const MATRIX_REFS = [
  { name: "NVIDIA", left: "100%", top: "0%", color: "#4A33EE", labelTop: "-6%" },
  { name: "Apple", left: "92%", top: "0%", color: "#4A33EE", labelTop: "-3%" },
  { name: "Amazon", left: "84%", top: "0%", color: "#4A33EE", labelTop: "4%" },
  { name: "TSMC", left: "100%", top: "50%", color: "#002AAD", labelTop: "54%" },
  { name: "Micron", left: "72%", top: "66.7%", color: "#002AAD", labelTop: "70%" },
  { name: "Berkshire", left: "24%", top: "50%", color: "#7A5AF8", labelTop: "54%" },
  { name: "Netflix", left: "60%", top: "50%", color: "#6E7191", labelTop: "54%" },
];

/** Money given a value in $B — promotes to $T past a trillion and drops to $M
 *  below a billion, so small ambitions and ceilings read cleanly. */
const money = (b: number): string => {
  if (b >= 1000) return `$${(b / 1000).toFixed(b >= 10000 ? 0 : 1)}T`;
  if (b >= 10) return `$${Math.round(b)}B`;
  if (b >= 1) return `$${Number.isInteger(b) ? b : b.toFixed(1)}B`;
  return `$${Math.round(b * 1000)}M`;
};
const pct = (x: number): string => `${Math.round(x * 100)}%`;
const one = (x: number): string => x.toFixed(1);

export function ResultsPage() {
  const d = useDiagnostic();
  const { t } = useLang();
  const r = t.ui.results;
  const v = r.v2;
  const c = useContent();
  const navigate = useNavigate();

  const attrName = (code: AttrCode): string => c.attrMeta.find((a) => a.code === code)?.name ?? code;

  const altitude = useMemo(() => computeAltitude(d.locator, c.levels), [d.locator, c.levels]);
  const diagnosis = useMemo(() => computeDiagnosis(d.scores, altitude.level, c), [d.scores, altitude.level, c]);
  const narratives = useMemo(() => familyNarratives(d.scores, diagnosis, c), [d.scores, diagnosis, c]);
  const ladder = useMemo(() => resultsLadder(altitude.level, c.levels), [altitude.level, c.levels]);
  const you = useMemo(() => matrixPosition(altitude.level, diagnosis.control), [altitude.level, diagnosis.control]);
  const chips = flagChips(diagnosis, c);
  const prio = priorities(diagnosis, c);

  // v2 instruments.
  const studio = useMemo(
    () => computeRouteStudio(d.scores, altitude.level, diagnosis.route.key, {
      chosen: d.chosenRoute, gate3: d.gate3Evidence, plays: c.routePlays, diagnosedNote: c.diagnosedNote, gateLabels: c.gateLabels,
    }),
    [d.scores, altitude.level, diagnosis.route.key, d.chosenRoute, d.gate3Evidence, c],
  );
  const industry = useMemo(() => c.atlas.find((i) => i.id === d.industryId) ?? null, [c.atlas, d.industryId]);
  const ceiling = useMemo<CeilingV2 | null>(
    () => (industry ? computeCeilingV2(industry, d.scores, altitude.level, diagnosis.route.key, d.chosenRoute, d.ambitionB) : null),
    [industry, d.scores, altitude.level, diagnosis.route.key, d.chosenRoute, d.ambitionB],
  );
  const shadows = useMemo(() => shadowPair(d.scores), [d.scores]);
  const [openStudy, setOpenStudy] = useState<CasebankEntry | null>(null);

  // Ambition is entered in $M and stored in $B. A free-text field so the user can
  // clear it and type their own number (the old numeric input snapped back to 0).
  const [ambitionM, setAmbitionM] = useState<string>(() => (d.ambitionB > 0 ? String(Math.round(d.ambitionB * 1000)) : ""));
  useEffect(() => {
    const parsed = ambitionM.trim() === "" ? 0 : Number(ambitionM) / 1000;
    if (parsed !== d.ambitionB) setAmbitionM(d.ambitionB > 0 ? String(Math.round(d.ambitionB * 1000)) : "");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [d.ambitionB]);
  const onAmbition = (raw: string) => {
    if (raw !== "" && !/^\d*\.?\d*$/.test(raw)) return; // digits + one dot only
    setAmbitionM(raw);
    const n = raw.trim() === "" ? 0 : Number(raw);
    if (!Number.isNaN(n)) d.setAmbitionB(n / 1000); // $M → $B for the engine
  };

  const statusText = studio.activated
    ? v.studio.activatedWord
    : `${v.studio.building} — ${studio.gatesPassed} ${v.studio.gatesOf}`;

  const diagnosticContext =
    `L${altitude.level} · ${altitude.name} · ABI ${diagnosis.tti.score}/100 · ` +
    `${r.route}: ${diagnosis.route.label}` +
    (ceiling ? ` · ${r.ceiling}: ${money(ceiling.ownedCeilingB)}` : "");
  const goConsult = () =>
    navigate("/consult", { state: { diagnosticContext, company: d.companyName } });

  const userTags: string[] = [diagnosis.route.key, ...diagnosis.weakest.map((w) => w.code)];
  if (diagnosis.bubbleFlag) userTags.push("bubble");
  if (diagnosis.decayWatch) userTags.push("decay");
  const scalePref = altitude.level <= 3 ? "billion" : "trillion";
  const matched = [...c.caseStudies]
    .map((cs) => ({ ...cs, m: cs.tags.filter((tg) => userTags.includes(tg)).length + (cs.scale === scalePref ? 0.5 : 0) }))
    .sort((a, b) => b.m - a.m)
    .slice(0, 3);

  const vizTab = (label: string, active: boolean, onClick: () => void) => (
    <button onClick={onClick} className="rounded-full px-3.5 py-[7px] text-[13px] font-semibold"
      style={{ background: active ? "#010126" : "transparent", color: active ? "#5FE3B8" : "#3D3D54" }}>
      {label}
    </button>
  );

  const verdictView = ceiling && d.ambitionB > 0
    ? ({
        OWN: { word: v.ceiling.ownV, body: v.ceiling.ownBody, color: "#00A86B" },
        BUILD: { word: v.ceiling.buildV, body: v.ceiling.buildBody, color: "#4A33EE" },
        REPOSITION: { word: v.ceiling.repV, body: v.ceiling.repBody, color: "#E5484D" },
      } as const)[ceiling.verdict]
    : null;

  const routeCards: RoutePlayId[] = ["A", "B", "C"];

  return (
    <div className="mx-auto w-full max-w-content px-5 py-10 sm:px-10">
      <div className="mb-6 rounded-[18px] bg-ink px-9 py-8">
        <span className="mb-4 inline-block rounded-full bg-gold px-3.5 py-[5px] text-xs font-bold text-ink">
          {diagnosis.tti.tier} · ABI {diagnosis.tti.score}/100
        </span>
        <div className="mb-5 max-w-[820px] font-serif text-[22px] leading-relaxed text-paper">
          {diagnosisSentence(altitude, diagnosis, c)}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button onClick={() => window.print()} className="rounded-[10px] bg-gold px-[22px] py-3 text-sm font-bold text-ink">
            {r.exportPdf}
          </button>
          <button onClick={goConsult} className="rounded-[10px] border border-gold/60 px-[22px] py-3 text-sm font-bold text-gold hover:bg-gold/10">
            {r.ctaTopButton}
          </button>
        </div>
      </div>

      {/* Top CTA — route the user to a licensed consultant */}
      <button
        onClick={goConsult}
        className="mb-6 flex w-full flex-col items-start gap-3 rounded-2xl border border-rust/25 bg-oat px-6 py-5 text-left transition hover:border-rust/50 sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <div className="mb-1 text-xs font-bold uppercase tracking-[0.14em] text-rust">{r.ctaTopEyebrow}</div>
          <div className="mb-1 font-serif text-[19px] font-semibold text-ink">{r.ctaTopTitle}</div>
          <div className="max-w-2xl text-sm leading-relaxed text-mud">{r.ctaTopBody}</div>
        </div>
        <span className="flex-none rounded-lg bg-rust px-5 py-2.5 text-sm font-semibold text-cream">{r.ctaTopButton}</span>
      </button>

      <div className="mb-4 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: r.altitude, value: `L${altitude.level} · ${altitude.name}`, color: "#010126", hint: r.explain.altitudeHint },
          { label: r.indexLabel, value: `${diagnosis.tti.score} · ${diagnosis.tti.tier}`, color: "#010126", hint: r.explain.abiHint },
          { label: r.route, value: diagnosis.route.label, color: diagnosis.route.color, hint: r.explain.routeHint },
          { label: r.ceiling, value: ceiling ? money(ceiling.ownedCeilingB) : "—", color: "#010126", hint: r.explain.ceilingHint },
        ].map((s) => (
          <div key={s.label} className="rounded-[14px] border border-sand bg-white p-[18px]">
            <div className="mb-1.5 text-xs text-stone">{s.label}</div>
            <div className="mb-2 text-[20px] font-bold" style={{ color: s.color }}>{s.value}</div>
            <div className="text-[11px] leading-[1.45] text-stone/80">{s.hint}</div>
          </div>
        ))}
      </div>

      {/* How the ABI score is built */}
      <div className="mb-6 rounded-[14px] border border-sand bg-oat/40 p-4">
        <div className="mb-1 text-xs font-bold uppercase tracking-[0.1em] text-rust">{r.explain.abiHowTitle}</div>
        <div className="max-w-3xl text-[13px] leading-[1.55] text-mud">{r.explain.abiHowBody}</div>
      </div>

      <div className="mb-6 flex flex-wrap gap-2.5">
        {chips.map((chip) => (
          <span key={chip.text} className="rounded-full px-3.5 py-2 text-[13px] font-semibold" style={{ background: chip.bg, color: chip.color }}>
            {chip.text}
          </span>
        ))}
      </div>

      <HubVerdict
        state={altitude.level >= 4 ? (diagnosis.hubRealityFail ? "fail" : "pass") : "ahead"}
        copy={r.hub}
      />

      {/* ══ BLUEPRINT — the assembled strategy, read to a board ══ */}
      <div className="mb-6 overflow-hidden rounded-[18px] border-2 border-ink/10 bg-gradient-to-br from-ink to-[#12123a]">
        <div className="border-b border-white/10 px-7 py-5">
          <div className="font-serif text-[22px] font-semibold text-gold">{v.blueprint.title}</div>
          <div className="mt-1 max-w-3xl text-[13px] leading-[1.55] text-paper/70">{v.blueprint.intro}</div>
        </div>
        <div className="grid gap-px bg-white/10 sm:grid-cols-2">
          {/* 1 · Where you stand */}
          <BpCell title={v.blueprint.s1}>
            {v.blueprint.standAt} <b className="text-paper">L{altitude.level} · {altitude.name}</b> {v.blueprint.index}{" "}
            <b className="text-paper">{diagnosis.tti.score}/100</b> — {diagnosis.tti.tier}. {v.blueprint.diagRoute}:{" "}
            <b className="text-paper">{c.phrases.routeLabel[diagnosis.route.key]}</b>. {v.blueprint.chosenRoute}:{" "}
            <b style={{ color: studio.play.color }}>{studio.play.label}</b> — {v.blueprint.status} {statusText}.
          </BpCell>

          {/* 2 · Your industry */}
          <BpCell title={v.blueprint.s2}>
            {industry ? (
              <>
                {v.blueprint.inIndustry} <b className="text-paper">{industry.name}</b>{v.blueprint.topValue}:{" "}
                <b className="text-paper">{industry.topLayer}</b>. {v.blueprint.leadersMax}{" "}
                <b className="text-paper">{attrName(industry.leaderAttrs[0])}</b> {v.blueprint.and}{" "}
                <b className="text-paper">{attrName(industry.leaderAttrs[1])}</b>. {v.blueprint.youScore}{" "}
                <b className="text-paper">{d.scores[industry.leaderAttrs[0]]}/5</b> {v.blueprint.and}{" "}
                <b className="text-paper">{d.scores[industry.leaderAttrs[1]]}/5</b> {v.blueprint.gapHere}
              </>
            ) : (
              <span className="text-paper/50">{v.ceiling.intro}</span>
            )}
          </BpCell>

          {/* 3 · Your shadows */}
          <BpCell title={v.blueprint.s3}>
            {shadows.success && (
              <>
                {v.blueprint.nearestShape} <b className="text-paper">{shadows.success.entry.name}</b>
                {" "}<span className="text-paper/60">({shadows.success.entry.thesis})</span>. {v.blueprint.shapeSuccess} {v.blueprint.shapeNote}
              </>
            )}
          </BpCell>

          {/* 4 · Ceiling & gap */}
          <BpCell title={v.blueprint.s4}>
            {ceiling ? (
              <>
                {v.blueprint.ceilOwn}: <b className="text-paper">{money(ceiling.ownedCeilingB)}</b>. {v.blueprint.ceilCond}:{" "}
                <b className="text-paper">{money(ceiling.conditionalCeilingB)}</b> — {money(ceiling.routeGapB)} {v.blueprint.ceilGap}.{" "}
                {verdictView
                  ? <>{v.blueprint.ceilVerdict}: <b style={{ color: verdictView.color }}>{verdictView.word}</b>.</>
                  : <span className="text-paper/50">{v.ceiling.verdictPrompt}</span>}
              </>
            ) : (
              <span className="text-paper/50">{v.ceiling.industryPh}</span>
            )}
          </BpCell>

          {/* 5 · Next three moves (recommendations format, route-aware) */}
          <BpCell title={v.blueprint.s5}>
            <div className="space-y-2">
              {diagnosis.weakest.map((w) => (
                <div key={w.code}>
                  <b className="text-paper">{w.code} · {attrName(w.code)}</b>
                  <div className="text-paper/70">{c.routeMoves[w.code]}</div>
                </div>
              ))}
            </div>
          </BpCell>

          {/* 6 · Flags & cadence */}
          <BpCell title={v.blueprint.s6}>
            <div className="mb-2 flex flex-wrap gap-x-4 gap-y-1">
              <span>{v.blueprint.flagsBubble}: <b style={{ color: diagnosis.bubbleFlag ? "#FF6B6B" : "#5FE3B8" }}>{diagnosis.bubbleFlag ? v.blueprint.raised : v.blueprint.clear}</b></span>
              <span>{v.blueprint.flagsDecay}: <b style={{ color: diagnosis.decayWatch ? "#FF6B6B" : "#5FE3B8" }}>{diagnosis.decayWatch ? v.blueprint.raised : v.blueprint.clear}</b></span>
              <span>{v.blueprint.flagsRoute}: <b style={{ color: studio.activated ? "#5FE3B8" : "#F2C94C" }}>{studio.activated ? v.blueprint.clear : statusText}</b></span>
            </div>
            <div className="text-paper/60">{v.blueprint.kill}: {studio.play.killCriterion}</div>
            <div className="mt-1 text-paper/50">{v.blueprint.cadence}</div>
          </BpCell>
        </div>
      </div>

      {/* ══ Positioning viz (radar / ladder / matrix) ══ */}
      <div className="mb-6 rounded-2xl border border-sand bg-white p-[26px]">
        <div className="mb-5 flex items-center justify-between">
          <div className="font-serif text-[20px] font-semibold text-ink">{r.positioning}</div>
          <div className="flex gap-2 rounded-full bg-paper p-1">
            {vizTab(r.radar, d.vizMode === "radar", () => d.setVizMode("radar"))}
            {vizTab(r.ladder, d.vizMode === "ladder", () => d.setVizMode("ladder"))}
            {vizTab(r.routeMap, d.vizMode === "matrix", () => d.setVizMode("matrix"))}
          </div>
        </div>

        {d.vizMode === "radar" && (
          <>
            <div className="flex justify-center"><Radar diagnosis={diagnosis} /></div>
            <div className="mx-auto mt-1 max-w-md text-center text-[12px] leading-[1.5] text-stone">{r.explain.radarHint}</div>
            <div className="mt-4 grid gap-x-5 gap-y-2 border-t border-sand pt-4 sm:grid-cols-2 lg:grid-cols-3">
              {diagnosis.radarLegend.map((rl) => (
                <div key={rl.code} className="flex items-center justify-between text-xs">
                  <span className="mr-1.5 font-bold" style={{ color: rl.familyColor }}>{rl.code}</span>
                  <span className="flex-1 text-mud">{rl.name}</span>
                  <span className="ml-2 font-bold text-ink">{rl.score}/5</span>
                </div>
              ))}
            </div>
          </>
        )}

        {d.vizMode === "ladder" && (
          <div className="mx-auto flex max-w-[560px] flex-col items-center">
            {ladder.map((lv) => (
              <div key={lv.num} className="mb-2.5 flex h-[42px] items-center justify-center rounded-lg text-sm font-bold"
                style={{ width: lv.width, background: lv.bg, color: lv.color, border: lv.border }}>
                {lv.num} · {lv.name}
              </div>
            ))}
          </div>
        )}

        {d.vizMode === "matrix" && (
          <div className="relative mx-auto h-[320px] w-full max-w-[560px] rounded-xl border border-sand bg-paper">
            {MATRIX_REFS.map((ref) => (
              <div key={ref.name}>
                <div className="absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ left: ref.left, top: ref.top, background: ref.color }} />
                <div className="absolute text-[10px] text-stone" style={{ left: ref.left, top: ref.labelTop, transform: "translateX(-50%)" }}>{ref.name}</div>
              </div>
            ))}
            <div className="absolute z-[5] h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-gold bg-ink" style={{ left: you.left, top: you.top }} />
            <div className="absolute text-[11px] font-bold text-ink" style={{ left: you.left, top: you.labelTop, transform: "translateX(-50%)" }}>{r.you}</div>
            <div className="absolute bottom-1.5 left-2 text-[10px] text-stone">{r.control}</div>
            <div className="absolute left-2 top-1.5 text-[10px] text-stone">{r.altitudeAxis}</div>
          </div>
        )}
      </div>

      {/* ══ Family diagnosis ══ */}
      <div className="mb-6 rounded-2xl border border-sand bg-white p-6">
        <div className="mb-1.5 font-serif text-[18px] font-semibold text-ink">{r.familyDiagnosis}</div>
        <div className="mb-4 max-w-3xl text-[13px] leading-[1.55] text-stone">{r.explain.familyIntro}</div>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { label: c.familyLabel.position, color: "#4A33EE", text: narratives.position, what: r.explain.familyPositionWhat, avg: diagnosis.posAvg },
            { label: c.familyLabel.architecture, color: "#00A86B", text: narratives.architecture, what: r.explain.familyArchitectureWhat, avg: diagnosis.archAvg },
            { label: c.familyLabel.compounding, color: "#7A5AF8", text: narratives.compounding, what: r.explain.familyCompoundingWhat, avg: diagnosis.compAvg },
          ].map((f) => (
            <div key={f.label} style={{ borderTop: `3px solid ${f.color}`, paddingTop: 12 }}>
              <div className="mb-1 flex items-center justify-between gap-2">
                <div className="text-xs font-bold" style={{ color: f.color }}>{f.label}</div>
                <div className="font-mono text-[11px] font-semibold text-ink">{f.avg.toFixed(1)}/5</div>
              </div>
              <div className="mb-2 text-[11px] leading-[1.45] text-stone/80">{f.what}</div>
              <div className="text-[13px] leading-[1.55] text-mud">{f.text}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ══ Fix / protect ══ */}
      <div className="mb-6 grid gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-sand bg-white p-6">
          <div className="mb-1.5 font-serif text-[18px] font-semibold text-clay">{r.bindingConstraints}</div>
          <div className="mb-2 text-[12px] leading-[1.5] text-stone">{r.explain.constraintsIntro}</div>
          {diagnosis.weakest.map((g) => (
            <div key={g.code} className="border-t border-oat py-3.5">
              <div className="mb-1 text-sm font-bold text-ink">{g.code} · {g.name} — <span className="font-mono">{g.score}/5</span></div>
              <div className="mb-1.5 text-[13px] leading-[1.5] text-mud">{r.aimFor}: {g.a5}</div>
              <div className="text-[13px] font-medium leading-[1.5] text-clay">{r.fix}: {g.fixAdvice}</div>
            </div>
          ))}
        </div>
        <div className="rounded-2xl border border-sand bg-white p-6">
          <div className="mb-1.5 font-serif text-[18px] font-semibold text-teal">{r.yourEngine}</div>
          <div className="mb-2 text-[12px] leading-[1.5] text-stone">{r.explain.engineIntro}</div>
          {diagnosis.strongest.map((g) => (
            <div key={g.code} className="border-t border-oat py-3.5">
              <div className="mb-1 text-sm font-bold text-ink">{g.code} · {g.name} — <span className="font-mono">{g.score}/5</span></div>
              <div className="mb-1.5 text-[13px] leading-[1.5] text-mud">{r.operatingAt}: {g.note}</div>
              <div className="text-[13px] font-medium leading-[1.5] text-teal">{r.retain}: {g.retainAdvice}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ══ ROUTE STUDIO — the three-state route ══ */}
      <div className="mb-6 rounded-2xl border border-sand bg-white p-6">
        <div className="mb-1 font-serif text-[20px] font-semibold text-ink">{v.studio.title}</div>
        <div className="mb-5 max-w-3xl text-[13px] leading-[1.55] text-stone">{v.studio.intro}</div>

        <div className="grid gap-4 lg:grid-cols-3">
          {/* State 1 — diagnosed */}
          <div className="rounded-xl border border-sand bg-paper/50 p-4">
            <div className="mb-2 text-[11px] font-bold uppercase tracking-[0.1em] text-stone">{v.studio.diagnosed}</div>
            <div className="mb-2 text-[17px] font-bold" style={{ color: diagnosis.route.color }}>{c.phrases.routeLabel[diagnosis.route.key]}</div>
            <div className="mb-3 text-[12px] leading-[1.5] text-mud">{studio.diagnosed.note}</div>
            <div className="border-t border-sand pt-2 text-[11px] text-stone">
              {v.studio.bestFit}: <b className="text-ink">{c.routePlays[studio.bestFit].label}</b>
              <div className="mt-1 font-mono text-[11px] text-mud">{v.studio.fit} — A {one(studio.fit.A)} · B {one(studio.fit.B)} · C {one(studio.fit.C)}</div>
              <div className="mt-1 text-[10.5px] italic text-stone/80">{v.studio.recNote}</div>
            </div>
          </div>

          {/* State 2 — chosen */}
          <div className="rounded-xl border border-sand bg-paper/50 p-4">
            <div className="mb-2 text-[11px] font-bold uppercase tracking-[0.1em] text-stone">{v.studio.chosen}</div>
            <div className="mb-2 flex gap-1.5">
              {routeCards.map((id) => (
                <button key={id} onClick={() => d.setChosenRoute(id)}
                  className="flex-1 rounded-lg border px-2 py-2 text-[12px] font-bold transition"
                  style={{
                    borderColor: d.chosenRoute === id ? c.routePlays[id].color : "#E2E4F2",
                    background: d.chosenRoute === id ? `${c.routePlays[id].color}12` : "transparent",
                    color: d.chosenRoute === id ? c.routePlays[id].color : "#6E7191",
                  }}>
                  {id}
                </button>
              ))}
            </div>
            <div className="mb-2 text-[15px] font-bold" style={{ color: studio.play.color }}>{studio.play.label}</div>
            <div className="text-[12px] leading-[1.5] text-mud">
              {studio.chosenMatchesBestFit ? v.studio.chosenMatch : v.studio.chosenDiffers}
            </div>
          </div>

          {/* State 3 — activated */}
          <div className="rounded-xl border border-sand bg-paper/50 p-4">
            <div className="mb-2 text-[11px] font-bold uppercase tracking-[0.1em] text-stone">{v.studio.activated}</div>
            <div className="mb-3">
              {studio.gates.map((g) => (
                <div key={g.n} className="mb-1.5 flex items-start gap-2 text-[12px]">
                  <span className="mt-[1px] flex-none font-bold" style={{ color: g.pass ? "#00A86B" : "#B9BDD1" }}>{g.pass ? "✓" : "○"}</span>
                  <span className="text-mud">{g.full}</span>
                </div>
              ))}
            </div>
            <label className="mb-3 flex cursor-pointer items-start gap-2 rounded-lg bg-white p-2.5 text-[12px]">
              <input type="checkbox" checked={d.gate3Evidence} onChange={(e) => d.setGate3Evidence(e.target.checked)} className="mt-[2px] flex-none accent-rust" />
              <span className="text-mud">{v.studio.gate3}<span className="mt-0.5 block text-[10.5px] text-stone/80">{v.studio.gate3Hint}</span></span>
            </label>
            <div className="rounded-lg px-3 py-2 text-center text-[13px] font-bold"
              style={{ background: studio.activated ? "#E6F7F0" : "#FFF6E5", color: studio.activated ? "#00A86B" : "#B45309" }}>
              {statusText}
            </div>
          </div>
        </div>

        {/* Strategy card + kill criterion */}
        <div className="mt-5 rounded-xl border border-ink/10 bg-ink/[0.02] p-4">
          <div className="mb-3 text-xs font-bold uppercase tracking-[0.1em]" style={{ color: studio.play.color }}>{v.studio.cardTitle} · {studio.play.label}</div>
          <div className="grid gap-x-5 gap-y-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              [v.studio.card.objective, studio.play.card.objective],
              [v.studio.card.asset, studio.play.card.coreAsset],
              [v.studio.card.relationship, studio.play.card.relationship],
              [v.studio.card.model, studio.play.card.economicModel],
              [v.studio.card.proof, studio.play.card.mainProof],
              [v.studio.card.risk, studio.play.card.mainRisk],
              [v.studio.card.milestone, studio.play.card.firstMilestone],
            ].map(([label, val]) => (
              <div key={label}>
                <div className="text-[10.5px] font-bold uppercase tracking-wide text-stone">{label}</div>
                <div className="text-[13px] leading-[1.4] text-ink">{val}</div>
              </div>
            ))}
          </div>
          <div className="mt-3 border-t border-ink/10 pt-3 text-[12px] text-clay">
            <b>{v.studio.killLabel}:</b> {studio.play.killCriterion} <span className="text-stone">— {v.studio.killNote}</span>
          </div>
        </div>
        <div className="mt-3 text-[11px] leading-[1.5] text-stone/80">{v.studio.designRule}</div>
      </div>

      {/* ══ ROUTE ROADMAP (v2 sheet 5) — the chosen route made operational ══ */}
      <div className="mb-6 rounded-2xl border border-sand bg-white p-6">
        <div className="mb-1 font-serif text-[20px] font-semibold text-ink">{v.roadmap.title}</div>
        <div className="mb-4 max-w-3xl text-[13px] leading-[1.55] text-stone">{v.roadmap.intro}</div>
        <div className="mb-4 rounded-xl px-4 py-3 text-[14px] font-semibold" style={{ background: `${studio.play.color}0f`, color: studio.play.color }}>
          {v.roadmap.buildingRoute} {studio.play.label} — {studio.play.card.objective}
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <div className="mb-2 text-[11px] font-bold uppercase tracking-[0.08em] text-stone">{v.roadmap.questionsTitle}</div>
            <ol className="space-y-1.5">
              {studio.play.questions.map((q, i) => (
                <li key={q} className="flex gap-2 text-[13px] leading-[1.5] text-mud">
                  <span className="flex-none font-mono font-bold text-ink">{i + 1}.</span>{q}
                </li>
              ))}
            </ol>
          </div>
          <div>
            <div className="mb-2 text-[11px] font-bold uppercase tracking-[0.08em] text-stone">{v.roadmap.milestonesTitle}</div>
            <div className="space-y-2.5">
              {[v.roadmap.d90, v.roadmap.d180, v.roadmap.d365].map((label, i) => (
                <div key={label} className="rounded-lg bg-paper/50 px-3.5 py-2.5" style={{ borderInlineStart: `3px solid ${studio.play.color}` }}>
                  <div className="text-[11px] font-bold" style={{ color: studio.play.color }}>{label}</div>
                  <div className="text-[13px] leading-[1.5] text-mud">{studio.play.milestones[i]}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-4 border-t border-sand pt-3 text-[12px] leading-[1.5] text-clay">
          <b>{v.roadmap.killInForce}:</b> {studio.play.killCriterion} <span className="text-stone">— {v.roadmap.reviewNote}</span>
        </div>
      </div>

      {/* ══ CEILING TEST v2 ══ */}
      <div className="mb-6 rounded-2xl border border-sand bg-white p-6">
        <div className="mb-1 font-serif text-[20px] font-semibold text-ink">{v.ceiling.title}</div>
        <div className="mb-4 max-w-3xl text-[13px] leading-[1.55] text-stone">{v.ceiling.intro}</div>

        <div className="mb-5 grid gap-4 sm:grid-cols-2">
          <div>
            <div className="mb-1.5 text-xs text-stone">{v.ceiling.industry}</div>
            <select value={d.industryId} onChange={(e) => d.setIndustryId(e.target.value)}
              className="w-full rounded-lg border border-sand bg-white px-2.5 py-2.5 text-sm text-ink outline-none focus:border-rust">
              <option value="">{v.ceiling.industryPh}</option>
              {c.atlas.map((i) => (<option key={i.id} value={i.id}>{i.name}</option>))}
            </select>
          </div>
          <div>
            <div className="mb-1.5 flex items-center gap-1.5 text-xs text-stone">
              <span title={v.ceiling.ambitionHint}>{v.ceiling.ambition}</span>
              <span className="inline-flex h-[15px] w-[15px] cursor-help items-center justify-center rounded-full bg-sand text-[10px] font-bold text-mud" title={v.ceiling.ambitionExample}>?</span>
            </div>
            <input type="text" inputMode="decimal" value={ambitionM} onChange={(e) => onAmbition(e.target.value)} placeholder="1000"
              className="w-full rounded-lg border border-sand px-2.5 py-2.5 text-sm outline-none focus:border-rust" />
          </div>
        </div>

        {!ceiling || !industry ? (
          <div className="rounded-xl border border-dashed border-sand bg-paper/40 px-5 py-8 text-center text-[13px] text-stone">{v.ceiling.industryPh}</div>
        ) : (
          <>
            {/* Atlas read-out */}
            <div className="mb-4 rounded-xl border border-sand bg-oat/30 p-4">
              <div className="mb-2 text-xs font-bold uppercase tracking-[0.1em] text-rust">{v.ceiling.atlasTitle}</div>
              <div className="grid gap-x-5 gap-y-2 text-[12.5px] sm:grid-cols-2">
                <AtlasRow label={v.ceiling.pool} value={`${money(industry.poolB)}/yr · ${industry.growth}`} />
                <AtlasRow label={v.ceiling.topLayer} value={industry.topLayer} />
                <AtlasRow label={v.ceiling.chain} value={industry.valueChain} />
                <AtlasRow label={v.ceiling.leaders} value={`${attrName(industry.leaderAttrs[0])} + ${attrName(industry.leaderAttrs[1])}`} />
                <AtlasRow label={v.ceiling.exemplars} value={industry.exemplars} />
              </div>
            </div>

            {/* Two ceilings */}
            <div className="mb-4 grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-sand p-4">
                <div className="text-[11px] font-bold uppercase tracking-[0.08em] text-ink">{v.ceiling.owned}</div>
                <div className="mb-3 text-[11px] text-stone">{v.ceiling.ownedSub}</div>
                <WaterRow label={v.ceiling.pool} value={money(ceiling.poolB)} hint={v.ceiling.poolHint} />
                <WaterRow label={v.ceiling.access} value={pct(ceiling.ownedAccess)} hint={v.ceiling.accessHint} />
                <WaterRow label={v.ceiling.slice} value={pct(ceiling.ownedSlice)} hint={v.ceiling.sliceHint} />
                <WaterRow label={v.ceiling.multiple} value={`${ceiling.ownedMultiple}×`} hint={v.ceiling.multipleHint} />
                <div className="mt-2 flex items-center justify-between border-t border-sand pt-2.5">
                  <span className="text-[13px] font-bold text-ink">{v.ceiling.ownedCeiling}</span>
                  <span className="text-[20px] font-bold text-ink">{money(ceiling.ownedCeilingB)}</span>
                </div>
              </div>

              <div className="rounded-xl border-2 p-4" style={{ borderColor: `${studio.play.color}55` }}>
                <div className="text-[11px] font-bold uppercase tracking-[0.08em]" style={{ color: studio.play.color }}>{v.ceiling.conditional}</div>
                <div className="mb-3 text-[11px] text-stone">{v.ceiling.conditionalSub}</div>
                <WaterRow label={v.ceiling.access} value={pct(ceiling.conditionalAccess)} />
                <WaterRow label={v.ceiling.slice} value={pct(ceiling.conditionalSlice)} />
                <WaterRow label={v.ceiling.multiple} value={`${ceiling.conditionalMultiple}×`} />
                <div className="mt-2 flex items-center justify-between border-t border-sand pt-2.5">
                  <span className="text-[13px] font-bold" style={{ color: studio.play.color }}>{v.ceiling.conditionalCeiling}</span>
                  <span className="text-[20px] font-bold" style={{ color: studio.play.color }}>{money(ceiling.conditionalCeilingB)}</span>
                </div>
              </div>
            </div>

            {/* Route gap */}
            <div className="mb-4 flex flex-col gap-1 rounded-xl bg-ink px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="text-xs font-bold uppercase tracking-[0.1em] text-gold">{v.ceiling.gap}</div>
                <div className="mt-1 max-w-2xl text-[12px] leading-[1.5] text-paper/70">
                  {v.ceiling.gapHint} {v.ceiling.missingPrefix}{" "}
                  {studio.gates.filter((g) => !g.pass).map((g) => g.short).join(" · ") || v.ceiling.missingNone}
                </div>
              </div>
              <div className="text-[26px] font-bold text-gold">{money(ceiling.routeGapB)}</div>
            </div>

            {/* Verdict — shown once an ambition is entered, else a prompt */}
            {verdictView ? (
              <div className="rounded-xl border-2 p-5" style={{ borderColor: `${verdictView.color}55`, background: `${verdictView.color}0a` }}>
                <div className="mb-1 text-xs font-bold uppercase tracking-[0.12em]" style={{ color: verdictView.color }}>{v.ceiling.verdict}</div>
                <div className="mb-2 flex items-baseline gap-3">
                  <span className="text-[22px] font-bold" style={{ color: verdictView.color }}>{verdictView.word}</span>
                  <span className="text-[13px] text-stone">vs {money(d.ambitionB)}</span>
                </div>
                <div className="max-w-3xl text-[13px] leading-[1.55] text-mud">{verdictView.body}</div>
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-sand bg-paper/40 px-5 py-6 text-center text-[13px] text-stone">{v.ceiling.verdictPrompt}</div>
            )}

            <div className="mt-3 text-[11px] leading-[1.5] text-stone/70">{v.ceiling.method}</div>
          </>
        )}
      </div>

      {/* ══ SHADOW MATCH ══ */}
      <div className="mb-6 rounded-2xl border border-sand bg-white p-6">
        <div className="mb-1 font-serif text-[20px] font-semibold text-ink">{v.shadows.title}</div>
        <div className="mb-2 max-w-3xl text-[13px] leading-[1.55] text-stone">{v.shadows.intro}</div>
        <div className="mb-4 rounded-lg border border-sand bg-oat/30 px-3.5 py-2.5 text-[12px] leading-[1.5] text-mud">{v.shadows.distanceExplain}</div>
        <div className="grid gap-4 md:grid-cols-2">
          {shadows.success && <ShadowCard shadow={shadows.success} label={v.shadows.nearestSuccess} color="#00A86B" v={v} routeLabel={c.phrases.routeLabel[shadows.success.entry.route]} onOpen={setOpenStudy} />}
          {shadows.cautionary && <ShadowCard shadow={shadows.cautionary} label={v.shadows.nearestCaution} color="#E5484D" v={v} routeLabel={c.phrases.routeLabel[shadows.cautionary.entry.route]} onOpen={setOpenStudy} />}
        </div>
        <button onClick={() => navigate("/library")} className="mt-4 text-[13px] font-semibold text-rust hover:underline">{v.shadows.seeAll}</button>
      </div>

      {openStudy && (
        <CaseStudyModal
          entry={openStudy} userScores={d.scores} distance={shadowDistance(d.scores, openStudy.scores)}
          attrMeta={c.attrMeta} routeLabel={c.phrases.routeLabel[openStudy.route]} v={v} onClose={() => setOpenStudy(null)}
        />
      )}

      {/* ══ Matched case studies (curated) ══ */}
      <div className="mb-6">
        <div className="mb-4 font-serif text-[18px] font-semibold text-ink">{r.matchedCases}</div>
        <div className="grid gap-4 md:grid-cols-3">
          {matched.map((cs) => (
            <button key={cs.id} onClick={() => navigate("/library")} className="rounded-[14px] border border-sand bg-white p-5 text-left">
              <div className="mb-1.5 font-serif text-[17px] font-bold text-ink">{cs.name}</div>
              <div className="mb-2.5 text-[11px] font-bold" style={{ color: cs.color }}>{cs.routeLabel}</div>
              <div className="text-[13px] leading-[1.5] text-mud">{cs.blurb}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="mb-6 rounded-2xl border border-sand bg-white p-6">
        <div className="mb-3.5 font-serif text-[18px] font-semibold text-ink">{r.priorities}</div>
        {prio.map((p) => (
          <div key={p} className="mb-2.5 text-sm leading-[1.6] text-ink">{p}</div>
        ))}
      </div>

      <div className="mb-6 rounded-2xl bg-ink px-7 py-6">
        <div className="mb-2 text-xs font-bold uppercase tracking-[0.06em] text-gold">{r.nextMove}</div>
        <div className="text-[15px] leading-[1.6] text-paper">{nextMove(diagnosis, c)}</div>
      </div>

      {/* Bottom CTA */}
      <div className="rounded-2xl border border-rust/20 bg-gradient-to-br from-oat to-paper px-7 py-9 text-center">
        <div className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-rust">{r.ctaBottomEyebrow}</div>
        <div className="mx-auto mb-3 max-w-2xl font-serif text-[24px] font-semibold leading-tight text-ink">{r.ctaBottomTitle}</div>
        <div className="mx-auto mb-6 max-w-2xl text-[15px] leading-relaxed text-mud">{r.ctaBottomBody}</div>
        <button onClick={goConsult} className="rounded-lg bg-rust px-7 py-3 text-sm font-semibold text-cream transition hover:bg-rust/90">
          {r.ctaBottomButton}
        </button>
        <div className="mt-3 text-xs text-stone">{r.ctaBottomNote}</div>
      </div>
    </div>
  );
}

function BpCell({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-gradient-to-br from-ink to-[#12123a] p-5">
      <div className="mb-2 text-[11px] font-bold uppercase tracking-[0.12em] text-gold/80">{title}</div>
      <div className="text-[13px] leading-[1.6] text-paper/80">{children}</div>
    </div>
  );
}

function AtlasRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-3">
      <span className="flex-none text-stone">{label}</span>
      <span className="text-right font-medium text-ink">{value}</span>
    </div>
  );
}

function WaterRow({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <div className="border-t border-oat py-1.5 first:border-t-0">
      <div className="flex items-center justify-between gap-3">
        <span className="text-[12px] text-mud">{label}</span>
        <span className="font-mono text-[13px] font-bold text-ink">{value}</span>
      </div>
      {hint && <div className="mt-0.5 text-[10.5px] leading-[1.4] text-stone/70">{hint}</div>}
    </div>
  );
}

type V2Strings = import("@/lib/i18n/strings").Strings["ui"]["results"]["v2"];

type ShadowCardProps = {
  shadow: ReturnType<typeof shadowPair>["success"];
  label: string; color: string; routeLabel: string;
  v: V2Strings; onOpen: (e: CasebankEntry) => void;
};
function ShadowCard({ shadow, label, color, routeLabel, v, onOpen }: ShadowCardProps) {
  if (!shadow) return null;
  const e = shadow.entry;
  const hasStudy = !!CASEBANK_STUDIES[e.id];
  return (
    <button
      type="button"
      disabled={!hasStudy}
      onClick={() => hasStudy && onOpen(e)}
      className="w-full rounded-xl border border-sand p-4 text-left transition enabled:hover:border-ink/30 enabled:hover:shadow-sm disabled:cursor-default"
      style={{ borderTop: `3px solid ${color}` }}
    >
      <div className="mb-2 text-[10.5px] font-bold uppercase tracking-[0.08em]" style={{ color }}>{label}</div>
      <div className="mb-1 flex items-baseline justify-between gap-2">
        <span className="font-serif text-[18px] font-bold text-ink">{e.name}</span>
        <span className="font-mono text-[11px] text-stone">{v.shadows.distance} {shadow.distance} <span className="text-stone/60">{v.shadows.distanceMax}</span></span>
      </div>
      <div className="mb-2.5 text-[13px] leading-[1.5] text-mud">{e.thesis}</div>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-oat pt-2 font-mono text-[11px] text-stone">
        <span>{v.shadows.alt} L{e.altitude}</span>
        <span>{v.shadows.abi} {e.abi}</span>
        <span>{v.shadows.route} {routeLabel}</span>
        {hasStudy && <span className="ml-auto font-sans font-semibold text-rust">{v.shadows.clickHint} →</span>}
      </div>
    </button>
  );
}

function CaseStudyModal({
  entry, userScores, distance, attrMeta, routeLabel, v, onClose,
}: {
  entry: CasebankEntry; userScores: Scores; distance: number;
  attrMeta: AttrMeta[]; routeLabel: string; v: V2Strings; onClose: () => void;
}) {
  const study = CASEBANK_STUDIES[entry.id];
  const outcomeColor = entry.outcome === "success" ? "#00A86B" : "#E5484D";

  // Close on Escape.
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
            <span className="rounded-full px-2.5 py-1 font-sans font-semibold text-white" style={{ background: outcomeColor }}>{v.shadows.distance} {distance} {v.shadows.distanceMax}</span>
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

          {/* Scorecard vs you */}
          <div className="mb-1 text-[11px] font-bold uppercase tracking-[0.08em] text-stone">{v.shadows.studyScorecard}</div>
          <div className="mb-2 flex gap-4 text-[11px]">
            <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm" style={{ background: outcomeColor }} />{v.shadows.studyThisCompany}</span>
            <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-ink" />{v.shadows.studyYou}</span>
          </div>
          <div className="space-y-1.5">
            {attrMeta.map((a) => (
              <div key={a.code} className="flex items-center gap-2 text-[11px]">
                <span className="w-8 flex-none font-mono font-bold text-stone">{a.code}</span>
                <span className="hidden w-40 flex-none truncate text-mud sm:block">{a.name}</span>
                <div className="flex flex-1 flex-col gap-1">
                  <Bar value={entry.scores[a.code]} color={outcomeColor} />
                  <Bar value={userScores[a.code]} color="#010126" />
                </div>
                <span className="w-14 flex-none text-right font-mono text-stone">{entry.scores[a.code]} · {userScores[a.code]}</span>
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

type HubState = "pass" | "fail" | "ahead";

function HubVerdict({
  state,
  copy,
}: {
  state: HubState;
  copy: {
    eyebrowPass: string; eyebrowFail: string; eyebrowAhead: string;
    passTitle: string; passBody: string;
    failTitle: string; failBody: string;
    aheadTitle: string; aheadBody: string;
  };
}) {
  const variants = {
    pass: { eyebrow: copy.eyebrowPass, title: copy.passTitle, body: copy.passBody, color: "#00A86B" },
    fail: { eyebrow: copy.eyebrowFail, title: copy.failTitle, body: copy.failBody, color: "#E5484D" },
    ahead: { eyebrow: copy.eyebrowAhead, title: copy.aheadTitle, body: copy.aheadBody, color: "#4A33EE" },
  } as const;
  const vr = variants[state];
  return (
    <div className="mb-6 rounded-2xl border p-6" style={{ borderColor: `${vr.color}44`, background: `${vr.color}0d` }}>
      <div className="mb-2 text-xs font-bold uppercase tracking-[0.14em]" style={{ color: vr.color }}>{vr.eyebrow}</div>
      <div className="mb-2 max-w-3xl font-serif text-[20px] font-semibold leading-snug text-ink">{vr.title}</div>
      <div className="max-w-3xl text-[14px] leading-relaxed text-mud">{vr.body}</div>
    </div>
  );
}
