import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useUI } from "@/context/UIContext";
import { useLang } from "@/context/LangContext";
import { useContent } from "@/lib/i18n/useContent";
import { ConsultCta } from "@/components/ConsultCta";
import type { Chapter } from "@/lib/data/ebook";

const FAMILY_COLOR: Record<string, string> = { position: "#4A33EE", architecture: "#00A86B", compounding: "#7A5AF8" };

export function EbookPage() {
  const { user } = useAuth();
  const { openAuth } = useUI();
  const { t } = useLang();
  const e = t.ui.ebook;
  const c = useContent();
  const navigate = useNavigate();
  const [selectedId, setSelectedId] = useState(c.chapters[0].id);
  const [expanded, setExpanded] = useState<Set<string>>(new Set());

  const toggle = (k: string) =>
    setExpanded((s) => {
      const n = new Set(s);
      n.has(k) ? n.delete(k) : n.add(k);
      return n;
    });

  const hasAccess = !!user?.hasEbookAccess;
  const active = useMemo(() => c.chapters.find((ch) => ch.id === selectedId) ?? c.chapters[0], [selectedId, c.chapters]);
  const index = c.chapters.findIndex((ch) => ch.id === active.id);
  const locked = active.locked && !hasAccess;
  const progressPct = `${Math.round(((index + 1) / c.chapters.length) * 100)}%`;
  const readingMinutes = Math.max(1, Math.round(active.paragraphs.join(" ").split(/\s+/).length / 200));

  return (
    <>
    <div className="mx-auto grid w-full max-w-content gap-8 px-5 py-10 sm:px-10 lg:grid-cols-[280px_1fr]">
      {/* Sidebar */}
      <aside className="lg:sticky lg:top-[90px] lg:self-start">
        <div className="font-serif text-[20px] font-semibold text-ink">{e.title}</div>
        <div className="mb-3.5 text-xs text-stone">{e.subtitle}</div>
        <div className="mb-[18px] h-1 overflow-hidden rounded-full bg-sand">
          <div className="h-full bg-rust" style={{ width: progressPct }} />
        </div>
        {c.chapters.map((ch) => {
          const chLocked = ch.locked && !hasAccess;
          return (
            <button key={ch.id} onClick={() => setSelectedId(ch.id)} className="mb-0.5 block w-full rounded-[10px] px-3.5 py-2.5 text-start"
              style={{ background: ch.id === active.id ? "#F4F5FA" : "transparent" }}>
              <div className="text-[13px]" style={{ fontWeight: ch.id === active.id ? 700 : 500, color: chLocked ? "#A9A9C4" : "#010126" }}>
                {ch.num} · {ch.title}
              </div>
              {chLocked && <div className="mt-0.5 text-[10px] text-stone">{e.locked}</div>}
            </button>
          );
        })}
      </aside>

      {/* Reader */}
      <article className="rounded-2xl border border-sand bg-white p-8 sm:p-12">
        {locked ? (
          <div className="px-5 py-16 text-center">
            <div className="mb-5 text-[15px] text-mud">{e.unlockMsg}</div>
            <button onClick={() => openAuth("signup")} className="rounded-[10px] bg-rust px-[26px] py-3.5 text-[15px] font-bold text-cream">
              {e.unlockButton}
            </button>
          </div>
        ) : (
          <>
            <div className="mb-2 flex items-center justify-between">
              <div className="text-xs font-bold uppercase tracking-[0.06em] text-stone">
                {active.num} · {e.chapterOf} {index + 1} / {c.chapters.length}
              </div>
              <div className="text-xs text-stone">~{readingMinutes} {e.minRead}</div>
            </div>
            <h1 className="mb-7 font-serif text-[30px] font-semibold leading-tight text-ink">{active.title}</h1>

            {active.paragraphs.map((p, i) => (
              <p key={i} className="mb-5 font-serif text-[17px] leading-[1.85] text-ink">{p}</p>
            ))}

            {active.calloutLabel && (
              <div className="mb-7 rounded-lg border-s-4 border-rust bg-[#EEF0FF] px-6 py-5">
                <div className="mb-2.5 text-xs font-bold uppercase tracking-[0.05em] text-rust">{active.calloutLabel}</div>
                <div className="whitespace-pre-wrap text-sm leading-[1.65] text-ink">{active.calloutText}</div>
              </div>
            )}

            <ChapterVisual chapter={active} expanded={expanded} toggle={toggle} onOpenTool={(id) => navigate(id === "locator" || id === "scorecard" ? "/diagnostic" : "/results")} />

            <div className="mt-10 flex items-center justify-between border-t border-sand pt-5 text-[13px] font-semibold">
              <button disabled={index === 0} onClick={() => setSelectedId(c.chapters[index - 1].id)} className="text-ink disabled:text-sand">
                {index > 0 ? `← ${c.chapters[index - 1].title}` : ""}
              </button>
              <button disabled={index === c.chapters.length - 1} onClick={() => setSelectedId(c.chapters[index + 1].id)} className="text-ink disabled:text-sand">
                {index < c.chapters.length - 1 ? `${c.chapters[index + 1].title} →` : ""}
              </button>
            </div>
          </>
        )}
      </article>
    </div>
    <div className="mx-auto w-full max-w-content px-5 pb-14 sm:px-10">
      <ConsultCta />
    </div>
    </>
  );
}

