// ─────────────────────────────────────────────────────────────
// The Route Studio, Shadow Match and Ceiling (v2) engine — pure
// functions that turn a scorecard + altitude + a chosen industry/route
// into the three-state route model, the nearest casebank shapes, and
// the two-ceiling economic-profit read. Framework-free and localizable:
// the route content (plays) is injected so Arabic can pass its mirror.
// ─────────────────────────────────────────────────────────────

import type { AttrCode } from "@/lib/data/framework";
import type { Scores } from "@/lib/data/cases";
import {
  ROUTE_PLAYS, DIAGNOSED_NOTE, ROUTE_GATE_LABELS, PRE_ROUTE_MULTIPLE,
  type RoutePlay, type RoutePlayId, type GateLabel,
} from "@/lib/data/routes";
import { CASEBANK, type CasebankEntry } from "@/lib/data/casebank";
import { type AtlasIndustry } from "@/lib/data/atlas";
import type { RouteKey } from "./index";

const mean = (scores: Scores, codes: AttrCode[]): number =>
  codes.reduce((s, c) => s + (scores[c] || 0), 0) / codes.length;

// ── Route Studio ──────────────────────────────────────────────

/** How well the evidence fits each buildable route, 0–5. A recommendation,
 *  never a verdict — management may choose differently, with reasons. */
export interface RouteFit { A: number; B: number; C: number }

export function routeFit(scores: Scores): RouteFit {
  return {
    A: mean(scores, ["A5", "A6", "A7", "A8"]), // the operated layer
    B: mean(scores, ["A1", "A4", "A10"]), // a scarce node, held
    C: mean(scores, ["A9", "A11", "A4"]), // capital compounded across adjacencies
  };
}

export function bestFitRoute(fit: RouteFit): RoutePlayId {
  const order: RoutePlayId[] = ["A", "B", "C"];
  return order.reduce((best, r) => (fit[r] > fit[best] ? r : best), "A");
}

export interface Gate {
  n: number;
  short: string;
  full: string;
  pass: boolean;
}

export interface RouteStudio {
  /** The route the evidence proves today (strict) — usually "none". */
  diagnosed: { key: RouteKey; note: string };
  fit: RouteFit;
  bestFit: RoutePlayId;
  /** The route management commits to build (defaults to the best fit). */
  chosen: RoutePlayId;
  chosenMatchesBestFit: boolean;
  gates: [Gate, Gate, Gate];
  gatesPassed: number;
  activated: boolean;
  /** ROUTE_PLAYS[chosen] — the strategy card, questions and kill criterion. */
  play: RoutePlay;
}

export interface RouteStudioOpts {
  /** Management's chosen route. Defaults to the best-fit route. */
  chosen?: RoutePlayId;
  /** Evidence that a named third party earns real revenue through the layer (Gate 3). */
  gate3?: boolean;
  /** Localized route content (Arabic passes its mirror); defaults to English. */
  plays?: Record<RoutePlayId, RoutePlay>;
  diagnosedNote?: Record<"none" | "bubble", string>;
  /** Localized gate labels (short + full); defaults to English. */
  gateLabels?: readonly [GateLabel, GateLabel, GateLabel];
}

/**
 * The three-state route model: DIAGNOSED (computed), CHOSEN (management),
 * ACTIVATED (has the chosen route passed its three evidence gates). The chosen
 * route never changes the scores, the index, or the diagnosed route — it appears
 * with its gate status attached, so aspiration can never impersonate evidence.
 */
export function computeRouteStudio(
  scores: Scores,
  altitude: number,
  diagnosedKey: RouteKey,
  opts: RouteStudioOpts = {},
): RouteStudio {
  const plays = opts.plays ?? ROUTE_PLAYS;
  const note = opts.diagnosedNote ?? DIAGNOSED_NOTE;
  const fit = routeFit(scores);
  const bestFit = bestFitRoute(fit);
  const chosen = opts.chosen ?? bestFit;

  const diagnosedNote =
    diagnosedKey === "A" || diagnosedKey === "B" || diagnosedKey === "C"
      ? plays[diagnosedKey].evidenceVerdict
      : note[diagnosedKey];

  const gl = opts.gateLabels ?? ROUTE_GATE_LABELS;
  const g3 = opts.gate3 ?? false;
  const gates: [Gate, Gate, Gate] = [
    { n: 1, short: gl[0].short, full: gl[0].full, pass: altitude >= 4 },
    { n: 2, short: gl[1].short, full: gl[1].full, pass: scores.A5 >= 3 && scores.A7 >= 3 },
    { n: 3, short: gl[2].short, full: gl[2].full, pass: g3 },
  ];
  const gatesPassed = gates.filter((g) => g.pass).length;

  return {
    diagnosed: { key: diagnosedKey, note: diagnosedNote },
    fit,
    bestFit,
    chosen,
    chosenMatchesBestFit: chosen === bestFit,
    gates,
    gatesPassed,
    activated: gatesPassed === 3,
    play: plays[chosen],
  };
}

// ── Shadow Match ──────────────────────────────────────────────

const ATTR_ORDER: AttrCode[] = ["A1", "A2", "A3", "A4", "A5", "A6", "A7", "A8", "A9", "A10", "A11", "A12"];

/** Manhattan (L1) distance between two scorecards across the twelve attributes. */
export function shadowDistance(a: Scores, b: Scores): number {
  return ATTR_ORDER.reduce((sum, c) => sum + Math.abs((a[c] || 0) - (b[c] || 0)), 0);
}

