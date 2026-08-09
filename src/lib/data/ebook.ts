// ─────────────────────────────────────────────────────────────
// The e-book: chapters (some locked behind sign-in), workbooks,
// glossary and reading list.
// ─────────────────────────────────────────────────────────────

export type ChapterVisual =
  | "none" | "stat" | "pyramid" | "routes" | "timeline" | "cases"
  | "fallen" | "ascendants" | "psych" | "data" | "workbooks" | "glossary";

export interface Chapter {
  id: string;
  num: string;
  title: string;
  locked: boolean;
  visual: ChapterVisual;
  calloutLabel?: string;
  calloutText?: string;
  paragraphs: string[];
}

export const CHAPTERS: Chapter[] = [
  { id: "preface", num: "Preface", title: "How to Use This Book", locked: false, visual: "none", calloutLabel: "A Note on Intellectual Honesty", calloutText: "Every company score in this book is an indicative expert judgement, not a measured value; the measurement protocol lives in the Appendix and the companion workbook. Figures marked [V] require verification against primary filings before external publication. This framework does not explain everything — it does not explain sovereign resource monopoly or capital-allocation compounding, and says so rather than stretching to absorb them.", paragraphs: [
    "Fifty years of publishing strategy frameworks teaches you one uncomfortable thing: most frameworks are obituaries. They describe what winners looked like after they won. This book tries to be something rarer — a map drawn precisely enough that you can locate yourself on it, an honest account of the companies that fell off it, and a set of worksheets that turn the map into Monday-morning decisions.",
    "The book makes one claim and defends it three ways. The claim: value migrates upward through six altitudes — component, product, enterprise, hub, ecosystem, market — and it is captured by whoever becomes the level on which others compete. The three defenses: the sixteen companies that reached a trillion dollars, the seven giants that had every advantage and fell anyway, and the cohort climbing right now whose outcomes will test the framework in public.",
    "A note on intellectual honesty: every company score in this book is an indicative expert judgement, not a measured value. And one warning worth stating on page one: this framework does not explain everything. It does not explain sovereign resource monopoly (Aramco) or capital-allocation compounding (Berkshire), and it says so rather than stretching to absorb them. A framework that explains everything predicts nothing.",
  ] },
  { id: "ch1", num: "Chapter 1", title: "The Premise: Sixteen Trillions and What They Do Not Prove", locked: false, visual: "stat", calloutLabel: "The Three Claims This Book Will Defend", calloutText: "1. The pyramid is the terrain — six altitudes describe where any company stands, from component to market.\n2. The routes are the paths — exactly three have reached a trillion dollars, and they differ in durability: Route A persists, Route B cycles, Route C compounds but is multiple-capped.\n3. Routes are built, not born — with one exception, no trillion-dollar company was founded on the route it finished on. The route is chosen at identifiable decision points, and those decision points are learnable.", paragraphs: [
    "In 2018 there was one trillion-dollar company. In July 2026 there are sixteen. It is tempting to read that as a straight line — a new class of company, a new physics of scale. Resist that reading. Part of the club's growth is real: genuinely new profit pools and genuinely new corporate architectures. Part of it is arithmetic: eight years of monetary expansion, index concentration, and multiple growth lifted every large denominator.",
    "What the sixteen do prove is narrower and more useful: there is more than one way up. Eight climbed by orchestration — converting products into hubs, hubs into ecosystems. Seven got there by constraint — owning a scarce node at maximum control. One, Berkshire Hathaway, got there by aggregation — compounding capital across businesses without owning any layer at all.",
    "The three claims this book will defend: the pyramid is the terrain — six altitudes describe where any company stands. The routes are the paths — exactly three have reached a trillion dollars, and they differ in durability. And routes are built, not born — with one exception, no trillion-dollar company was founded on the route it finished on.",
  ] },
  { id: "ch2", num: "Chapter 2", title: "The Terrain: Six Altitudes", locked: false, visual: "pyramid", calloutLabel: "The Altitude Principle", calloutText: "Value migrates upward. Whoever operates one layer above the current locus of competition captures the economic profit of that competition without bearing its costs. NVIDIA does not compete with AI labs; it is the layer they compete on. The prize is not winning your level. The prize is becoming the level.", paragraphs: [
    "Picture every economy as a pyramid of dependency. At the bottom, components: things nobody buys for their own sake. Above them, products: things people pay for. Then enterprises: portfolios of products under one owner. Then the interesting territory begins.",
    "Level 4 — Hub — is the threshold that changes everything: a layer third parties must transact through, with its own economics independent of the products beneath it. Three tests, all required: outsiders depend on it for their own revenue; it monetises separately; and leaving it costs the outsiders, not just you. Counter-test: if you could shut it down and only your own revenue fell, it is a product with an API, not a hub.",
    "The Altitude Principle: value migrates upward. Whoever operates one layer above the current locus of competition captures the economic profit of that competition without bearing its costs. The prize is not winning your level. The prize is becoming the level.",
  ] },
  { id: "ch3", num: "Chapter 3", title: "The Paths: Three Routes and the Control Axis", locked: true, visual: "routes", calloutLabel: "The Conversion Manoeuvre", calloutText: "The single highest-value strategic move available to a large company is converting Route B into Route A — building a hub on top of a constraint. NVIDIA did it with CUDA on silicon. TSMC is doing it with its PDK-and-IP alliance on fabrication. Microsoft did it in 1981 with an operating system on top of a commodity box.", paragraphs: [
    "Altitude is only half the story. A Level 5 orchestrator with weak control leaks its value to participants — Nokia orchestrated Symbian and captured almost nothing. A Level 1 component maker with absolute control of a scarce node prints money — TSMC has spent thirty years proving it. What produces value is the product of both axes: altitude and control.",
    "Route A, Orchestration: climb the pyramid, product to hub to ecosystem to infrastructure. Its signature is persistence. Route B, Constraint: own a scarce node, never bother with an ecosystem. Its signature is cyclicality. Route C, Aggregation: compound capital across uncorrelated businesses, own no layer. Its signature is durability at a capped multiple.",
    "The conversion manoeuvre: the single highest-value strategic move available to a large company is converting Route B into Route A — building a hub on top of a constraint. NVIDIA did it with CUDA on silicon. TSMC is doing it with its PDK-and-IP alliance. Microsoft did it in 1981 with an operating system on top of a commodity box.",
  ] },
  { id: "ch4", num: "Chapter 4", title: "The Aperture Moment: How Routes Are Chosen", locked: true, visual: "timeline", calloutLabel: "The Lesson for Every Operator Reading This", calloutText: "The aperture decision will feel wrong when it arrives, because it converts something you monetise fully into something others monetise partly. The test is not how it feels. The test is the three-part hub definition: after the change, do third parties depend on you, do you monetise separately, and does leaving cost them? If yes to all three, the discomfort is the price of the layer.", paragraphs: [
    "Here is the finding that reframes everything: with a single exception, none of the sixteen was founded on the route it finished on. Microsoft began as a component supplier. Apple began as a kit product. Amazon was a bookstore. Google was an algorithm. NVIDIA sold gaming chips. Samsung was a grocery-trading company. Berkshire was a failing textile mill.",
    "Routes are built at identifiable decision points — moments when a company chooses to open its product for third parties to build on, and to take a toll rather than keep a margin. Call it the Aperture Moment: the decision to stop being the whole value and start being the layer value passes through.",
    "Two regularities: the aperture usually opens early relative to the trillion — the median gap from hub creation to $1T is roughly eighteen years. And every aperture involved surrendering margin, control or purity that the company's own executives fought to keep.",
  ] },
  { id: "ch5", num: "Chapter 5", title: "Case Studies: How the Sixteen Actually Climbed", locked: true, visual: "cases", paragraphs: [
    "Six studies in depth, then the rest of the roster in brief. Each follows the same arc: origin altitude, the climb, the route verdict, and the transferable lesson.",
  ] },
  { id: "ch6", num: "Chapter 6", title: "The Fallen: Seven Giants Who Had Everything", locked: true, visual: "fallen", calloutLabel: "The IBM Lesson", calloutText: "You can lose the war while your revenue is still growing. In 1985 IBM was arguably the most dominant company in modern history — every attribute at strength. Racing to ship a PC, it outsourced the OS to a forty-person company called Microsoft and the processor to Intel, and let both sell to others. IBM saw the PC as a product and the OS and CPU as mere components; in the framework's language, it misjudged which layer was the hub. Altitude errors are invisible in the P&L for years — IBM's fatal 1980-81 decisions and its 1993 financial crisis were twelve years apart.", paragraphs: [
    "A framework earns trust not by explaining winners — anything explains winners — but by explaining losers who held the same attributes. Each company below scored 4 or 5 on multiple attributes at its peak. Each fell. The question that matters: which attribute broke first, and how long was the warning?",
    "The finding worth the whole chapter: Position and Architecture are lagging indicators. Compounding is where the future announces itself — the warning window averaged four to five years across these cases. A CEO who tracks only market share and margins is reading yesterday's instruments.",
  ] },
  { id: "ch7", num: "Chapter 7", title: "The Ascendants: Who Is On the Trajectory Now", locked: true, visual: "ascendants", calloutLabel: "Preregistered, In Writing", calloutText: "(1) Micron and SK hynix exit the club when memory capacity normalises, because Route B without conversion is cyclical. (2) AMD does not close the gap to NVIDIA by silicon alone; only ecosystem parity closes it. (3) No pure Route C company joins the club this decade. (4) At least one ascendant above crosses $1T within five years via a hub it operates today. If these fail, the framework is wrong in a way its author has made checkable.", paragraphs: [
    "A framework that only explains the past is an obituary. This chapter names the companies between roughly $150 billion and $900 billion that the framework reads as candidates — with the route each is on and what would need to be true to cross $1T. These are published deliberately: they are the framework's out-of-sample test, and in five years they will have graded it in public.",
  ] },
  { id: "ch8", num: "Chapter 8", title: "The Psychology Audit: How Much of This Is Just the Market's Mood?", locked: true, visual: "psych", calloutLabel: "The Honest Summary", calloutText: "The club's growth from one to sixteen is part real architecture, part real new profit pools, and part the market's mood — and the proportions are estimable, not assumable. This book claims only what survives the deflation: the routes exist, the aperture moments are real decisions, and the decay pattern kills giants on a schedule psychology does not set.", paragraphs: [
    "This is the chapter where the book argues against itself, because a trillion-dollar threshold is a market artifact, and markets are moody. If the framework cannot survive this audit, it does not deserve the reader's trust. Three confounds: denominator drift (monetary expansion lifted every large cap), reflexivity (prices change fundamentals — belief in AI raised NVIDIA's price, which funded the buildout that became its real revenue), and cycle position (snapshot multiples lie).",
    "The May 2026 cluster is the sharpest evidence: four of the sixteen crossed the trillion inside a single three-week window — Samsung, Micron, SK hynix and Eli Lilly. That is one memory-scarcity cycle and one GLP-1 profit pool depositing four members at once — the best available evidence that a trillion-dollar roster measures external forces as well as internal design.",
    "How the framework disciplines itself: the dependent variable is economic profit, not market cap. Route B scores carry a mandatory cyclicality flag. The bubble flag returns a warning instead of a score. And every prediction is preregistered with a date, so the framework is graded by the future rather than curated by the past.",
  ] },
  { id: "ch9", num: "Chapter 9", title: "The Data: The Sixteen in Numbers", locked: true, visual: "data", paragraphs: [
    "Three readings matter. First, the tier structure: mean Route A cap is more than double Route B's, and the gap widens at the top. Second, the revenue-architecture split: Route A monetises through tolls on other people's activity, which is why an Amazon dollar of revenue is worth four dollars and an Alphabet dollar twelve; Route B monetises scarcity directly. Third, Berkshire's three-times multiple is not an insult — it is the market correctly pricing a Level 3 architecture: superb allocation, zero layers.",
  ] },
  { id: "ch10", num: "Chapter 10", title: "The Workbooks: From Map to Monday", locked: false, visual: "workbooks", calloutLabel: "The Intel Question, Asked of Yourself", calloutText: "If your Compounding row (W7) is falling while your Position row looks fine, you are not stable — you are Intel in 2015, with roughly a four-year window. The window is only useful if this worksheet is dated and repeated.", paragraphs: [
    "Seven worksheets. Founders and SME leaders: W1-W5. CEOs of established companies: all seven, and W7 quarterly. The companion instrument computes scores, gates and ceilings automatically — these pages are for thinking, which spreadsheets are bad at. Every worksheet below is live in the Diagnostic tab.",
  ] },
  { id: "ch11", num: "Chapter 11", title: "Resources and Appendix", locked: true, visual: "glossary", calloutLabel: "The Validation Roadmap", calloutText: "Lock definitions and a scoring manual. Run inter-rater reliability with five to seven blind raters on thirty companies (target Krippendorff's alpha > 0.75). Score everything as of 2015 on 2015 information only, and report whether ALI predicted the 2025 club. Run confirmatory factor analysis of the three families against Porter, VRIO, 7 Powers and the power curve. No body certifies frameworks; instruments earn validation.", paragraphs: [
    "All figures are approximate, drawn from public market data and latest-fiscal-year revenues. ALI scores are indicative judgements pending the measurement protocol. For readers taking the framework toward institutional standing: lock definitions and a scoring manual, run inter-rater reliability with blind raters, score everything retrospectively as of 2015, and run confirmatory factor analysis of the three families against Porter, VRIO, 7 Powers and the power curve.",
  ] },
];

