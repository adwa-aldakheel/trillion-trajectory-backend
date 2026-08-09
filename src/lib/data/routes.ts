// ─────────────────────────────────────────────────────────────
// The Route Studio — the three-state route model (v2).
//   DIAGNOSED  the route the evidence supports today (computed)
//   CHOSEN     the route management deliberately commits to build
//   ACTIVATED  whether the chosen route has passed its evidence gates
// This module is the fixed reference content for that instrument:
// the per-route strategy card, build questions, durability multiple,
// kill criterion, and the route-aware "next move" templates.
// English is canonical for structure; routes.ar.ts mirrors the strings.
// ─────────────────────────────────────────────────────────────

import type { AttrCode } from "./framework";

/** The three buildable routes. "none" and "bubble" are diagnosed states, not plays. */
export type RoutePlayId = "A" | "B" | "C";

export interface RouteStrategyCard {
  objective: string;
  coreAsset: string;
  relationship: string;
  economicModel: string;
  mainProof: string;
  mainRisk: string;
  firstMilestone: string;
}

export interface RoutePlay {
  id: RoutePlayId;
  name: string; // "Orchestration"
  label: string; // "A · Orchestration"
  color: string;
  signature: string;
  /** The one-line verdict shown when the evidence supports this route. */
  evidenceVerdict: string;
  /** Years of durable profit the market pays for this route (ceiling test). */
  durabilityMultiple: number;
  /** The commitment's stop rule — a route is a bet with a kill criterion, not a label. */
  killCriterion: string;
  /** The seven build questions the Roadmap asks once this route is chosen. */
  questions: string[];
  /** Dated milestones — the preregistration made operational: [90-day, 180-day, 365-day activation]. */
  milestones: [string, string, string];
  card: RouteStrategyCard;
}

export const ROUTE_PLAYS: Record<RoutePlayId, RoutePlay> = {
  A: {
    id: "A",
    name: "Orchestration",
    label: "A · Orchestration",
    color: "#4A33EE",
    signature:
      "Climb the levels: product → hub → ecosystem → infrastructure. Persistent, high-multiple, but the hub must be real.",
    evidenceVerdict: "The evidence supports Orchestration: an operated layer with a compounding ecosystem.",
    durabilityMultiple: 25,
    killCriterion: "Eighteen months with no third party earning through the layer → the choice is wrong.",
    questions: [
      "What layer will you open?",
      "Who will build or earn through it?",
      "How will they monetise?",
      "What toll will you collect?",
      "What would make leaving costly for THEM?",
      "Who are the first three third parties — named?",
      "What evidence proves you have reached Level 4 (hub)?",
    ],
    milestones: [
      "Layer open in private beta; three named third parties building; the toll instrumented.",
      "First toll revenue booked; the switching-cost asset live — their data and history on your layer.",
      "All three activation gates pass on evidence. If not, the kill criterion applies.",
    ],
    card: {
      objective: "Become the hub",
      coreAsset: "Platform or operating layer",
      relationship: "Third parties build and earn through you",
      economicModel: "Toll, take rate, usage or access fee",
      mainProof: "Third-party revenue and dependency",
      mainRisk: "Fake platform with no ecosystem",
      firstMilestone: "One functioning hub",
    },
  },
  B: {
    id: "B",
    name: "Constraint",
    label: "B · Constraint",
    color: "#002AAD",
    signature:
      "Own a scarce node at maximum control. Magnificent margins, but cyclical — re-earn it every decade.",
    evidenceVerdict: "The evidence supports Constraint: a scarce node held at high control.",
    durabilityMultiple: 15,
    killCriterion: "A substitute ships and your pricing power does not flinch anywhere → the constraint is not real.",
    questions: [
      "What scarce node could you own?",
      "Which larger system depends on it?",
      "What alternatives exist today?",
      "Why would competitors struggle to reproduce it?",
      "How does scarcity translate into economic capture?",
      "What could remove the constraint — capacity, substitute, patent, cycle?",
      "What evidence proves genuine bottleneck control?",
    ],
    milestones: [
      "The scarce node secured; the substitution map — capacity, substitute, patent, cycle — documented.",
      "Pricing power demonstrated: a price move that holds, behind a replication barrier a funded rival cannot cross.",
      "The constraint is defensible on evidence — no substitute has dented pricing anywhere. If one has, the kill criterion applies.",
    ],
    card: {
      objective: "Own the scarce node",
      coreAsset: "Scarce resource or capability",
      relationship: "The system depends on you",
      economicModel: "Scarcity rent, premium pricing, capacity economics",
      mainProof: "No substitutes; high replication barriers",
      mainRisk: "Constraint substituted or commoditised",
      firstMilestone: "One defensible bottleneck",
    },
  },
  C: {
    id: "C",
    name: "Aggregation",
    label: "C · Aggregation",
    color: "#7A5AF8",
    signature:
      "Compound capital across businesses, own no layer. Durable, but the multiple is capped by design (~3x).",
    evidenceVerdict: "The evidence supports Aggregation: repeatable adjacency creation without a layer.",
    durabilityMultiple: 12,
    killCriterion: "Two consecutive adjacencies miss the preregistered hurdle → the engine is not repeatable.",
    questions: [
      "What repeatable advantage travels across adjacencies?",
      "Which adjacent market should be entered first?",
      "Build, acquire, or partner — and why?",
      "What capabilities will be shared across the portfolio?",
      "What investment hurdle must every adjacency pass?",
      "What are the stop rules?",
      "What evidence proves the adjacency engine is repeatable?",
    ],
    milestones: [
      "The repeatable advantage named; the first adjacency chosen and its preregistered investment hurdle set.",
      "The first adjacency clears its hurdle on evidence; capital-recycling discipline in place.",
      "A second adjacency clears the same hurdle — the engine is proven by repetition. If it misses, the kill criterion applies.",
    ],
    card: {
      objective: "Build the compounding portfolio",
      coreAsset: "Repeatable advantage",
      relationship: "Businesses benefit from shared ownership",
      economicModel: "Earnings growth and capital recycling",
      mainProof: "Repeatable successful adjacencies",
      mainRisk: "Unfocused diversification",
      firstMilestone: "One repeatable adjacency",
    },
  },
};

