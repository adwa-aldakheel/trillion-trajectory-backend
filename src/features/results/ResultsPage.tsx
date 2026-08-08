import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Radar } from "@/components/Radar";
import { useDiagnostic } from "@/context/DiagnosticContext";
import { useLang } from "@/context/LangContext";
import { useContent } from "@/lib/i18n/useContent";
import {
  computeAltitude, computeDiagnosis, computeCeiling, diagnosisSentence,
  familyNarratives, priorities, nextMove, flagChips, resultsLadder, matrixPosition,
} from "@/lib/engine";

const MATRIX_REFS = [
  { name: "NVIDIA", left: "100%", top: "0%", color: "#4A33EE", labelTop: "-6%" },
  { name: "Apple", left: "92%", top: "0%", color: "#4A33EE", labelTop: "-3%" },
  { name: "Amazon", left: "84%", top: "0%", color: "#4A33EE", labelTop: "4%" },
  { name: "TSMC", left: "100%", top: "50%", color: "#002AAD", labelTop: "54%" },
  { name: "Micron", left: "72%", top: "66.7%", color: "#002AAD", labelTop: "70%" },
  { name: "Berkshire", left: "24%", top: "50%", color: "#7A5AF8", labelTop: "54%" },
  { name: "Netflix", left: "60%", top: "50%", color: "#6E7191", labelTop: "54%" },
];

export function ResultsPage() {
  const d = useDiagnostic();
  const { t } = useLang();
  const r = t.ui.results;
  const c = useContent();
  const navigate = useNavigate();

  const altitude = useMemo(() => computeAltitude(d.locator, c.levels), [d.locator, c.levels]);
  const diagnosis = useMemo(() => computeDiagnosis(d.scores, altitude.level, c), [d.scores, altitude.level, c]);
  const ceiling = useMemo(
    () => computeCeiling(d.ceilingPool, d.ceilingShare, diagnosis.route.multiple, c),
    [d.ceilingPool, d.ceilingShare, diagnosis.route.multiple, c],
  );
  const narratives = useMemo(() => familyNarratives(d.scores, diagnosis, c), [d.scores, diagnosis, c]);
  const ladder = useMemo(() => resultsLadder(altitude.level, c.levels), [altitude.level, c.levels]);
  const you = useMemo(() => matrixPosition(altitude.level, diagnosis.control), [altitude.level, diagnosis.control]);
  const chips = flagChips(diagnosis, c);
  const prio = priorities(diagnosis, c);

  // A plain-text snapshot of this diagnosis, carried to the consulting page so
  // the request lands with the visitor's altitude / route already attached.
  const diagnosticContext =
    `L${altitude.level} · ${altitude.name} · ABI ${diagnosis.tti.score}/100 · ` +
    `${r.route}: ${diagnosis.route.label} · ${r.ceiling}: ${ceiling.display}`;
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
          { label: r.ceiling, value: ceiling.display, color: "#010126", hint: r.explain.ceilingHint },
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

      {/* Hub verdict — the aperture is the hinge of the framework; frame the
          stakes by state (crossed / not-yet-earned / still ahead). */}
      <HubVerdict
        state={altitude.level >= 4 ? (diagnosis.hubRealityFail ? "fail" : "pass") : "ahead"}
        copy={r.hub}
      />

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

      <div className="mb-6 rounded-2xl border border-sand bg-white p-6">
        <div className="mb-4 font-serif text-[18px] font-semibold text-ink">{r.ceilingTest}</div>
        <div className="mb-4 grid gap-4 md:grid-cols-3">
          <CeilingInput label={r.poolLabel} tip={c.ceilingTips.pool} value={d.ceilingPool} onChange={d.setCeilingPool} />
          <CeilingInput label={r.shareLabel} tip={c.ceilingTips.share} value={d.ceilingShare} onChange={d.setCeilingShare} />
          <div>
            <div className="mb-1.5 text-xs text-stone">{r.multipleLabel}</div>
            <div className="px-2.5 py-2.5 text-sm font-bold text-ink">{diagnosis.route.multiple}x</div>
          </div>
        </div>
        <div className="text-[15px] text-ink">
          {r.impliedCeiling}: <b>{ceiling.display}</b> —{" "}
          <span className="font-bold" style={{ color: ceiling.constraintColor }}>{ceiling.constraint}</span>
        </div>
      </div>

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

      {/* Bottom CTA — hire a consultant to act on the diagnosis */}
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

function CeilingInput({ label, tip, value, onChange }: { label: string; tip: string; value: number; onChange: (v: number) => void }) {
  return (
    <div>
      <div className="mb-1.5 flex items-center gap-1.5 text-xs text-stone" title={tip}>{label}</div>
      <input type="number" value={value} onChange={(e) => onChange(Number(e.target.value) || 0)}
        className="w-full rounded-lg border border-sand px-2.5 py-2.5 text-sm outline-none focus:border-rust" />
    </div>
  );
}

type HubState = "pass" | "fail" | "ahead";

// The aperture (product → hub) is the single highest-value move in the
// framework. This block states the STAKES of the hub verdict — coloured and
// worded by state — rather than leaving it as a terse pass/fail chip.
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
  const v = variants[state];
  return (
    <div className="mb-6 rounded-2xl border p-6" style={{ borderColor: `${v.color}44`, background: `${v.color}0d` }}>
      <div className="mb-2 text-xs font-bold uppercase tracking-[0.14em]" style={{ color: v.color }}>{v.eyebrow}</div>
      <div className="mb-2 max-w-3xl font-serif text-[20px] font-semibold leading-snug text-ink">{v.title}</div>
      <div className="max-w-3xl text-[14px] leading-relaxed text-mud">{v.body}</div>
    </div>
  );
}
