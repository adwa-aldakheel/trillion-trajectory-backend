import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useLang } from "@/context/LangContext";
import { useDiagnostic } from "@/context/DiagnosticContext";
import { useUI } from "@/context/UIContext";
import { useContent } from "@/lib/i18n/useContent";
import { computeAltitude } from "@/lib/engine";
import { FAMILY_COLORS, type Family } from "@/lib/data/framework";
import { ConsultCta } from "@/components/ConsultCta";

// Home page for the ABtaker design — fully bilingual. Content comes from
// useContent() (framework/cases), chrome text from useLang().t.ui.home.
export function HomePage() {
  const { t } = useLang();
  const h = t.ui.home;
  const navigate = useNavigate();
  const { openAuth } = useUI();
  const { locator } = useDiagnostic();
  const c = useContent();
  const altitude = useMemo(() => computeAltitude(locator, c.levels), [locator, c.levels]);

  const ladder = c.levels.slice().reverse();

  return (
    <div className="mx-auto w-full max-w-content px-5 sm:px-10">
      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="grid items-center gap-14 py-16 md:grid-cols-[1.1fr_0.9fr] md:py-24">
        <div>
          <span className="mb-6 inline-block rounded-full bg-ink px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.08em] text-gold">
            {t.eyebrow}
          </span>
          <h1 className="mb-6 font-serif text-[40px] font-semibold leading-[1.08] tracking-tight text-ink sm:text-[52px]">
            {t.heroHeadline}
          </h1>
          <p className="mb-9 max-w-[520px] text-lg leading-relaxed text-mud">{t.heroSub}</p>
          <div className="flex flex-wrap gap-3.5">
            <button onClick={() => navigate("/diagnostic")} className="rounded-[10px] bg-rust px-6 py-3.5 text-[15px] font-semibold text-cream hover:bg-rust/90">
              {t.heroCta1}
            </button>
            <button onClick={() => navigate("/library")} className="rounded-[10px] border-[1.5px] border-ink bg-transparent px-6 py-3.5 text-[15px] font-semibold text-ink hover:bg-ink/5">
              {t.heroCta2}
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-sand bg-white p-7">
          <div className="mb-4 text-xs font-bold uppercase tracking-[0.06em] text-stone">{h.pyramidTitle}</div>
          <div className="space-y-2">
            {ladder.map((lv) => {
              const active = lv.num === altitude.level;
              return (
                <div
                  key={lv.num}
                  className="flex h-[34px] items-center justify-center rounded-md text-[13px] font-semibold"
                  style={{ width: `${40 + lv.num * 10}%`, backgroundColor: active ? "#010126" : "#F4F5FA", color: active ? "#5FE3B8" : "#3D3D54" }}
                >
                  {lv.num} · {lv.name}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── The $2.5T line ───────────────────────────────── */}
      <section className="pb-16">
        <div className="flex flex-wrap items-center gap-6 rounded-2xl bg-ink px-9 py-7 sm:gap-10">
          <div className="text-[13px] font-bold uppercase tracking-[0.06em] text-gold">{h.lineLabel}</div>
          <div className="min-w-[260px] flex-1 text-[15px] text-paper">{h.lineText}</div>
          <div className="flex gap-6">
            {[
              { v: "$3.09T", l: h.routeAvgA },
              { v: "$1.47T", l: h.routeAvgB },
              { v: "$1.06T", l: h.routeAvgC },
            ].map((s) => (
              <div key={s.l} className="text-cream">
                <div className="text-[22px] font-bold">{s.v}</div>
                <div className="text-xs text-wheat">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Three routes ─────────────────────────────────── */}
      <section className="pb-16">
        <h2 className="mb-1.5 font-serif text-[28px] font-semibold text-ink">{h.routesTitle}</h2>
        <p className="mb-7 text-[15px] text-mud">{h.routesSub}</p>
        <div className="grid gap-5 md:grid-cols-3">
          {[
            { label: h.routeAName, color: "#4A33EE", body: h.routeABody },
            { label: h.routeBName, color: "#002AAD", body: h.routeBBody },
            { label: h.routeCName, color: "#7A5AF8", body: h.routeCBody },
          ].map((r) => (
            <div key={r.label} className="rounded-[14px] border border-sand bg-white p-6" style={{ borderTop: `4px solid ${r.color}` }}>
              <div className="mb-2.5 text-[13px] font-bold" style={{ color: r.color }}>{r.label}</div>
              <div className="text-[15px] leading-[1.55] text-ink">{r.body}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Five instruments ─────────────────────────────── */}
      <section className="pb-16">
        <h2 className="mb-1.5 font-serif text-[28px] font-semibold text-ink">{h.instrumentsTitle}</h2>
        <p className="mb-7 text-[15px] text-mud">{h.instrumentsSub}</p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {c.instruments.map((tool) => (
            <button
              key={tool.id}
              onClick={() => navigate(tool.id === "locator" || tool.id === "scorecard" ? "/diagnostic" : "/results")}
              className="rounded-[14px] border border-sand bg-white p-5 text-left transition hover:border-rust/50"
            >
              <div className="mb-3.5 flex h-[30px] w-[30px] items-center justify-center rounded-lg bg-paper text-[13px] font-bold text-ink">{tool.num}</div>
              <div className="mb-1.5 text-[15px] font-semibold text-ink">{tool.name}</div>
              <div className="mb-2 text-xs font-bold text-rust">{tool.question}</div>
              <div className="text-[13px] leading-[1.5] text-mud">{tool.description}</div>
            </button>
          ))}
        </div>
      </section>

      {/* ── The 12 attributes ────────────────────────────── */}
      <section className="pb-16">
        <h2 className="mb-1.5 font-serif text-[28px] font-semibold text-ink">{h.attrsTitle}</h2>
        <p className="mb-3 text-[15px] text-mud">{h.attrsSub}</p>
        <p className="mb-7 text-[13px] text-stone">{h.attrsNote}</p>
        <div className="grid gap-8 md:grid-cols-3">
          {(["position", "architecture", "compounding"] as Family[]).map((fam) => {
            const color = FAMILY_COLORS[fam];
            const attrs = c.attrMeta.filter((a) => a.family === fam);
            return (
              <div key={fam}>
                <div className="mb-3 flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-sm" style={{ background: color }} />
                  <span className="text-[13px] font-bold uppercase tracking-[0.06em]" style={{ color }}>
                    {c.familyLabel[fam]}
                  </span>
                </div>
                <div className="space-y-2.5">
                  {attrs.map((a) => (
                    <div key={a.code} className="rounded-[12px] border border-sand bg-white p-3.5">
                      <div className="mb-1 flex items-baseline gap-2">
                        <span className="font-mono text-[12px] font-bold" style={{ color }}>{a.code}</span>
                        <span className="text-[14px] font-semibold text-ink">{a.name}</span>
                      </div>
                      <p className="text-[12.5px] leading-[1.5] text-mud">{a.def}</p>
                      {a.example && (
                        <p
                          className="mt-2 text-[11.5px] italic leading-[1.45] text-stone"
                          style={{ borderInlineStart: `2px solid ${color}`, paddingInlineStart: 8 }}
                        >
                          {a.example}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── Case studies ─────────────────────────────────── */}
      <section className="pb-16">
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="font-serif text-[28px] font-semibold text-ink">{h.companiesTitle}</h2>
          <button onClick={() => navigate("/library")} className="text-[14px] font-semibold text-rust hover:underline">{h.companiesLink}</button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {c.caseStudies.slice(0, 4).map((cs) => (
            <button key={cs.id} onClick={() => navigate("/library")} className="rounded-[14px] border border-sand bg-white p-5 text-left transition hover:border-ink/30">
              <div className="mb-1.5 font-serif text-[17px] font-bold text-ink">{cs.name}</div>
              <div className="mb-2.5 text-[11px] font-bold" style={{ color: cs.color }}>{cs.routeLabel}</div>
              <div className="text-[13px] leading-[1.5] text-mud">{cs.blurb}</div>
            </button>
          ))}
        </div>
      </section>

      {/* ── What is ABtaker ──────────────────────────────── */}
      <section className="pb-16">
        <div className="overflow-hidden rounded-[20px] bg-ink px-8 py-14 sm:px-14">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <span className="mb-5 inline-block rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.08em] text-gold">
                {h.aboutEyebrow}
              </span>
              <h2 className="mb-5 font-serif text-[32px] font-semibold leading-[1.12] text-paper sm:text-[40px]">{h.aboutHeadline}</h2>
              <p className="mb-4 text-[16px] leading-[1.7] text-wheat">{h.aboutP1}</p>
              <p className="text-[16px] leading-[1.7] text-wheat">{h.aboutP2}</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-7">
              <div className="mb-2 font-serif text-[22px] font-semibold text-paper">{h.academyTitle}</div>
              <p className="mb-5 text-[14px] leading-[1.6] text-wheat">{h.academyBody}</p>
              <button onClick={() => openAuth("signup")} className="w-full rounded-[10px] bg-gold px-6 py-3.5 text-[15px] font-bold text-ink hover:opacity-90">
                {h.academyCta}
              </button>
              <p className="mt-3 text-center text-[12px] text-wheat/70">{h.academyNote}</p>
            </div>
          </div>

          {/* The naming story — full-width band so it reads well and neither
              column is left with a tall navy void. */}
          <div className="mt-8 rounded-xl bg-white/[0.04] p-6" style={{ borderInlineStart: "3px solid #F2C94C" }}>
            <div className="mb-2 text-[13px] font-bold uppercase tracking-[0.08em] text-gold">{h.nameTitle}</div>
            <p className="max-w-[900px] text-[15px] leading-[1.7] text-wheat">{h.nameBody}</p>
          </div>

          {/* What ABtaker gives you */}
          <div className="mt-12 border-t border-white/10 pt-10">
            <div className="mb-6 font-serif text-[24px] font-semibold text-paper">{h.offersTitle}</div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { title: h.offer1Title, body: h.offer1Body, onClick: () => navigate("/library") },
                { title: h.offer2Title, body: h.offer2Body, onClick: () => navigate("/diagnostic") },
                { title: h.offer3Title, body: h.offer3Body, onClick: () => openAuth("signup") },
                { title: h.offer4Title, body: h.offer4Body, onClick: () => navigate("/consult") },
              ].map((o) => (
                <button key={o.title} onClick={o.onClick} className="rounded-xl border border-white/10 bg-white/[0.04] p-5 text-left transition hover:border-gold/40 hover:bg-white/[0.07]">
                  <div className="mb-2 font-serif text-[16px] font-semibold text-gold">{o.title}</div>
                  <div className="text-[13.5px] leading-[1.6] text-wheat">{o.body}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA band ─────────────────────────────────────── */}
      <section className="pb-16">
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-2xl bg-gold p-10">
          <div className="max-w-[560px] font-serif text-2xl font-semibold text-ink">{h.ctaText}</div>
          <button onClick={() => navigate("/diagnostic")} className="whitespace-nowrap rounded-[10px] bg-ink px-6 py-3.5 text-[15px] font-semibold text-gold">
            {h.ctaButton}
          </button>
        </div>
      </section>

      {/* ── Consulting CTA ───────────────────────────────── */}
      <section className="pb-16">
        <ConsultCta />
      </section>
    </div>
  );
}