/** Multiple applied to a company with no route yet — pre-route product economics. */
export const PRE_ROUTE_MULTIPLE = 8;

/** The verdict text for diagnosed states that are not a buildable play. */
export const DIAGNOSED_NOTE: Record<"none" | "bubble", string> = {
  none: "No route is proven yet. That is normal — most companies live here, and it is precisely what the Chosen Route exists for.",
  bubble: "Bubble flag: the narrative is running ahead of position. Resolve the flag before committing to any route.",
};

/** The three activation gates a chosen route must pass to become real. */
export interface GateLabel {
  short: string;
  full: string;
}
export const ROUTE_GATE_LABELS: [GateLabel, GateLabel, GateLabel] = [
  { short: "Layer + counter-test", full: "The layer exists and survives the counter-test (from the Locator)." },
  { short: "Hub gate", full: "Platform migration ≥ 3 AND ecosystem compounding ≥ 3." },
  { short: "Named third party earns", full: "A named third party earns real revenue through the layer." },
];

/**
 * Route-aware "next move" templates, keyed by the weakest attribute.
 * These are the recommendations format the Blueprint assembles — sharper,
 * more operational versions of framework.ts FIX_ADVICE.
 */
export const ROUTE_MOVES: Record<AttrCode, string> = {
  A1: "Deepen the node: raise switching costs at the one point the system must traverse — qualification, data, or contract.",
  A2: "Reposition toward the faster pool: your market's growth is the ceiling on everything else.",
  A3: "Standardise the offer so it transfers across borders without local rebuild.",
  A4: "Compound a cost or knowledge advantage a funded rival cannot buy — usually via the learning loop.",
  A5: "Open one asset you fully monetise to one third party, with a real toll. Smallest possible aperture, dated.",
  A6: "Build an owned channel: embedded distribution that makes each launch cheaper than the last.",
  A7: "Give participants economics: their earnings through you are the only ecosystem that compounds.",
  A8: "Move from vendor to plan-dependency in your top ten accounts: be in the budget, not the basket.",
  A9: "Convert one-off revenue to recurring with retention economics — NRR is the score that matters.",
  A10: "Instrument the learning loop: measure the gap to your fastest competitor and make it widen with usage.",
  A11: "Run one adjacency through a preregistered hurdle — the engine is proven by repetition, not intention.",
  A12: "Collateralise the story: narrative only counts when bottleneck and capital advantage stand behind it.",
};
