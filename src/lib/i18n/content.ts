// ─────────────────────────────────────────────────────────────
// The bilingual content layer. Assembles ONE bundle of all display
// content (framework, cases, e-book) in the requested language, plus the
// engine phrasebook. Components read this through useContent() so switching
// language swaps every piece of content at once. English is canonical for
// structure (codes, colours, numbers); Arabic mirrors provide the strings.
// ─────────────────────────────────────────────────────────────

import type { Lang } from "./strings";
import { getPhrases, type Phrases } from "./phrases";

import {
  LEVELS, ATTR_META, FAMILY_LABEL, LOCATOR_QUESTIONS,
  FIX_ADVICE, RETAIN_ADVICE, CEILING_TIPS, INSTRUMENT_META,
  type Level, type AttrMeta, type LocatorQuestion, type Instrument, type Family, type AttrCode,
} from "@/lib/data/framework";
import {
  LEVELS_AR, ATTR_META_AR, FAMILY_LABEL_AR, LOCATOR_QUESTIONS_AR,
  FIX_ADVICE_AR, RETAIN_ADVICE_AR, CEILING_TIPS_AR, INSTRUMENT_META_AR,
} from "@/lib/data/framework.ar";

import {
  CASE_STUDIES, CASE_LIBRARY, MULTIPLES_CHART, ROUTE_STATS,
  APERTURE_TIMELINE, CASE_DEEP, CASE_BRIEF, FALLEN_GIANTS, ASCENDANTS,
  type CaseStudy, type CaseLibraryEntry, type Multiple, type RouteStat,
  type ApertureRow, type CaseDeep, type CaseBrief, type FallenGiant, type Ascendant,
} from "@/lib/data/cases";
import {
  CASE_STUDIES_AR, CASE_LIBRARY_AR, MULTIPLES_CHART_AR, ROUTE_STATS_AR,
  APERTURE_TIMELINE_AR, CASE_DEEP_AR, CASE_BRIEF_AR, FALLEN_GIANTS_AR, ASCENDANTS_AR,
} from "@/lib/data/cases.ar";

import {
  CHAPTERS, WORKBOOKS, GLOSSARY, READING_LIST,
  type Chapter, type Workbook, type GlossaryTerm, type Reading,
} from "@/lib/data/ebook";
import {
  CHAPTERS_AR, WORKBOOKS_AR, GLOSSARY_AR, READING_LIST_AR,
} from "@/lib/data/ebook.ar";

// ── v2 suite: Route Studio, Industry Atlas, Casebank ──────────
import {
  ROUTE_PLAYS, DIAGNOSED_NOTE, ROUTE_GATE_LABELS, ROUTE_MOVES,
  type RoutePlay, type RoutePlayId, type GateLabel,
} from "@/lib/data/routes";
import {
  ROUTE_PLAYS_AR, DIAGNOSED_NOTE_AR, ROUTE_GATE_LABELS_AR, ROUTE_MOVES_AR,
} from "@/lib/data/routes.ar";
import { INDUSTRY_ATLAS, type AtlasIndustry } from "@/lib/data/atlas";
import { CASEBANK, type CasebankEntry } from "@/lib/data/casebank";

export interface ContentBundle {
  levels: Level[];
  attrMeta: AttrMeta[];
  familyLabel: Record<Family, string>;
  locatorQuestions: LocatorQuestion[];
  fixAdvice: Record<AttrCode, string>;
  retainAdvice: Record<AttrCode, string>;
  ceilingTips: { pool: string; share: string; multiple: string };
  instruments: Instrument[];
  caseStudies: CaseStudy[];
  caseLibrary: CaseLibraryEntry[];
  multiplesChart: Multiple[];
  routeStats: RouteStat[];
  apertureTimeline: ApertureRow[];
  caseDeep: CaseDeep[];
  caseBrief: CaseBrief[];
  fallenGiants: FallenGiant[];
  ascendants: Ascendant[];
  chapters: Chapter[];
  workbooks: Workbook[];
  glossary: GlossaryTerm[];
  readingList: Reading[];
  // v2 suite. Route content is localized; the Atlas and Casebank data are
  // English-only for now (translated in a later pass) per the chosen scope.
  routePlays: Record<RoutePlayId, RoutePlay>;
  diagnosedNote: Record<"none" | "bubble", string>;
  gateLabels: [GateLabel, GateLabel, GateLabel];
  routeMoves: Record<AttrCode, string>;
  atlas: AtlasIndustry[];
  casebank: CasebankEntry[];
  phrases: Phrases;
}

const EN_BUNDLE: ContentBundle = {
  levels: LEVELS, attrMeta: ATTR_META, familyLabel: FAMILY_LABEL, locatorQuestions: LOCATOR_QUESTIONS,
  fixAdvice: FIX_ADVICE, retainAdvice: RETAIN_ADVICE, ceilingTips: CEILING_TIPS, instruments: INSTRUMENT_META,
  caseStudies: CASE_STUDIES, caseLibrary: CASE_LIBRARY, multiplesChart: MULTIPLES_CHART, routeStats: ROUTE_STATS,
  apertureTimeline: APERTURE_TIMELINE, caseDeep: CASE_DEEP, caseBrief: CASE_BRIEF,
  fallenGiants: FALLEN_GIANTS, ascendants: ASCENDANTS,
  chapters: CHAPTERS, workbooks: WORKBOOKS, glossary: GLOSSARY, readingList: READING_LIST,
  routePlays: ROUTE_PLAYS, diagnosedNote: DIAGNOSED_NOTE, gateLabels: ROUTE_GATE_LABELS, routeMoves: ROUTE_MOVES,
  atlas: INDUSTRY_ATLAS, casebank: CASEBANK,
  phrases: getPhrases("en"),
};

const AR_BUNDLE: ContentBundle = {
  levels: LEVELS_AR, attrMeta: ATTR_META_AR, familyLabel: FAMILY_LABEL_AR, locatorQuestions: LOCATOR_QUESTIONS_AR,
  fixAdvice: FIX_ADVICE_AR, retainAdvice: RETAIN_ADVICE_AR, ceilingTips: CEILING_TIPS_AR, instruments: INSTRUMENT_META_AR,
  caseStudies: CASE_STUDIES_AR, caseLibrary: CASE_LIBRARY_AR, multiplesChart: MULTIPLES_CHART_AR, routeStats: ROUTE_STATS_AR,
  apertureTimeline: APERTURE_TIMELINE_AR, caseDeep: CASE_DEEP_AR, caseBrief: CASE_BRIEF_AR,
  fallenGiants: FALLEN_GIANTS_AR, ascendants: ASCENDANTS_AR,
  chapters: CHAPTERS_AR, workbooks: WORKBOOKS_AR, glossary: GLOSSARY_AR, readingList: READING_LIST_AR,
  // Route content is Arabic; Atlas + Casebank reuse the English data for now.
  routePlays: ROUTE_PLAYS_AR, diagnosedNote: DIAGNOSED_NOTE_AR, gateLabels: ROUTE_GATE_LABELS_AR, routeMoves: ROUTE_MOVES_AR,
  atlas: INDUSTRY_ATLAS, casebank: CASEBANK,
  phrases: getPhrases("ar"),
};

export function getContent(lang: Lang): ContentBundle {
  return lang === "ar" ? AR_BUNDLE : EN_BUNDLE;
}
