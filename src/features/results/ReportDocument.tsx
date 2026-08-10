import { Radar } from "@/components/Radar";
import { AbtakerSeal } from "@/components/Logo";
import { ATTR_COLOR, FAMILY_COLORS, type AttrMeta, type Family } from "@/lib/data/framework";
import type { Scores } from "@/lib/data/cases";
import type { Diagnosis } from "@/lib/engine";
import type { Strings } from "@/lib/i18n/strings";

// ─────────────────────────────────────────────────────────────
// The exported PDF report. This is a CURATED, branded marketing document —
// not a dump of the interactive results page. It renders only in print
// (hidden on screen) and is the leave-behind that drives the reader back to
// abtaker.com to request a consultation. Everything it needs is pre-computed
// on the results page and passed in, so it never re-derives the diagnosis.
// ─────────────────────────────────────────────────────────────

export interface ReportData {
  brand: string;
  rp: Strings["ui"]["report"];
  r: Strings["ui"]["results"];
  familyLabel: Record<Family, string>;
  attrMeta: AttrMeta[];
  scores: Scores;
  userName: string | null;
  companyName: string;
  dateStr: string;
  diagSentence: string;
  altitudeLabel: string;
  routeLabel: string;
  routeColor: string;
  ceilingText: string;
  tier: string;
  ali: number;
  diagnosis: Diagnosis;
  narratives: { position: string; architecture: string; compounding: string };
  matched: { name: string; routeLabel: string; blurb: string; color: string }[];
  // Blueprint — the assembled board-ready read-out.
  blueprintTitle: string;
  blueprintIntro: string;
  blueprint: { title: string; body: string }[];
  movesTitle: string;
  moves: { code: string; name: string; move: string }[];
  prioritiesTitle: string;
  priorities: string[];
  nextMoveTitle: string;
  nextMoveText: string;
}

const FAMILY_ORDER: Family[] = ["position", "architecture", "compounding"];

