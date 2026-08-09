import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDiagnostic } from "@/context/DiagnosticContext";
import { useAuth } from "@/context/AuthContext";
import { useUI } from "@/context/UIContext";
import { useLang } from "@/context/LangContext";
import { useContent } from "@/lib/i18n/useContent";
import { trackDiagnosticCompleted } from "@/lib/track";
import type { AttrCode, Family } from "@/lib/data/framework";
import {
  computeAltitude, computeDiagnosis, sidebarLevels,
  POSITION_CODES, ARCHITECTURE_CODES, COMPOUNDING_CODES,
} from "@/lib/engine";

const FAMILIES: { key: Family; weight: number; color: string; codes: AttrCode[] }[] = [
  { key: "position", weight: 40, color: "#4A33EE", codes: POSITION_CODES },
  { key: "architecture", weight: 33, color: "#00A86B", codes: ARCHITECTURE_CODES },
  { key: "compounding", weight: 27, color: "#7A5AF8", codes: COMPOUNDING_CODES },
];

function InfoDot({ tip, label }: { tip: string; label: string }) {
  const [open, setOpen] = useState(false);
  return (
    <span
      className="relative inline-flex h-4 w-4 cursor-help items-center justify-center rounded-full bg-oat text-[11px] font-bold text-stone"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      aria-label={label}
    >
      i
      {open && (
        <span className="absolute top-6 z-20 w-[280px] rounded-lg bg-ink px-3.5 py-3 text-xs font-normal leading-relaxed text-paper ltr:left-0 rtl:right-0">
          {tip}
        </span>
      )}
    </span>
  );
}

