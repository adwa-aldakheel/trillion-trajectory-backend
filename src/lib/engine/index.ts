// ─────────────────────────────────────────────────────────────
// The scoring engine — pure functions, no UI. Given a company's
// locator answers and 0-5 attribute scores, it computes the altitude,
// the Altitude Index, the route, gates, flags, and the radar
// geometry. Kept framework-free so it is trivial to test (see engine.test.ts).
// ─────────────────────────────────────────────────────────────

import {
  ATTR_META, LEVELS, FAMILY_COLORS, FAMILY_LABEL, FIX_ADVICE, RETAIN_ADVICE,
  type AttrCode, type AttrMeta, type Level, type Family, type LocatorCode,
} from "@/lib/data/framework";
import type { Scores } from "@/lib/data/cases";
import { getPhrases, type Phrases } from "@/lib/i18n/phrases";

// Route Studio, Shadow Match and Ceiling v2 live in a sibling module.
export * from "./studio";

// Everything the engine needs to emit LOCALIZED output. A component passes
// its current-language content here (see useContent); tests use the default.
export interface EngineCtx {
  levels: Level[];
  attrMeta: AttrMeta[];
  familyLabel: Record<Family, string>;
  fixAdvice: Record<AttrCode, string>;
  retainAdvice: Record<AttrCode, string>;
  phrases: Phrases;
}

const DEFAULT_CTX: EngineCtx = {
  levels: LEVELS,
  attrMeta: ATTR_META,
  familyLabel: FAMILY_LABEL,
  fixAdvice: FIX_ADVICE,
  retainAdvice: RETAIN_ADVICE,
  phrases: getPhrases("en"),
};

export type LocatorAnswer = "yes" | "no" | null;
export type LocatorState = Record<LocatorCode, LocatorAnswer>;

export const POSITION_CODES: AttrCode[] = ["A1", "A2", "A3", "A4"];
export const ARCHITECTURE_CODES: AttrCode[] = ["A5", "A6", "A7", "A8"];
export const COMPOUNDING_CODES: AttrCode[] = ["A9", "A10", "A11", "A12"];
export const CONTROL_CODES: AttrCode[] = ["A1", "A4", "A8", "A10"];

export type RouteKey = "A" | "B" | "C" | "bubble" | "none";

export interface RouteMeta {
  key: RouteKey;
  label: string;
  color: string;
  multiple: number;
}

const ROUTE_MAP: Record<RouteKey, Omit<RouteMeta, "key">> = {
  A: { label: "A · Orchestration", color: "#4A33EE", multiple: 30 },
  B: { label: "B · Constraint", color: "#002AAD", multiple: 15 },
  C: { label: "C · Aggregation", color: "#7A5AF8", multiple: 12 },
  bubble: { label: "Bubble flag", color: "#E5484D", multiple: 0 },
  none: { label: "None yet", color: "#6E7191", multiple: 20 },
};

export const DEFAULT_SCORES: Scores = {
  A1: 2, A2: 4, A3: 3, A4: 2, A5: 3, A6: 2, A7: 2, A8: 4, A9: 4, A10: 3, A11: 2, A12: 3,
};

export const DEFAULT_LOCATOR: LocatorState = {
  L2: null, L3: null, L4: null, L4c: null, L5: null, L6: null,
};

export const average = (scores: Scores, codes: AttrCode[]): number =>
  codes.reduce((sum, c) => sum + (scores[c] || 0), 0) / codes.length;

export interface Altitude {
  level: number;
  name: string;
}

/** Altitude is the HIGHEST level whose cumulative evidence tests all pass. */
export function computeAltitude(locator: LocatorState, levels: Level[] = LEVELS): Altitude {
  let level = 1;
  if (locator.L2 === "yes") {
    level = 2;
    if (locator.L3 === "yes") {
      level = 3;
      if (locator.L4 === "yes" && locator.L4c === "yes") {
        level = 4;
        if (locator.L5 === "yes") {
          level = 5;
          if (locator.L6 === "yes") level = 6;
        }
      }
    }
  }
  return { level, name: levels[level - 1].name };
}

