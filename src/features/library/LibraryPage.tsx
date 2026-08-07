import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Radar } from "@/components/Radar";
import { ConsultCta } from "@/components/ConsultCta";
import { useLang } from "@/context/LangContext";
import { useContent } from "@/lib/i18n/useContent";
import { computeDiagnosis } from "@/lib/engine";

export function LibraryPage() {
  const navigate = useNavigate();
  const { t, lang } = useLang();
  const l = t.ui.lib;
  const c = useContent();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const analyzed = useMemo(
    () => c.caseLibrary.map((entry) => ({ ...entry, analysis: computeDiagnosis(entry.scores, entry.altitude, c) })),
    [c],
  );
  const trillion = analyzed.filter((x) => x.scale === "trillion");
  const watchlist = analyzed.filter((x) => x.scale === "watchlist");
  const active = analyzed.find((x) => x.id === selectedId) ?? null;

  // ── Case-study detail view ─────────────────────────────
  if (active) {
    const a = active.analysis;
    const sentence =
      lang === "ar"
        ? `تعمل ${active.name} في المستوى ${active.altitude} بمؤشّر ABtaker يبلغ ${a.tti.score}/100 (فئة ${a.tti.tier}) على المسار ${a.route.label}.`
        : `${active.name} operates at Level ${active.altitude} with an ABtaker Index of ${a.tti.score}/100 (${a.tti.tier} tier) on Route ${a.route.label}.`;
    return (
      <div className="mx-auto w-full max-w-[1000px] px-5 py-10 sm:px-10">
        <button onClick={() => setSelectedId(null)} className="mb-5 text-[13px] font-semibold text-stone hover:text-ink">
          {l.back}
        </button>

        <div className="mb-6 rounded-[18px] bg-ink px-9 py-8">
          <span className="mb-4 inline-block rounded-full bg-gold px-3.5 py-[5px] text-xs font-bold text-ink">
            {a.tti.tier} · ABI {a.tti.score}/100
          </span>
          <div className="mb-2 font-serif text-[30px] font-semibold text-paper">{active.name}</div>
          <div className="mb-4 text-sm text-wheat">{active.sector} · {active.founded}</div>
          <div className="max-w-[760px] font-serif text-[17px] leading-[1.5] text-paper">{sentence}</div>
        </div>

        <div className="mb-6 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: l.altitudeStat, value: `L${active.altitude}`, color: "#010126" },
            { label: l.routeStat, value: a.route.label, color: a.route.color },
            { label: l.marketCapStat, value: active.marketCap, color: "#010126" },
            { label: l.revenueStat, value: active.revenue, color: "#010126" },
          ].map((s) => (
            <div key={s.label} className="rounded-[14px] border border-sand bg-white p-[18px]">
              <div className="mb-1.5 text-xs text-stone">{s.label}</div>
              <div className="text-[18px] font-bold" style={{ color: s.color }}>{s.value}</div>
            </div>
          ))}
        </div>

        <div className="mb-6 rounded-2xl border border-sand bg-white p-[26px]">
          <div className="mb-5 font-serif text-[20px] font-semibold text-ink">{l.positioning12}</div>
          <div className="flex justify-center"><Radar diagnosis={a} size={360} fill="rgba(74,51,238,0.22)" /></div>
          <div className="mt-5 grid gap-x-5 gap-y-2 border-t border-sand pt-4 sm:grid-cols-2 lg:grid-cols-3">
            {a.radarLegend.map((rl) => (
              <div key={rl.code} className="flex items-center justify-between text-xs">
                <span className="mr-1.5 font-bold" style={{ color: rl.familyColor }}>{rl.code}</span>
                <span className="flex-1 text-mud">{rl.name}</span>
                <span className="ml-2 font-bold text-ink">{rl.score}/5</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-6 rounded-2xl border border-sand bg-white p-[26px]">
          <div className="mb-4 font-serif text-[20px] font-semibold text-ink">{l.analysis}</div>
          {active.narrative.map((p, i) => (
            <p key={i} className="mb-4 text-[15px] leading-[1.75] text-ink">{p}</p>
          ))}
          <div className="mt-2 text-[11px] text-stone">{l.disclaimer}</div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-sand bg-white p-6">
            <div className="mb-1.5 font-serif text-[18px] font-semibold text-clay">{l.bindingConstraints}</div>
            {a.weakest.map((g) => (
              <div key={g.code} className="border-t border-oat py-3.5">
                <div className="mb-1 text-sm font-bold text-ink">{g.code} · {g.name} — {g.score}/5</div>
                <div className="text-[13px] leading-[1.5] text-clay">{g.fixAdvice}</div>
              </div>
            ))}
          </div>
          <div className="rounded-2xl border border-sand bg-white p-6">
            <div className="mb-1.5 font-serif text-[18px] font-semibold text-teal">{l.theEngine}</div>
            {a.strongest.map((g) => (
              <div key={g.code} className="border-t border-oat py-3.5">
                <div className="mb-1 text-sm font-bold text-ink">{g.code} · {g.name} — {g.score}/5</div>
                <div className="text-[13px] leading-[1.5] text-teal">{g.retainAdvice}</div>
              </div>
            ))}
          </div>
        </div>

        <ConsultCta className="mt-6" />
      </div>
    );
  }

  // ── Library list view ──────────────────────────────────
  const caseCard = (x: (typeof analyzed)[number]) => (
    <button key={x.id} onClick={() => setSelectedId(x.id)} className="rounded-[14px] border border-sand bg-white p-[22px] text-left"
      style={{ borderTop: `4px solid ${x.analysis.route.color}` }}>
      <div className="mb-1 font-serif text-[18px] font-bold text-ink">{x.name}</div>
      <div className="mb-3 text-xs text-stone">{x.sector} · {x.marketCap}</div>
      <div className="mb-3 flex flex-wrap gap-2">
        <span className="rounded-full bg-paper px-2.5 py-1 text-[11px] font-bold">L{x.altitude}</span>
        <span className="rounded-full bg-paper px-2.5 py-1 text-[11px] font-bold">ABI {x.analysis.tti.score}</span>
        <span className="rounded-full bg-paper px-2.5 py-1 text-[11px] font-bold" style={{ color: x.analysis.route.color }}>{x.analysis.route.label}</span>
      </div>
      <div className="text-[13px] font-bold text-rust">{l.readFull}</div>
    </button>
  );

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

      <h2 className="mb-2 font-serif text-[26px] font-semibold text-ink">{l.caseLibrary}</h2>
      <p className="mb-7 max-w-[720px] text-[15px] text-mud">{l.caseLibrarySub}</p>

      <div className="mb-4 text-[13px] font-bold uppercase tracking-[0.06em] text-stone">{l.trillionClub}</div>
      <div className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{trillion.map(caseCard)}</div>

      <div className="mb-4 text-[13px] font-bold uppercase tracking-[0.06em] text-stone">{l.watchlist}</div>
      <div className="mb-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{watchlist.map(caseCard)}</div>

      <ConsultCta />
    </div>
  );
}
