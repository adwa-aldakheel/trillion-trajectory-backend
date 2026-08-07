// ─────────────────────────────────────────────────────────────
// Localized phrases for the engine's GENERATED text — the parts that
// aren't fixed content but are assembled from a user's scores (tiers,
// route names, the plain-language diagnosis sentence, advice lead-ins,
// gate/flag chips). English + Arabic, selected by language.
// ─────────────────────────────────────────────────────────────

import type { Lang } from "./strings";
import type { RouteKey, Tier } from "@/lib/engine";

export interface Phrases {
  tier: Record<Tier, string>;
  routeLabel: Record<RouteKey, string>;
  family: { position: string; architecture: string; compounding: string };
  constraint: { pool: string; execution: string };
  // Family narrative templates. `v` is the average (already formatted).
  familyStrength: (label: string, v: string) => string;
  familyDeveloping: (label: string, v: string, weak: string) => string;
  familyWeakest: (label: string, v: string) => string;
  // The one-line verdict, assembled in pieces so word order can differ.
  diagnosis: (level: number, levelName: string, score: number, tier: string) => string;
  diagnosisTailNone: string;
  diagnosisTailBubble: string;
  diagnosisTailRoute: (routeLabel: string) => string;
  diagnosisHubFail: string;
  priority: (i: number, code: string, name: string, advice: string) => string;
  nextMove: (code: string, name: string, score: number, anchor: string) => string;
  flags: {
    bubbleOn: string; bubbleOff: string;
    decayOn: string; decayOff: string;
    hubOn: string; hubOff: string;
    routeBOn: string; routeBOff: string;
  };
  aimFor: string; fix: string; operatingAt: string; retain: string;
}

const EN: Phrases = {
  tier: {
    "Base Camp": "Base Camp", "The Climb": "The Climb", Contender: "Contender",
    Ascendant: "Ascendant", Summit: "Summit",
  },
  routeLabel: {
    A: "A · Orchestration", B: "B · Constraint", C: "C · Aggregation",
    bubble: "Bubble flag", none: "None yet",
  },
  family: { position: "Position", architecture: "Architecture", compounding: "Compounding" },
  constraint: { pool: "POOL-limited", execution: "EXECUTION-limited" },
  familyStrength: (label, v) =>
    `${label} is a genuine strength (${v}/5) — this is the part of the business least at risk; keep reinforcing it rather than redirecting attention away from it.`,
  familyDeveloping: (label, v, weak) =>
    `${label} is developing (${v}/5) — real progress exists, but ${weak} is the drag holding the family average down.`,
  familyWeakest: (label, v) =>
    `${label} is the weakest of the three families (${v}/5) — this is where the next twelve months of effort should concentrate before anything else.`,
  diagnosis: (level, levelName, score, tier) =>
    `You are a Level ${level} ${levelName} scoring ${score}/100 (${tier} tier)`,
  diagnosisTailNone: ", with no route locked in yet — the aperture decision is still ahead of you.",
  diagnosisTailBubble:
    ", and your narrative is running ahead of your position — the suite is withholding a route score until that gap closes.",
  diagnosisTailRoute: (routeLabel) => ` on Route ${routeLabel}.`,
  diagnosisHubFail:
    " Your claimed hub does not pass the third-party test yet — check A5 and A7 before you call it a Level 4.",
  priority: (i, code, name, advice) => `${i}. ${code} · ${name}: ${advice}`,
  nextMove: (code, name, score, anchor) =>
    `Close ${code} (${name}) first — you scored ${score}/5 against an anchor of "${anchor}". That is the constraint the rest of the system is waiting on.`,
  flags: {
    bubbleOn: "Bubble flag: active", bubbleOff: "Bubble flag: clear",
    decayOn: "Decay watch: active", decayOff: "Decay watch: clear",
    hubOn: "Hub reality check: failed", hubOff: "Hub reality check: passed",
    routeBOn: "Route-B cyclicality: monitor", routeBOff: "Route-B cyclicality: n/a",
  },
  aimFor: "Aim for", fix: "Fix", operatingAt: "Operating at", retain: "Retain",
};

const AR: Phrases = {
  tier: {
    "Base Camp": "المُعسكر الأساسي", "The Climb": "الصعود", Contender: "مُنافِس",
    Ascendant: "صاعد", Summit: "القِمّة",
  },
  routeLabel: {
    A: "أ · التنسيق", B: "ب · التحكّم بالعُقدة", C: "ج · التجميع",
    bubble: "راية الفقاعة", none: "لا مسار بعد",
  },
  family: { position: "الموقع", architecture: "البنية", compounding: "المُراكمة" },
  constraint: { pool: "محدود بحجم السوق", execution: "محدود بالتنفيذ" },
  familyStrength: (label, v) =>
    `${label} نقطة قوة حقيقية (${v}/5) — هذا هو الجزء الأقل عُرضة للخطر في العمل؛ واصل تعزيزه بدل تحويل الانتباه عنه.`,
  familyDeveloping: (label, v, weak) =>
    `${label} في طور النمو (${v}/5) — هناك تقدّم حقيقي، لكن ${weak} هو العبء الذي يشدّ متوسط العائلة إلى الأسفل.`,
  familyWeakest: (label, v) =>
    `${label} هي الأضعف بين العائلات الثلاث (${v}/5) — وهنا يجب أن يتركّز جهد الاثني عشر شهرًا القادمة قبل أي شيء آخر.`,
  diagnosis: (level, levelName, score, tier) =>
    `أنت في المستوى ${level} (${levelName}) بنتيجة ${score}/100 (فئة ${tier})`,
  diagnosisTailNone: "، دون أن يترسّخ لك مسار بعد — فقرار «الفتحة» ما زال أمامك.",
  diagnosisTailBubble:
    "، وسرديّتك تسبق موقعك الفعلي — لذا تمتنع المجموعة عن منحك درجة مسار حتى تُغلق هذه الفجوة.",
  diagnosisTailRoute: (routeLabel) => ` على المسار ${routeLabel}.`,
  diagnosisHubFail:
    " مركزك المزعوم لا يجتاز اختبار الطرف الثالث بعد — راجِع A5 وA7 قبل أن تَعُدّه مستوى رابعًا.",
  priority: (i, code, name, advice) => `${i}. ${code} · ${name}: ${advice}`,
  nextMove: (code, name, score, anchor) =>
    `أغلِق ${code} (${name}) أولًا — سجّلت ${score}/5 مقابل مِعيار «${anchor}». هذا هو القيد الذي ينتظره بقيّة النظام.`,
  flags: {
    bubbleOn: "راية الفقاعة: نشطة", bubbleOff: "راية الفقاعة: سليمة",
    decayOn: "مراقبة التآكل: نشطة", decayOff: "مراقبة التآكل: سليمة",
    hubOn: "فحص واقعية المركز: أخفق", hubOff: "فحص واقعية المركز: اجتاز",
    routeBOn: "دوريّة المسار ب: راقِب", routeBOff: "دوريّة المسار ب: غير منطبقة",
  },
  aimFor: "استهدِف", fix: "الإصلاح", operatingAt: "يعمل عند", retain: "حافِظ",
};

export function getPhrases(lang: Lang): Phrases {
  return lang === "ar" ? AR : EN;
}
