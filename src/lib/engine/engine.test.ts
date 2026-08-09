import { describe, it, expect } from "vitest";
import {
  computeAltitude, computeDiagnosis, computeCeiling, ttiTier, DEFAULT_SCORES,
  routeFit, bestFitRoute, computeRouteStudio, nearestShadows, shadowDistance,
  shadowPair, computeCeilingV2,
} from "./index";
import { CASE_LIBRARY } from "@/lib/data/cases";
import { CASEBANK } from "@/lib/data/casebank";
import { INDUSTRY_ATLAS } from "@/lib/data/atlas";

describe("computeAltitude", () => {
  it("is Level 1 with no evidence", () => {
    expect(computeAltitude({ L2: null, L3: null, L4: null, L4c: null, L5: null, L6: null }).level).toBe(1);
  });
  it("requires the L4 counter-test to reach Hub", () => {
    const base = { L2: "yes", L3: "yes", L4: "yes", L4c: "no", L5: "yes", L6: "yes" } as const;
    expect(computeAltitude(base).level).toBe(3); // L4 without L4c cannot pass
  });
  it("reaches Market only when every test passes", () => {
    expect(
      computeAltitude({ L2: "yes", L3: "yes", L4: "yes", L4c: "yes", L5: "yes", L6: "yes" }).level,
    ).toBe(6);
  });
});

describe("computeDiagnosis", () => {
  it("matches the reference ALI for the default scores", () => {
    // Weighted blend of the shipped default scorecard.
    expect(computeDiagnosis(DEFAULT_SCORES, 3).tti.score).toBe(56);
  });

  it("raises the bubble flag when narrative outruns position", () => {
    const scores = { ...DEFAULT_SCORES, A12: 5, A1: 2, A4: 2 };
    const d = computeDiagnosis(scores, 3);
    expect(d.bubbleFlag).toBe(true);
    expect(d.route.key).toBe("bubble");
  });

  it("classifies a genuine hub as Route A", () => {
    const scores = { ...DEFAULT_SCORES, A5: 5, A7: 5 };
    expect(computeDiagnosis(scores, 4).route.key).toBe("A");
  });

  it("flags a hub-reality failure below the gate at Level 4+", () => {
    const scores = { ...DEFAULT_SCORES, A5: 1, A7: 1 };
    expect(computeDiagnosis(scores, 4).hubRealityFail).toBe(true);
  });

  it("reproduces Apple's reference score", () => {
    // 0.40·80 + 0.33·95 + 0.27·70 = 82
    const apple = CASE_LIBRARY.find((c) => c.id === "apple")!;
    expect(computeDiagnosis(apple.scores, apple.altitude).tti.score).toBe(82);
  });
});

describe("computeCeiling", () => {
  it("is pool-limited below $1T of implied value", () => {
    expect(computeCeiling(50, 8, 15).constraint).toBe("POOL-limited");
  });
  it("is execution-limited above $1T", () => {
    expect(computeCeiling(200, 40, 30).constraint).toBe("EXECUTION-limited");
  });
});

describe("ttiTier", () => {
  it("names the tiers at the boundaries", () => {
    expect(ttiTier(85)).toBe("Summit");
    expect(ttiTier(70)).toBe("Ascendant");
    expect(ttiTier(50)).toBe("Contender");
    expect(ttiTier(30)).toBe("The Climb");
    expect(ttiTier(29)).toBe("Base Camp");
  });
});

describe("routeFit / bestFit", () => {
  it("reproduces the reference fit scores for the default scorecard", () => {
    // Route Studio worked example: A 2.8 · B 2.3 · C 2.7.
    const fit = routeFit(DEFAULT_SCORES);
    expect(fit.A).toBeCloseTo(2.75, 2); // mean(A5,A6,A7,A8) = (3+2+2+4)/4
    expect(fit.B).toBeCloseTo(2.333, 2); // mean(A1,A4,A10) = (2+2+3)/3
    expect(fit.C).toBeCloseTo(2.667, 2); // mean(A9,A11,A4) = (4+2+2)/3
    expect(bestFitRoute(fit)).toBe("A");
  });
});

describe("computeRouteStudio", () => {
  it("separates the diagnosed route from the best fit and defaults the choice to it", () => {
    const s = computeRouteStudio(DEFAULT_SCORES, 3, "none");
    expect(s.diagnosed.key).toBe("none");
    expect(s.bestFit).toBe("A");
    expect(s.chosen).toBe("A"); // defaults to best fit
    expect(s.chosenMatchesBestFit).toBe(true);
  });

  it("counts the three activation gates and reports BUILDING vs ACTIVATED", () => {
    // Pre-route product: no gate passes.
    const building = computeRouteStudio(DEFAULT_SCORES, 3, "none");
    expect(building.gatesPassed).toBe(0);
    expect(building.activated).toBe(false);

    // A genuine hub at Level 4+ with a named third party earning: all three pass.
    const hub = { ...DEFAULT_SCORES, A5: 4, A7: 4 };
    const activated = computeRouteStudio(hub, 4, "A", { chosen: "A", gate3: true });
    expect(activated.gates.map((g) => g.pass)).toEqual([true, true, true]);
    expect(activated.gatesPassed).toBe(3);
    expect(activated.activated).toBe(true);
  });
});

describe("nearestShadows", () => {
  it("returns a casebank company at distance 0 for its own vector", () => {
    const wework = CASEBANK.find((c) => c.id === "wework")!;
    const nearest = nearestShadows(wework.scores, 1)[0];
    expect(nearest.entry.id).toBe("wework");
    expect(nearest.distance).toBe(0);
  });

  it("ranks by ascending Manhattan distance", () => {
    const shadows = nearestShadows(DEFAULT_SCORES, 5);
    const dists = shadows.map((s) => s.distance);
    expect(dists).toEqual([...dists].sort((a, b) => a - b));
    // The reference nearest shape for the default scorecard is Figma (distance 9).
    expect(shadowDistance(DEFAULT_SCORES, CASEBANK.find((c) => c.id === "figma")!.scores)).toBe(9);
  });

  it("offers a nearest success and a nearest cautionary tale", () => {
    const pair = shadowPair(DEFAULT_SCORES);
    expect(pair.success?.entry.outcome).toBe("success");
    expect(pair.cautionary?.entry.outcome).toBe("cautionary");
  });
});

describe("computeCeilingV2", () => {
  it("owns less than it could unlock, and the verdict is BUILD against a mid ambition", () => {
    const industry = INDUSTRY_ATLAS.find((i) => i.name.startsWith("Professional services"))!;
    const c = computeCeilingV2(industry, DEFAULT_SCORES, 3, "none", "A", 50);
    expect(c.ownedMultiple).toBe(8); // pre-route product economics
    expect(c.conditionalMultiple).toBe(25); // Route A orchestration
    expect(c.conditionalCeilingB).toBeGreaterThan(c.ownedCeilingB);
    expect(c.routeGapB).toBeCloseTo(c.conditionalCeilingB - c.ownedCeilingB, 1);
    expect(c.verdict).toBe("BUILD"); // owned < ambition < conditional
  });

  it("says OWN when the current architecture already clears the ambition", () => {
    const industry = INDUSTRY_ATLAS.find((i) => i.name.startsWith("Professional services"))!;
    const c = computeCeilingV2(industry, DEFAULT_SCORES, 3, "none", "A", 0.5);
    expect(c.verdict).toBe("OWN");
  });
});
