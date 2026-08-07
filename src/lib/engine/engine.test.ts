import { describe, it, expect } from "vitest";
import {
  computeAltitude, computeDiagnosis, computeCeiling, ttiTier, DEFAULT_SCORES,
} from "./index";
import { CASE_LIBRARY } from "@/lib/data/cases";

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
  it("matches the reference ABI for the default scores", () => {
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