export type Tier = "Base Camp" | "The Climb" | "Contender" | "Ascendant" | "Summit";

export function ttiTier(score: number): Tier {
  if (score >= 85) return "Summit";
  if (score >= 70) return "Ascendant";
  if (score >= 50) return "Contender";
  if (score >= 30) return "The Climb";
  return "Base Camp";
}

export interface AttrRow {
  code: AttrCode;
  name: string;
  score: number;
  a0: string;
  a3: string;
  a5: string;
  fixAdvice?: string;
  retainAdvice?: string;
  note?: string;
}

export interface RadarLabel { code: AttrCode; x: string; y: string }
export interface RadarLegendItem { code: AttrCode; name: string; score: number; familyColor: string }
/** One plotted point of the score polygon — enough to draw a hoverable dot
 *  and a tooltip (code, localized name, score, family colour, x/y). */
export interface RadarVertex { code: AttrCode; name: string; score: number; color: string; x: number; y: number }

export interface Diagnosis {
  posAvg: number;
  archAvg: number;
  compAvg: number;
  /** `tier` is the localized display label; `tierKey` is the stable enum. */
  tti: { score: number; tier: string; tierKey: Tier };
  control: number;
  route: RouteMeta;
  bubbleFlag: boolean;
  decayWatch: boolean;
  hubGate: boolean;
  hubRealityFail: boolean;
  weakest: AttrRow[];
  strongest: AttrRow[];
  radarPoints: string;
  radarLabels: RadarLabel[];
  radarLegend: RadarLegendItem[];
  radarVertices: RadarVertex[];
}

/**
 * The core diagnosis. `altitudeLevel` comes from computeAltitude() — it feeds
 * the route classification (a real hub needs Level 4+ AND the hub gate).
 */
export function computeDiagnosis(scores: Scores, altitudeLevel: number, ctx: EngineCtx = DEFAULT_CTX): Diagnosis {
  const posAvg = average(scores, POSITION_CODES);
  const archAvg = average(scores, ARCHITECTURE_CODES);
  const compAvg = average(scores, COMPOUNDING_CODES);

  const ttiScore = Math.round(
    0.4 * (posAvg / 5) * 100 + 0.33 * (archAvg / 5) * 100 + 0.27 * (compAvg / 5) * 100,
  );

  const control = average(scores, CONTROL_CODES);
  const bubbleFlag = scores.A12 >= 4.5 && (scores.A1 + scores.A4) / 2 < 3;
  const decayWatch = compAvg < posAvg - 1;
  const hubGate = scores.A5 >= 3 && scores.A7 >= 3;
  const hubRealityFail = altitudeLevel >= 4 && !hubGate;

  let routeKey: RouteKey = "none";
  if (bubbleFlag) routeKey = "bubble";
  else if (altitudeLevel >= 4 && scores.A7 >= 3) routeKey = "A";
  else if (scores.A1 >= 4 && scores.A4 >= 4 && scores.A7 < 4) routeKey = "B";
  else if (scores.A1 <= 1 && archAvg < 1.5 && scores.A11 >= 3) routeKey = "C";

  const route: RouteMeta = {
    key: routeKey,
    label: ctx.phrases.routeLabel[routeKey],
    color: ROUTE_MAP[routeKey].color,
    multiple: ROUTE_MAP[routeKey].multiple,
  };

  const attrRows: AttrRow[] = ctx.attrMeta.map((a) => ({
    code: a.code, name: a.name, score: scores[a.code], a0: a.a0, a3: a.a3, a5: a.a5,
  }));
  const weakest: AttrRow[] = [...attrRows]
    .sort((x, y) => x.score - y.score)
    .slice(0, 3)
    .map((a) => ({ ...a, fixAdvice: ctx.fixAdvice[a.code] }));
  const strongest: AttrRow[] = [...attrRows]
    .sort((x, y) => y.score - x.score)
    .slice(0, 3)
    .map((a) => ({ ...a, note: a.score >= 4 ? a.a5 : a.a3, retainAdvice: ctx.retainAdvice[a.code] }));

  // Radar geometry (12 spokes around a 300×300 box). Uses canonical ATTR_META
  // for stable code order + family colours (localized names live in legend).
  const cx = 150, cy = 150, maxR = 120;
  const radarPoints = ATTR_META.map((a, idx) => {
    const angle = ((-90 + idx * 30) * Math.PI) / 180;
    const r = (scores[a.code] / 5) * maxR;
    return `${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`;
  }).join(" ");
  const radarLabels: RadarLabel[] = ATTR_META.map((a, idx) => {
    const angle = ((-90 + idx * 30) * Math.PI) / 180;
    const r = maxR + 18;
    return { code: a.code, x: (cx + r * Math.cos(angle)).toFixed(1), y: (cy + r * Math.sin(angle)).toFixed(1) };
  });
  const radarLegend: RadarLegendItem[] = ATTR_META.map((a, idx) => ({
    code: a.code, name: ctx.attrMeta[idx].name, score: scores[a.code], familyColor: FAMILY_COLORS[a.family],
  }));
  const radarVertices: RadarVertex[] = ATTR_META.map((a, idx) => {
    const angle = ((-90 + idx * 30) * Math.PI) / 180;
    const r = (scores[a.code] / 5) * maxR;
    return {
      code: a.code,
      name: ctx.attrMeta[idx].name,
      score: scores[a.code],
      color: FAMILY_COLORS[a.family],
      x: +(cx + r * Math.cos(angle)).toFixed(1),
      y: +(cy + r * Math.sin(angle)).toFixed(1),
    };
  });

  const tierKey = ttiTier(ttiScore);
  return {
    posAvg, archAvg, compAvg,
    tti: { score: ttiScore, tier: ctx.phrases.tier[tierKey], tierKey },
    control, route, bubbleFlag, decayWatch, hubGate, hubRealityFail,
    weakest, strongest, radarPoints, radarLabels, radarLegend, radarVertices,
  };
}