export interface Workbook { id: string; name: string; desc: string; toolId: string }
export const WORKBOOKS: Workbook[] = [
  { id: "W1", name: "The Altitude Locator", desc: "Six evidence tests, answered cumulatively.", toolId: "locator" },
  { id: "W2", name: "The Attribute Scorecard", desc: "12 attributes, 0-5, against printed anchors.", toolId: "scorecard" },
  { id: "W3", name: "The Hub Inventory", desc: "List every candidate layer you own — internal tools count.", toolId: "roadmap" },
  { id: "W4", name: "Route Diagnosis & the Aperture Question", desc: "Which route, and what would the aperture cost you?", toolId: "routemap" },
  { id: "W5", name: "The Ceiling Test", desc: "Pool × share × multiple — is the mountain tall enough?", toolId: "ceiling" },
  { id: "W6", name: "The Conversion Plan", desc: "One page, one year: the layer, the toll, the milestones.", toolId: "roadmap" },
  { id: "W7", name: "The Decay Monitor", desc: "Run quarterly. Compounding breaks 4-5 years before the market notices.", toolId: "roadmap" },
];

export interface GlossaryTerm { term: string; def: string }
export const GLOSSARY: GlossaryTerm[] = [
  { term: "Altitude", def: "The level of the pyramid at which a company operates: component, product, enterprise, hub, ecosystem, market." },
  { term: "Control", def: "The share of a layer's economic profit a company captures and defends." },
  { term: "Hub", def: "A layer third parties must transact through to reach a market, with its own economics and asymmetric switching costs." },
  { term: "Aperture Moment", def: "The decision to open a fully-monetised asset for third parties to build on, exchanging margin for a toll." },
  { term: "Route A / B / C", def: "Orchestration (climb the levels) / Constraint (own a scarce node at max control) / Aggregation (compound capital, own no layer)." },
  { term: "ALI", def: "Altitude Index: the 0-100 weighted attribute score, subject to gates." },
  { term: "Bubble flag", def: "A12 ≥ 4.5 with mean(A1, A4) < 3 — narrative exceeding position; the instrument returns a warning, not a score." },
  { term: "Economic profit", def: "(ROIC − WACC) × invested capital — the primary dependent variable; ~$40B/yr sustained supports ~$1T." },
];

export interface Reading { author: string; work: string; note: string }
export const READING_LIST: Reading[] = [
  { author: "Porter", work: "Competitive Strategy (1980)", note: "The industry level, mapped first and best." },
  { author: "Barney", work: "'Firm Resources and Sustained Competitive Advantage' (1991)", note: "The resource level." },
  { author: "Christensen", work: "The Innovator's Dilemma (1997)", note: "Descent dynamics — Kodak's and Intel's chapter here is in his debt." },
  { author: "Iansiti & Levien", work: "The Keystone Advantage (2004)", note: "The closest ancestor at Level 5." },
  { author: "Helmer", work: "7 Powers (2016)", note: "The best practitioner enumeration of power, without an architecture linking them." },
  { author: "Parker, Van Alstyne & Choudary", work: "Platform Revolution (2016)", note: "Level 4 in depth." },
  { author: "Adner", work: "Winning the Right Game (2021)", note: "Ecosystem strategy's strongest academic statement." },
  { author: "Bradley, Hirt & Smit", work: "Strategy Beyond the Hockey Stick (2018)", note: "The economic-profit power curve this book borrows as its dependent variable." },
  { author: "Soros", work: "The Alchemy of Finance (1987)", note: "Reflexivity, the honest core of Chapter 8." },
];