function ChapterVisual({
  chapter, expanded, toggle, onOpenTool,
}: {
  chapter: Chapter;
  expanded: Set<string>;
  toggle: (k: string) => void;
  onOpenTool: (toolId: string) => void;
}) {
  const { lang } = useLang();
  const c = useContent();
  const ar = lang === "ar";

  switch (chapter.visual) {
    case "stat":
      return (
        <div className="my-7 grid gap-3.5 sm:grid-cols-3">
          {[
            { v: "1 → 16", col: "#010126", l: ar ? "شركات بقيمة تريليون، 2018 ← 2026" : "Trillion-dollar companies, 2018 → 2026" },
            { v: "8", col: "#4A33EE", l: ar ? "صعدت بالتنسيق (المسار أ)" : "Climbed by orchestration (Route A)" },
            { v: "7 + 1", col: "#002AAD", l: ar ? "التحكّم (المسار ب) + التجميع (المسار ج)" : "Constraint (Route B) + Aggregation (Route C)" },
          ].map((s) => (
            <div key={s.l} className="rounded-xl bg-paper p-5 text-center">
              <div className="font-serif text-[30px] font-bold" style={{ color: s.col }}>{s.v}</div>
              <div className="mt-1.5 text-xs text-stone">{s.l}</div>
            </div>
          ))}
        </div>
      );

    case "pyramid":
      return (
        <div className="my-5">
          {c.levels.slice().reverse().map((lv) => {
            const key = `lvl:${lv.num}`;
            const open = expanded.has(key);
            return (
              <div key={lv.num} className="mb-2 cursor-pointer" onClick={() => toggle(key)}>
                <div className="flex justify-between rounded-lg border-[1.5px] border-ink px-4 py-3 text-sm font-bold" style={{ width: `${36 + lv.num * 10}%`, background: "#FFFFFF", color: "#010126" }}>
                  <span>{lv.num} · {lv.name}</span>
                  <span>{open ? "−" : "+"}</span>
                </div>
                {open && <div className="px-4 py-2.5 text-[13px] leading-[1.5] text-mud">{lv.def}</div>}
              </div>
            );
          })}
          <div className="mt-2 text-xs text-stone">{c.instruments && (ar ? "انقر على مستوى لقراءة تعريفه." : "Click a level to read its definition.")}</div>
        </div>
      );

    case "routes":
      return (
        <div className="my-6">
          <div className="mb-6 grid gap-3.5 sm:grid-cols-3">
            {[
              { bg: "#F4F5FA", col: "#4A33EE", tt: "A", d: c.routeStats[0].signature },
              { bg: "#EAEFFF", col: "#002AAD", tt: "B", d: c.routeStats[1].signature },
              { bg: "#F1EDFE", col: "#7A5AF8", tt: "C", d: c.routeStats[2].signature },
            ].map((rr) => (
              <div key={rr.tt} className="rounded-xl p-[18px]" style={{ background: rr.bg, borderTop: `4px solid ${rr.col}` }}>
                <div className="mb-2 text-xs font-bold" style={{ color: rr.col }}>{ar ? "المسار" : "ROUTE"} {rr.tt}</div>
                <div className="text-[13px] leading-[1.5] text-ink">{rr.d}</div>
              </div>
            ))}
          </div>
        </div>
      );

    case "timeline":
      return (
        <div className="my-6">
          {c.apertureTimeline.map((ap) => {
            const key = `ap:${ap.company}`;
            const open = expanded.has(key);
            return (
              <div key={ap.company} onClick={() => toggle(key)} className="mb-2 cursor-pointer rounded-[10px] border border-sand px-4 py-3.5">
                <div className="flex items-center justify-between gap-3">
                  <div className="text-sm font-bold text-ink">{ap.company} <span className="font-normal text-stone">· {ap.year}</span></div>
                  <div className="text-xs font-semibold text-rust">{ap.moment}</div>
                </div>
                {open && (
                  <div className="mt-2.5 text-[13px] leading-[1.5] text-mud">
                    {ar ? "التأسيس" : "Founded as"}: {ap.founded}<br />
                    {ar ? "تنازل عن" : "Gave up"}: {ap.gaveUp}<br />
                    {ar ? "اكتسب" : "Gained"}: {ap.gained}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      );

    case "cases":
      return (
        <div className="my-6">
          <div className="mb-6 grid gap-3.5 sm:grid-cols-2">
            {c.caseDeep.map((cs) => {
              const key = `case:${cs.id}`;
              const open = expanded.has(key);
              return (
                <div key={cs.id} onClick={() => toggle(key)} className="cursor-pointer rounded-xl border border-sand p-[18px]" style={{ borderTop: `4px solid ${cs.color}` }}>
                  <div className="mb-2 font-serif text-[16px] font-bold text-ink">{cs.name}</div>
                  <div className="mb-2 text-[13px] leading-[1.5] text-mud">{cs.summary}</div>
                  {open && <div className="border-t border-oat pt-2 text-[13px] font-semibold" style={{ color: cs.color }}>{ar ? "الدرس" : "Lesson"}: {cs.lesson}</div>}
                </div>
              );
            })}
          </div>
          <div className="mb-2.5 text-[13px] font-bold text-ink">{t_restRoster(ar)}</div>
          {c.caseBrief.map((cb) => (
            <div key={cb.company} className="flex gap-3 border-t border-oat py-2.5 text-[13px]">
              <div className="w-[130px] font-bold text-ink">{cb.company}</div>
              <div className="w-[90px] text-stone">{cb.route}</div>
              <div className="flex-1 text-mud">{cb.line}</div>
            </div>
          ))}
        </div>
      );

    case "fallen":
      return (
        <div className="my-6">
          {c.fallenGiants.map((f) => {
            const years = parseInt((f.warning.match(/\d+/) || ["4"])[0], 10);
            const color = FAMILY_COLOR[f.family] ?? "#4A33EE";
            return (
              <div key={f.company} className="mb-2.5 rounded-[10px] border border-sand p-4">
                <div className="mb-2 flex items-center justify-between">
                  <div className="text-[15px] font-bold text-ink">{f.company}</div>
                  <div className="rounded-full bg-paper px-2.5 py-1 text-[11px] font-bold" style={{ color }}>{f.brokeFirst} · {f.warning}</div>
                </div>
                <div className="mb-1.5 text-xs text-stone">{ar ? "أوج القوة" : "Peak strength"}: {f.peak}</div>
                <div className="mb-2.5 text-[13px] leading-[1.5] text-mud">{f.note}</div>
                <div className="h-1.5 rounded-full" style={{ width: `${Math.min(160, years * 14)}px`, background: `linear-gradient(90deg, ${color}, #E2E4F2)` }} />
              </div>
            );
          })}
        </div>
      );

    case "ascendants":
      return (
        <div className="my-6">
          {c.ascendants.map((a) => (
            <div key={a.company} className="border-t border-oat py-3">
              <div className="mb-1 flex justify-between">
                <div className="text-sm font-bold text-ink">{a.company}</div>
                <div className="text-xs font-semibold text-rust">{a.route}</div>
              </div>
              <div className="text-[13px] text-mud">{a.strongest} — {a.constraint}</div>
            </div>
          ))}
        </div>
      );

    case "psych":
      return (
        <div className="my-6">
          {c.multiplesChart.map((m) => (
            <div key={m.label} className="mb-3">
              <div className="mb-1 flex justify-between text-xs"><span>{m.label}</span><span className="font-bold">{m.value}x</span></div>
              <div className="h-2.5 overflow-hidden rounded-full bg-oat"><div className="h-full" style={{ width: `${Math.round((m.value / 120) * 100)}%`, background: m.color }} /></div>
            </div>
          ))}
        </div>
      );

    case "data":
      return (
        <div className="my-6">
          {c.routeStats.map((rr) => (
            <div key={rr.route} className="mb-3">
              <div className="mb-1 flex justify-between text-xs"><span className="font-bold" style={{ color: rr.color }}>{rr.route}</span><span className="font-bold">{rr.cap}</span></div>
              <div className="h-3 overflow-hidden rounded-md bg-oat"><div className="h-full" style={{ width: rr.capBarPct, background: rr.color }} /></div>
            </div>
          ))}
          <div className="my-5 grid gap-3.5 sm:grid-cols-3">
            {c.routeStats.map((rr) => (
              <div key={rr.route} className="rounded-xl border border-sand bg-white p-[18px]" style={{ borderTop: `4px solid ${rr.color}` }}>
                <div className="mb-2.5 text-[13px] font-bold" style={{ color: rr.color }}>{rr.route}</div>
                <div className="mb-1 text-xs text-mud">{rr.members} · ABI {rr.tti}</div>
                <div className="mb-1 text-xs text-mud">{rr.cap} · {rr.multiple}</div>
                <div className="mt-2 text-xs text-stone">{rr.signature}</div>
              </div>
            ))}
          </div>
        </div>
      );

    case "workbooks":
      return (
        <div className="my-6">
          {c.workbooks.map((w) => (
            <div key={w.id} className="mb-2.5 flex items-center justify-between rounded-[10px] border border-sand px-[18px] py-3.5">
              <div>
                <div className="mb-0.5 text-sm font-bold text-ink">{w.id} · {w.name}</div>
                <div className="text-[13px] text-mud">{w.desc}</div>
              </div>
              <button onClick={() => onOpenTool(w.toolId)} className="whitespace-nowrap rounded-lg bg-ink px-4 py-2.5 text-xs font-bold text-gold">
                {ar ? "افتح مباشرة ←" : "Open live →"}
              </button>
            </div>
          ))}
        </div>
      );

    case "glossary":
      return (
        <div className="my-6">
          {c.glossary.map((g) => {
            const key = `term:${g.term}`;
            const open = expanded.has(key);
            return (
              <div key={g.term} onClick={() => toggle(key)} className="cursor-pointer border-t border-oat py-3">
                <div className="text-sm font-bold text-ink">{g.term}</div>
                {open && <div className="mt-1.5 text-[13px] leading-[1.5] text-mud">{g.def}</div>}
              </div>
            );
          })}
          <div className="mb-2.5 mt-5 text-xs font-bold text-stone">{ar ? "قائمة القراءة" : "READING LIST"}</div>
          {c.readingList.map((rd) => (
            <div key={rd.work} className="mb-1.5 text-[13px] leading-[1.6] text-mud">
              <b className="text-ink">{rd.author}</b>, {rd.work} — {rd.note}
            </div>
          ))}
        </div>
      );

    default:
      return null;
  }
}

function t_restRoster(ar: boolean): string {
  return ar ? "بقيّة القائمة، باختصار" : "The rest of the roster, briefly";
}