export interface Ceiling {
  pool: number;
  share: number;
  multiple: number;
  value: number;
  display: string;
  constraint: string; // localized ("POOL-limited" / "EXECUTION-limited")
  constraintColor: string;
}

/** Implied ceiling = pool ($B economic profit) × share (%) × persistence multiple. */
export function computeCeiling(pool: number, sharePct: number, multiple: number, ctx: EngineCtx = DEFAULT_CTX): Ceiling {
  const value = pool * (sharePct / 100) * multiple;
  const limited = value < 1000;
  return {
    pool, share: sharePct, multiple, value,
    display: `$${Math.round(value)}B`,
    constraint: limited ? ctx.phrases.constraint.pool : ctx.phrases.constraint.execution,
    constraintColor: limited ? "#E5484D" : "#00A86B",
  };
}

// ── Extra outputs for the Results screen (all pure, localized) ────────

const weakestCode = (scores: Scores, codes: AttrCode[]): AttrCode =>
  codes.reduce((m, c) => (scores[c] < scores[m] ? c : m), codes[0]);

export interface FamilyNarratives {
  position: string;
  architecture: string;
  compounding: string;
}

function familyNarrative(label: string, avgVal: number, weakCode: AttrCode, ctx: EngineCtx): string {
  const w = ctx.attrMeta.find((a) => a.code === weakCode);
  const v = avgVal.toFixed(1);
  if (avgVal >= 4) return ctx.phrases.familyStrength(label, v);
  if (avgVal >= 2.5) return ctx.phrases.familyDeveloping(label, v, w ? `${w.code} (${w.name})` : "");
  return ctx.phrases.familyWeakest(label, v);
}

export function familyNarratives(scores: Scores, d: Diagnosis, ctx: EngineCtx = DEFAULT_CTX): FamilyNarratives {
  return {
    position: familyNarrative(ctx.familyLabel.position, d.posAvg, weakestCode(scores, POSITION_CODES), ctx),
    architecture: familyNarrative(ctx.familyLabel.architecture, d.archAvg, weakestCode(scores, ARCHITECTURE_CODES), ctx),
    compounding: familyNarrative(ctx.familyLabel.compounding, d.compAvg, weakestCode(scores, COMPOUNDING_CODES), ctx),
  };
}