export interface Shadow {
  entry: CasebankEntry;
  distance: number;
}

/**
 * The user's nearest shapes in the casebank — the outside view. Shape is not
 * destiny; a nearby success shows how the layer gets built, a nearby cautionary
 * tale shows the error the shape is prone to. Ties break toward the higher index.
 */
export function nearestShadows(scores: Scores, k = 3, pool: CasebankEntry[] = CASEBANK): Shadow[] {
  return pool
    .map((entry) => ({ entry, distance: shadowDistance(scores, entry.scores) }))
    .sort((x, y) => x.distance - y.distance || y.entry.abi - x.entry.abi)
    .slice(0, k);
}

/** The nearest success and the nearest cautionary tale — the two outside views. */
export function shadowPair(scores: Scores): { success?: Shadow; cautionary?: Shadow } {
  const ranked = nearestShadows(scores, CASEBANK.length);
  return {
    success: ranked.find((s) => s.entry.outcome === "success"),
    cautionary: ranked.find((s) => s.entry.outcome === "cautionary"),
  };
}

// ── Ceiling Test v2 ───────────────────────────────────────────
// Method: economic profit only (returns above the cost of capital), never
// revenue or TAM. Two ceilings — what you OWN today at your current altitude
// and position, and what your CHOSEN route would UNLOCK once its gates pass.
// Every number can answer the question: where did this come from?

/** Share of the industry pool addressable from each altitude — a product
 *  company cannot toll flows it never touches; access expands by climbing. */
const ACCESS_BY_ALTITUDE: Record<number, number> = { 1: 0.02, 2: 0.05, 3: 0.1, 4: 0.25, 5: 0.45, 6: 0.7 };
const access = (altitude: number): number => ACCESS_BY_ALTITUDE[Math.max(1, Math.min(6, Math.round(altitude)))] ?? 0.05;

/** The altitude a route tops out at, used for the conditional ceiling. */
const ROUTE_TARGET_ALTITUDE: Record<RoutePlayId, number> = { A: 5, B: 3, C: 4 };

/** Defensible slice of an addressable pool, derived from Bottleneck control (A1),
 *  Ecosystem compounding (A7) and Account depth (A8). Convex, capped at 0.5 —
 *  above ~50% invites a regulatory remedy. */
function defensibleSlice(base: number): number {
  const b = Math.max(0, Math.min(1, base / 5));
  return +(b * b * 0.5).toFixed(3);
}

/** Durability multiple: what the market pays per dollar of durable profit,
 *  by route. A company with no route yet earns the pre-route product multiple. */
function durability(routeKey: RouteKey): number {
  if (routeKey === "A" || routeKey === "B" || routeKey === "C") return ROUTE_PLAYS[routeKey].durabilityMultiple;
  return PRE_ROUTE_MULTIPLE;
}

export type CeilingVerdict = "OWN" | "BUILD" | "REPOSITION";

export interface CeilingV2 {
  industry: AtlasIndustry;
  poolB: number;
  ambitionB: number;
  // Ceiling you own today
  ownedAccess: number;
  ownedSlice: number;
  ownedMultiple: number;
  ownedCeilingB: number;
  // Conditional ceiling (chosen route activated)
  conditionalAccess: number;
  conditionalSlice: number;
  conditionalMultiple: number;
  conditionalCeilingB: number;
  routeGapB: number;
  // Verdict
  verdict: CeilingVerdict;
}

/**
 * The two-ceiling read. `diagnosedKey` is what you own today (usually pre-route);
 * `chosen` is the route whose activation would unlock the conditional ceiling.
 */
export function computeCeilingV2(
  industry: AtlasIndustry,
  scores: Scores,
  altitude: number,
  diagnosedKey: RouteKey,
  chosen: RoutePlayId,
  ambitionB: number,
): CeilingV2 {
  const poolB = industry.poolB;
  const positionBase = mean(scores, ["A1", "A7", "A8"]);

  // What you own today — current architecture, no change.
  const ownedAccess = access(altitude);
  const ownedSlice = defensibleSlice(positionBase);
  const ownedMultiple = durability(diagnosedKey);
  const ownedCeilingB = +(poolB * ownedAccess * ownedSlice * ownedMultiple).toFixed(1);

  // What the chosen route would unlock — conditional, not owned until the gates pass.
  // Activation implies climbing to the route's altitude and defending a strong slice.
  const conditionalAccess = access(Math.max(altitude, ROUTE_TARGET_ALTITUDE[chosen]));
  const conditionalSlice = defensibleSlice(Math.max(positionBase, 4));
  const conditionalMultiple = ROUTE_PLAYS[chosen].durabilityMultiple;
  const conditionalCeilingB = +(poolB * conditionalAccess * conditionalSlice * conditionalMultiple).toFixed(1);

  const routeGapB = +(conditionalCeilingB - ownedCeilingB).toFixed(1);

  const verdict: CeilingVerdict =
    ownedCeilingB >= ambitionB ? "OWN" : conditionalCeilingB >= ambitionB ? "BUILD" : "REPOSITION";

  return {
    industry, poolB, ambitionB,
    ownedAccess, ownedSlice, ownedMultiple, ownedCeilingB,
    conditionalAccess, conditionalSlice, conditionalMultiple, conditionalCeilingB,
    routeGapB, verdict,
  };
}