export function ReportDocument({ data }: { data: ReportData }) {
  const {
    rp, r, familyLabel, attrMeta, scores, userName, companyName, dateStr,
    diagSentence, altitudeLabel, routeLabel, routeColor, ceilingText, tier, ali,
    diagnosis, narratives, matched,
    blueprintTitle, blueprintIntro, blueprint, movesTitle, moves,
    prioritiesTitle, priorities, nextMoveTitle, nextMoveText,
  } = data;

  const lovedLine = `${rp.lovePrefix} ${companyName} ${rp.on} ${dateStr}`;

  return (
    <article className="report hidden bg-white text-ink print:block">
      {/* ══ Masthead ══ */}
      <header className="report-masthead flex items-center justify-between border-b-2 border-ink pb-4">
        <div className="flex items-center gap-3">
          <AbtakerSeal size={40} />
          <div className="leading-tight">
            <div className="font-sans text-[18px] font-bold tracking-tight">
              <span className="text-rust">AB</span><span className="text-ink">taker</span>
            </div>
            <div className="text-[11px] font-medium text-stone">{rp.tagline}</div>
          </div>
        </div>
        <div className="text-right text-[11px] text-stone">{dateStr}</div>
      </header>

      {/* ══ Title band ══ */}
      <section
        className="report-hero mt-6 rounded-2xl px-8 py-7 text-paper"
        style={{ background: "linear-gradient(135deg,#010126 0%,#1a1a4e 100%)" }}
      >
        <div className="mb-3 inline-block rounded-full bg-gold px-3 py-1 text-[11px] font-bold text-ink">
          {tier} · ALI {ali}/100
        </div>
        <h1 className="font-serif text-[30px] font-bold leading-tight text-paper">{rp.title}</h1>
        <div className="mt-4 flex flex-wrap gap-x-10 gap-y-2 text-[13px]">
          {userName && (
            <div>
              <span className="text-wheat/70">{rp.preparedFor}: </span>
              <span className="font-semibold text-paper">{userName}</span>
            </div>
          )}
          <div>
            <span className="text-wheat/70">{rp.forCompany}: </span>
            <span className="font-semibold text-paper">{companyName}</span>
          </div>
        </div>
      </section>

      {/* ══ Opening CTA ══ */}
      <CtaBand rp={rp} />

      {/* ══ The diagnosis (executive summary) ══ */}
      <ReportSection title={rp.execSummary}>
        <p className="font-serif text-[16px] leading-[1.7] text-ink">{diagSentence}</p>
      </ReportSection>

      {/* ══ Snapshot metrics ══ */}
      <div className="report-block mt-5 grid grid-cols-4 gap-3">
        {[
          { label: r.altitude, value: altitudeLabel, color: "#010126" },
          { label: r.indexLabel, value: `${ali} · ${tier}`, color: "#010126" },
          { label: r.route, value: routeLabel, color: routeColor },
          { label: r.ceiling, value: ceilingText, color: "#010126" },
        ].map((s) => (
          <div key={s.label} className="break-avoid rounded-xl border border-sand bg-oat/30 p-3.5">
            <div className="mb-1 text-[10px] font-bold uppercase tracking-wide text-stone">{s.label}</div>
            <div className="text-[16px] font-bold leading-tight" style={{ color: s.color }}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* ══ Radar + scorecard ══ */}
      <ReportSection title={rp.scorecard} subtitle={rp.scorecardSub}>
        <div className="break-avoid grid grid-cols-[210px_1fr] items-center gap-6">
          <div className="flex justify-center"><Radar diagnosis={diagnosis} size={220} /></div>
          <div className="space-y-3">
            {FAMILY_ORDER.map((fam) => {
              const color = FAMILY_COLORS[fam];
              const rows = attrMeta.filter((a) => a.family === fam);
              return (
                <div key={fam}>
                  <div className="mb-1.5 flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-sm" style={{ background: color }} />
                    <span className="text-[10px] font-bold uppercase tracking-[0.06em]" style={{ color }}>{familyLabel[fam]}</span>
                  </div>
                  <div className="space-y-1">
                    {rows.map((a) => (
                      <div key={a.code} className="flex items-center gap-2 text-[11px]">
                        <span className="w-7 flex-none font-mono font-bold" style={{ color }}>{a.code}</span>
                        <span className="w-40 flex-none truncate text-mud">{a.name}</span>
                        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-paper">
                          <div className="h-full rounded-full" style={{ width: `${(scores[a.code] / 5) * 100}%`, background: color }} />
                        </div>
                        <span className="w-8 flex-none text-right font-mono font-semibold text-ink">{scores[a.code]}/5</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </ReportSection>

      {/* ══ Family diagnosis ══ */}
      <ReportSection title={r.familyDiagnosis}>
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: familyLabel.position, color: FAMILY_COLORS.position, text: narratives.position, avg: diagnosis.posAvg },
            { label: familyLabel.architecture, color: FAMILY_COLORS.architecture, text: narratives.architecture, avg: diagnosis.archAvg },
            { label: familyLabel.compounding, color: FAMILY_COLORS.compounding, text: narratives.compounding, avg: diagnosis.compAvg },
          ].map((f) => (
            <div key={f.label} className="break-avoid" style={{ borderTop: `3px solid ${f.color}`, paddingTop: 10 }}>
              <div className="mb-1 flex items-center justify-between">
                <span className="text-[11px] font-bold" style={{ color: f.color }}>{f.label}</span>
                <span className="font-mono text-[11px] font-semibold text-ink">{f.avg.toFixed(1)}/5</span>
              </div>
              <p className="text-[11.5px] leading-[1.5] text-mud">{f.text}</p>
            </div>
          ))}
        </div>
      </ReportSection>

      {/* ══ Binding constraints / your engine ══ */}
      <div className="report-block mt-5 grid grid-cols-2 gap-5">
        <div className="break-avoid rounded-2xl border border-sand p-5">
          <div className="mb-2 font-serif text-[15px] font-semibold text-clay">{r.bindingConstraints}</div>
          {diagnosis.weakest.map((g) => (
            <div key={g.code} className="border-t border-oat py-2.5">
              <div className="mb-0.5 text-[12px] font-bold text-ink">
                <span style={{ color: ATTR_COLOR[g.code] }}>{g.code}</span> · {g.name} — <span className="font-mono">{g.score}/5</span>
              </div>
              <div className="text-[11.5px] leading-[1.45] text-clay">{r.fix}: {g.fixAdvice}</div>
            </div>
          ))}
        </div>
        <div className="break-avoid rounded-2xl border border-sand p-5">
          <div className="mb-2 font-serif text-[15px] font-semibold text-teal">{r.yourEngine}</div>
          {diagnosis.strongest.map((g) => (
            <div key={g.code} className="border-t border-oat py-2.5">
              <div className="mb-0.5 text-[12px] font-bold text-ink">
                <span style={{ color: ATTR_COLOR[g.code] }}>{g.code}</span> · {g.name} — <span className="font-mono">{g.score}/5</span>
              </div>
              <div className="text-[11.5px] leading-[1.45] text-teal">{r.retain}: {g.retainAdvice}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ══ Nearest shapes — social proof ══ */}
      {matched.length > 0 && (
        <ReportSection title={rp.nearest} subtitle={rp.nearestSub}>
          <div className="grid grid-cols-3 gap-4">
            {matched.map((m) => (
              <div key={m.name} className="break-avoid rounded-xl border border-sand p-4" style={{ borderTop: `3px solid ${m.color}` }}>
                <div className="font-serif text-[15px] font-bold text-ink">{m.name}</div>
                <div className="mb-1.5 text-[10px] font-bold" style={{ color: m.color }}>{m.routeLabel}</div>
                <div className="text-[11px] leading-[1.45] text-mud">{m.blurb}</div>
              </div>
            ))}
          </div>
        </ReportSection>
      )}

      {/* ══ Your next three moves ══ */}
      {moves.length > 0 && (
        <ReportSection title={movesTitle}>
          <div className="grid grid-cols-3 gap-4">
            {moves.map((m) => (
              <div key={m.code} className="break-avoid rounded-xl border border-sand p-4">
                <div className="mb-1 text-[12px] font-bold text-ink">
                  <span style={{ color: ATTR_COLOR[m.code as keyof typeof ATTR_COLOR] }}>{m.code}</span> · {m.name}
                </div>
                <div className="text-[11.5px] leading-[1.5] text-mud">{m.move}</div>
              </div>
            ))}
          </div>
        </ReportSection>
      )}

      {/* ══ Priorities + next move ══ */}
      <div className="report-block mt-6 grid grid-cols-[1.4fr_1fr] gap-5">
        {priorities.length > 0 && (
          <div className="break-avoid rounded-2xl border border-sand p-5">
            <h2 className="mb-2 font-serif text-[15px] font-semibold text-ink">{prioritiesTitle}</h2>
            <ul className="space-y-1.5">
              {priorities.map((p, i) => (
                <li key={i} className="text-[12px] leading-[1.5] text-ink">{p}</li>
              ))}
            </ul>
          </div>
        )}
        <div className="break-avoid rounded-2xl p-5 text-paper" style={{ background: "#010126" }}>
          <div className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.1em] text-gold">{nextMoveTitle}</div>
          <div className="text-[13px] leading-[1.6] text-paper">{nextMoveText}</div>
        </div>
      </div>

      {/* ══ Blueprint — the assembled board-ready read-out (capstone) ══ */}
      <section className="report-block break-avoid mt-5">
        <div
          className="overflow-hidden rounded-2xl"
          style={{ background: "linear-gradient(135deg,#010126 0%,#1a1a4e 100%)" }}
        >
          <div className="border-b border-white/10 px-6 py-4">
            <h2 className="font-serif text-[17px] font-semibold text-gold">{blueprintTitle}</h2>
            <p className="mt-0.5 text-[11px] leading-[1.5] text-paper/70">{blueprintIntro}</p>
          </div>
          <div className="grid grid-cols-2 gap-px" style={{ background: "rgba(255,255,255,0.1)" }}>
            {blueprint.map((cell, i) => (
              <div
                key={cell.title}
                className={`p-3.5 ${i === blueprint.length - 1 && blueprint.length % 2 === 1 ? "col-span-2" : ""}`}
                style={{ background: "#0a0a2e" }}
              >
                <div className="mb-1 text-[10px] font-bold uppercase tracking-[0.1em] text-gold/80">{cell.title}</div>
                <div className="text-[11.5px] leading-[1.55] text-paper/85">{cell.body}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ Closing CTA ══ */}
      <CtaBand rp={rp} final />

      {/* Footer */}
      <footer className="break-avoid mt-6 flex items-center justify-between border-t-2 border-ink pt-3 text-[10px] text-stone">
        <span className="font-bold text-ink">{rp.site}</span>
        <span className="italic">{lovedLine}</span>
      </footer>
    </article>
  );
}

function ReportSection({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <section className="report-block mt-6">
      <h2 className="mb-1 font-serif text-[17px] font-semibold text-ink">{title}</h2>
      {subtitle && <p className="mb-3 text-[11.5px] text-stone">{subtitle}</p>}
      {!subtitle && <div className="mb-3" />}
      {children}
    </section>
  );
}

function CtaBand({ rp, final }: { rp: Strings["ui"]["report"]; final?: boolean }) {
  return (
    <div
      className={`report-block break-avoid ${final ? "mt-5" : "mt-5"} rounded-2xl border-2 border-gold bg-gold/15 px-6 py-4`}
    >
      <p className="font-serif text-[15px] font-semibold leading-[1.5] text-ink">{rp.cta}</p>
      <div className="mt-2 inline-block rounded-lg bg-ink px-4 py-2 text-[12px] font-bold text-gold">{rp.ctaAction}</div>
    </div>
  );
}