/** Ordered 12-month priorities, derived from the three weakest attributes. */
export function priorities(d: Diagnosis, ctx: EngineCtx = DEFAULT_CTX): string[] {
  return d.weakest.map((w, i) => ctx.phrases.priority(i + 1, w.code, w.name, w.fixAdvice ?? ""));
}

/** The single most important next move. */
export function nextMove(d: Diagnosis, ctx: EngineCtx = DEFAULT_CTX): string {
  const w = d.weakest[0];
  if (!w) return "";
  return ctx.phrases.nextMove(w.code, w.name, w.score, w.a5);
}

export interface FlagChip {
  text: string;
  bg: string;
  color: string;
}

export function flagChips(d: Diagnosis, ctx: EngineCtx = DEFAULT_CTX): FlagChip[] {
  const f = ctx.phrases.flags;
  const bad = { bg: "#FDE8E8", color: "#E5484D" };
  const good = { bg: "#E6F7F0", color: "#00A86B" };
  return [
    { text: d.bubbleFlag ? f.bubbleOn : f.bubbleOff, ...(d.bubbleFlag ? bad : good) },
    { text: d.decayWatch ? f.decayOn : f.decayOff, ...(d.decayWatch ? bad : good) },
    { text: d.hubRealityFail ? f.hubOn : f.hubOff, ...(d.hubRealityFail ? bad : good) },
    d.route.key === "B"
      ? { text: f.routeBOn, bg: "#E8EEFF", color: "#002AAD" }
      : { text: f.routeBOff, bg: "#ECEBFB", color: "#6E7191" },
  ];
}

export interface LadderRow {
  num: number;
  name: string;
  width: string;
  bg: string;
  color: string;
  border: string;
}

/** The big ladder shown on the Results "Ladder" visualization. */
export function resultsLadder(level: number, levels: Level[] = LEVELS): LadderRow[] {
  return levels.slice().reverse().map((lv) => ({
    num: lv.num,
    name: lv.name,
    width: `${30 + lv.num * 11}%`,
    bg: lv.num === level ? "#4A33EE" : "#FFFFFF",
    color: lv.num === level ? "#F4F5FA" : "#010126",
    border: lv.num === level ? "none" : "1.5px solid #E2E4F2",
  }));
}

export interface SidebarLevel {
  num: number;
  name: string;
  bg: string;
  color: string;
  weight: number;
  textColor: string;
}

/** The compact level list in the Diagnostic "Live read" sidebar. */
export function sidebarLevels(level: number, levels: Level[] = LEVELS): SidebarLevel[] {
  return levels.map((lv) => ({
    num: lv.num,
    name: lv.name,
    bg: lv.num === level ? "#010126" : "#F4F5FA",
    color: lv.num === level ? "#5FE3B8" : "#6E7191",
    weight: lv.num === level ? 700 : 400,
    textColor: lv.num === level ? "#010126" : "#6E7191",
  }));
}

export interface MatrixPosition {
  left: string;
  top: string;
  labelTop: string;
}

/** "You are here" dot on the Altitude × Control matrix. */
export function matrixPosition(level: number, control: number): MatrixPosition {
  const left = Math.min(100, (control / 5) * 100);
  const top = 100 - Math.min(100, (level / 6) * 100);
  return {
    left: `${left.toFixed(1)}%`,
    top: `${top.toFixed(1)}%`,
    labelTop: `${Math.min(100, 100 - (level / 6) * 100) + 6}%`,
  };
}

/** The one-sentence plain-language verdict shown on the results screen. */
export function diagnosisSentence(alt: Altitude, d: Diagnosis, ctx: EngineCtx = DEFAULT_CTX): string {
  const p = ctx.phrases;
  const tail =
    d.route.key === "none"
      ? p.diagnosisTailNone
      : d.route.key === "bubble"
        ? p.diagnosisTailBubble
        : p.diagnosisTailRoute(d.route.label);
  const hub = d.hubRealityFail ? p.diagnosisHubFail : "";
  return `${p.diagnosis(alt.level, alt.name, d.tti.score, d.tti.tier)}${tail}${hub}`;
}