export function DiagnosticPage() {
  const d = useDiagnostic();
  const { user } = useAuth();
  const { openAuth } = useUI();
  const { t, lang } = useLang();
  const dg = t.ui.diag;
  const c = useContent();
  const navigate = useNavigate();
  const [step, setStep] = useState<1 | 2>(1);
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState<string | null>(null);

  const altitude = useMemo(() => computeAltitude(d.locator, c.levels), [d.locator, c.levels]);
  const diagnosis = useMemo(() => computeDiagnosis(d.scores, altitude.level, c), [d.scores, altitude.level, c]);
  const levels = useMemo(() => sidebarLevels(altitude.level, c.levels), [altitude.level, c.levels]);
  const step1Complete = c.locatorQuestions.every((q) => d.locator[q.code] !== null);
  const ofIndex = lang === "ar" ? "من المؤشّر" : "of the index";

  const doSave = async () => {
    setSaving(true);
    setSaveMsg(null);
    const res = await d.save();
    setSaving(false);
    setSaveMsg(res.ok ? (lang === "ar" ? "حُفظ في حسابك." : "Saved to your account.") : res.error);
  };
  const handleSave = () => (user ? void doSave() : openAuth("signup", () => void doSave()));

  return (
    <div className="mx-auto grid w-full max-w-content items-start gap-8 px-5 py-10 sm:px-10 lg:grid-cols-[1fr_340px]">
      <div>
        <div className="mb-2 text-[13px] font-bold uppercase tracking-[0.06em] text-stone">
          {step === 1 ? dg.step1Label : dg.step2Label}
        </div>
        <h1 className="mb-7 font-serif text-[30px] font-semibold text-ink">
          {step === 1 ? dg.step1Title : dg.step2Title}
        </h1>

        {step === 1 && (
          <>
            {c.locatorQuestions.map((q) => {
              const ans = d.locator[q.code];
              return (
                <div key={q.code} className="mb-4 rounded-[14px] border border-sand bg-white p-[22px]">
                  <div className="mb-2 flex items-center gap-2">
                    <span className="text-[11px] font-bold text-rust">{q.code}</span>
                    <InfoDot tip={q.tip} label={dg.showGuidance} />
                  </div>
                  <div className="mb-4 text-[16px] font-medium leading-relaxed text-ink">{q.text}</div>
                  <div className="mb-3 flex gap-2.5">
                    <button
                      onClick={() => d.setLocator(q.code, "yes")}
                      className="rounded-lg border-[1.5px] px-5 py-2 text-sm font-semibold"
                      style={{ background: ans === "yes" ? "#00A86B" : "transparent", color: ans === "yes" ? "#F4F5FA" : "#00A86B", borderColor: "#00A86B" }}
                    >
                      {dg.yes}
                    </button>
                    <button
                      onClick={() => d.setLocator(q.code, "no")}
                      className="rounded-lg border-[1.5px] px-5 py-2 text-sm font-semibold"
                      style={{ background: ans === "no" ? "#E5484D" : "transparent", color: ans === "no" ? "#F4F5FA" : "#E5484D", borderColor: "#E5484D" }}
                    >
                      {dg.no}
                    </button>
                  </div>
                  <input
                    value={d.locatorEvidence[q.code]}
                    onChange={(e) => d.setLocatorEvidence(q.code, e.target.value)}
                    placeholder={dg.evidencePlaceholder}
                    className="w-full rounded-lg border border-sand bg-paper px-3 py-2.5 text-[13px] text-ink outline-none focus:border-rust"
                  />
                </div>
              );
            })}

            {step1Complete && (
              <div className="mt-2 flex flex-wrap items-center justify-between gap-5 rounded-[14px] bg-ink p-6">
                <div className="text-paper">
                  <div className="mb-1 text-[13px] text-wheat">{dg.yourAltitude}</div>
                  <div className="text-[20px] font-bold text-gold">L{altitude.level} — {altitude.name}</div>
                </div>
                <button onClick={() => setStep(2)} className="whitespace-nowrap rounded-[10px] bg-gold px-[22px] py-3 text-sm font-bold text-ink">
                  {dg.unlock}
                </button>
              </div>
            )}
          </>
        )}

        {step === 2 && (
          <>
            <button onClick={() => setStep(1)} className="mb-4 text-[13px] font-semibold text-stone hover:text-ink">
              {dg.backToLocator}
            </button>
            {FAMILIES.map((fam) => (
              <div key={fam.key}>
                <div className="mb-3 mt-5 text-[13px] font-bold" style={{ color: fam.color }}>
                  {c.familyLabel[fam.key]} · {fam.weight}% {ofIndex}
                </div>
                {fam.codes.map((code) => {
                  const meta = c.attrMeta.find((a) => a.code === code)!;
                  return (
                    <div key={code} className="mb-3.5 rounded-[14px] border border-sand bg-white p-5">
                      <div className="mb-1.5 flex items-center justify-between">
                        <div className="flex items-center gap-2 text-[15px] font-semibold text-ink">
                          <span className="font-bold" style={{ color: fam.color }}>{code}</span> · {meta.name}
                          <InfoDot tip={meta.tip} label={dg.showGuidance} />
                        </div>
                        <div className="text-[15px] font-bold" style={{ color: fam.color }}>{d.scores[code]}/5</div>
                      </div>
                      <input
                        type="range" min={0} max={5} step={0.5} value={d.scores[code]}
                        onChange={(e) => d.setScore(code, Number(e.target.value))}
                        className="mb-2 w-full"
                        style={{ accentColor: fam.color }}
                      />
                      <div className="text-xs leading-relaxed text-stone">
                        <b>0:</b> {meta.a0} · <b>3:</b> {meta.a3} · <b>5:</b> {meta.a5}
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
            <button
              onClick={() => {
                trackDiagnosticCompleted(lang, { altitude: altitude.level });
                navigate("/results");
              }}
              className="mt-2 w-full rounded-[10px] bg-rust px-[26px] py-4 text-center text-[15px] font-bold text-cream"
            >
              {dg.seeDiagnosis}
            </button>
          </>
        )}
      </div>

      <div className="sticky top-[90px] rounded-2xl border border-sand bg-white p-[22px]">
        <div className="mb-5 border-b border-sand pb-5">
          <div className="mb-3 text-xs font-bold uppercase tracking-[0.06em] text-stone">{dg.saveThis}</div>
          <input value={d.title} onChange={(e) => d.setTitle(e.target.value)} placeholder={dg.diagNamePlaceholder}
            className="mb-2 w-full rounded-lg border border-sand bg-paper px-3 py-2 text-[13px] outline-none focus:border-rust" />
          <input value={d.companyName} onChange={(e) => d.setCompanyName(e.target.value)} placeholder={dg.companyPlaceholder}
            className="mb-2.5 w-full rounded-lg border border-sand bg-paper px-3 py-2 text-[13px] outline-none focus:border-rust" />
          <button onClick={handleSave} disabled={saving} className="w-full rounded-lg bg-ink px-4 py-2 text-[13px] font-semibold text-cream disabled:opacity-50">
            {saving ? dg.saving : dg.save}
          </button>
          {saveMsg && <div className="mt-2 text-[12px] text-stone">{saveMsg}</div>}
        </div>

        <div className="mb-3.5 text-xs font-bold uppercase tracking-[0.06em] text-stone">{dg.liveRead}</div>
        <div className="mb-1 text-[13px] text-stone">{dg.altitude}</div>
        <div className="mb-4 font-serif text-[22px] font-bold text-ink">L{altitude.level} · {altitude.name}</div>
        {step === 2 && (
          <>
            <div className="mb-1 text-[13px] text-stone">{dg.index}</div>
            <div className="mb-4 text-[22px] font-bold text-rust">{diagnosis.tti.score} / 100 · {diagnosis.tti.tier}</div>
          </>
        )}
        {levels.map((lv) => (
          <div key={lv.num} className="mb-1.5 flex items-center gap-2.5">
            <span className="flex h-6 w-6 items-center justify-center rounded-md text-[11px] font-bold" style={{ background: lv.bg, color: lv.color }}>
              {lv.num}
            </span>
            <span className="text-[13px]" style={{ fontWeight: lv.weight, color: lv.textColor }}>{lv.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
