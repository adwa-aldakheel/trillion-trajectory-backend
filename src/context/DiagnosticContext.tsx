import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { backend } from "@/lib/backend";
import type { DiagnosticInput, Result, SavedDiagnostic } from "@/lib/backend/contract";
import { DEFAULT_LOCATOR, DEFAULT_SCORES, type LocatorState } from "@/lib/engine";
import type { Scores } from "@/lib/data/cases";
import type { AttrCode, LocatorCode } from "@/lib/data/framework";
import type { RoutePlayId } from "@/lib/data/routes";
import { useLang } from "./LangContext";

export type VizMode = "radar" | "ladder" | "matrix";
type Evidence = Record<LocatorCode, string>;

const EMPTY_EVIDENCE: Evidence = { L2: "", L3: "", L4: "", L4c: "", L5: "", L6: "" };

// The "working diagnostic" — the in-progress assessment the user is editing.
// It lives in one place so the Diagnostic and Results screens stay in sync,
// and so a saved diagnostic can be loaded back into it.
interface DiagnosticContextValue {
  id: string | null; // set when editing a previously-saved diagnostic
  title: string;
  companyName: string;
  locator: LocatorState;
  locatorEvidence: Evidence;
  scores: Scores;
  ceilingPool: number;
  ceilingShare: number;
  // Route Studio + Ceiling v2 selections.
  industryId: string;
  ambitionB: number;
  chosenRoute: RoutePlayId;
  gate3Evidence: boolean;
  vizMode: VizMode;

  setTitle: (v: string) => void;
  setCompanyName: (v: string) => void;
  setLocator: (code: LocatorCode, value: "yes" | "no") => void;
  setLocatorEvidence: (code: LocatorCode, value: string) => void;
  setScore: (code: AttrCode, value: number) => void;
  setCeilingPool: (v: number) => void;
  setCeilingShare: (v: number) => void;
  setIndustryId: (v: string) => void;
  setAmbitionB: (v: number) => void;
  setChosenRoute: (v: RoutePlayId) => void;
  setGate3Evidence: (v: boolean) => void;
  setVizMode: (m: VizMode) => void;

  reset: () => void;
  loadSaved: (d: SavedDiagnostic) => void;
  save: () => Promise<Result<SavedDiagnostic>>;
}

const DiagnosticContext = createContext<DiagnosticContextValue | null>(null);

export function DiagnosticProvider({ children }: { children: ReactNode }) {
  const { lang } = useLang();
  const [id, setId] = useState<string | null>(null);
  const [title, setTitle] = useState("Untitled diagnostic");
  const [companyName, setCompanyName] = useState("");
  const [locator, setLocatorState] = useState<LocatorState>({ ...DEFAULT_LOCATOR });
  const [locatorEvidence, setEvidence] = useState<Evidence>({ ...EMPTY_EVIDENCE });
  const [scores, setScores] = useState<Scores>({ ...DEFAULT_SCORES });
  const [ceilingPool, setCeilingPool] = useState(50);
  const [ceilingShare, setCeilingShare] = useState(8);
  const [industryId, setIndustryId] = useState("");
  const [ambitionB, setAmbitionB] = useState(0); // $B; 0 = not yet entered (input is in $M)
  const [chosenRoute, setChosenRoute] = useState<RoutePlayId>("A");
  const [gate3Evidence, setGate3Evidence] = useState(false);
  const [vizMode, setVizMode] = useState<VizMode>("radar");

  const value = useMemo<DiagnosticContextValue>(() => {
    const currentInput = (): DiagnosticInput => ({
      title: title.trim() || "Untitled diagnostic",
      companyName,
      locator,
      locatorEvidence,
      scores,
      ceilingPool,
      ceilingShare,
      industryId,
      ambitionB,
      chosenRoute,
      gate3Evidence,
      language: lang,
    });

    return {
      id, title, companyName, locator, locatorEvidence, scores, ceilingPool, ceilingShare,
      industryId, ambitionB, chosenRoute, gate3Evidence, vizMode,
      setTitle, setCompanyName,
      setLocator: (code, val) => setLocatorState((s) => ({ ...s, [code]: val })),
      setLocatorEvidence: (code, val) => setEvidence((s) => ({ ...s, [code]: val })),
      setScore: (code, val) => setScores((s) => ({ ...s, [code]: val })),
      setCeilingPool, setCeilingShare, setIndustryId, setAmbitionB, setChosenRoute, setGate3Evidence, setVizMode,
      reset: () => {
        setId(null);
        setTitle("Untitled diagnostic");
        setCompanyName("");
        setLocatorState({ ...DEFAULT_LOCATOR });
        setEvidence({ ...EMPTY_EVIDENCE });
        setScores({ ...DEFAULT_SCORES });
        setCeilingPool(50);
        setCeilingShare(8);
        setIndustryId("");
        setAmbitionB(0);
        setChosenRoute("A");
        setGate3Evidence(false);
      },
      loadSaved: (d) => {
        setId(d.id);
        setTitle(d.title);
        setCompanyName(d.companyName);
        setLocatorState(d.locator);
        setEvidence({ ...EMPTY_EVIDENCE, ...d.locatorEvidence });
        setScores(d.scores);
        setCeilingPool(d.ceilingPool);
        setCeilingShare(d.ceilingShare);
        // Tolerate diagnostics saved before the v2 fields existed.
        setIndustryId(d.industryId ?? "");
        setAmbitionB(d.ambitionB ?? 50);
        setChosenRoute(d.chosenRoute ?? "A");
        setGate3Evidence(d.gate3Evidence ?? false);
      },
      save: async () => {
        const input = currentInput();
        const res = id
          ? await backend.diagnostics.update(id, input)
          : await backend.diagnostics.create(input);
        if (res.ok) setId(res.data.id);
        return res;
      },
    };
  }, [id, title, companyName, locator, locatorEvidence, scores, ceilingPool, ceilingShare,
      industryId, ambitionB, chosenRoute, gate3Evidence, vizMode, lang]);

  return <DiagnosticContext.Provider value={value}>{children}</DiagnosticContext.Provider>;
}

export function useDiagnostic(): DiagnosticContextValue {
  const ctx = useContext(DiagnosticContext);
  if (!ctx) throw new Error("useDiagnostic must be used within DiagnosticProvider");
  return ctx;
}
