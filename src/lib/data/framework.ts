// ─────────────────────────────────────────────────────────────
// The ABtaker framework — the fixed reference content.
// Editing the words / tips here changes them everywhere in the app.
// ─────────────────────────────────────────────────────────────

export type AttrCode =
  | "A1" | "A2" | "A3" | "A4" | "A5" | "A6"
  | "A7" | "A8" | "A9" | "A10" | "A11" | "A12";

export type Family = "position" | "architecture" | "compounding";

export interface Level {
  num: number;
  name: string;
  def: string;
  graduate: string;
}

export interface AttrMeta {
  code: AttrCode;
  family: Family;
  name: string;
  /** One-line plain-language definition of what the attribute measures. Shown
   *  on the landing page's "12 attributes" section and as the case-study tooltip. */
  def: string;
  /** A short, concrete real-company example of the attribute at full strength.
   *  Shown under the definition on the landing page's "12 attributes" section. */
  example: string;
  a0: string;
  a3: string;
  a5: string;
  tip: string;
}

export const LEVELS: Level[] = [
  { num: 1, name: "Component", def: "An ingredient nobody buys on its own.", graduate: "Give it independent demand — a price and a real end customer." },
  { num: 2, name: "Product", def: "Independent demand, a price, an end customer.", graduate: "Add products under one roof, or open it as a layer others build on." },
  { num: 3, name: "Enterprise", def: "Several products under one capital allocator.", graduate: "Find your aperture: turn a product into a hub third parties must transact through." },
  { num: 4, name: "Hub", def: "A layer third parties must transact through.", graduate: "Build or acquire a second hub, so participating in one confers advantage in the other." },
  { num: 5, name: "Ecosystem", def: "Two or more cross-advantaged hubs; rules others can't negotiate.", graduate: "Become the default — make your rules the market's infrastructure." },
  { num: 6, name: "Market", def: "Governments treat you as infrastructure.", graduate: "Renewal — watch the Compounding family." },
];

export const ATTR_META: AttrMeta[] = [
  { code: "A1", family: "position", name: "Bottleneck control", def: "Whether customers can easily go around you, or the whole market has to go through you to get what it needs.", example: "Apple's App Store — every third-party developer must publish through it to reach any iPhone, the sole gateway to Apple's ~1.4 billion active devices.", a0: "Fully substitutable — buyers have many equivalent options.", a3: "A real edge at the node, but credible alternatives exist.", a5: "Structural monopoly at a node the whole system must traverse.", tip: "Ask: could a customer route around you without much pain? TSMC scores a 5 — nobody makes leading-edge chips without it. A local caterer with five competitors down the street scores a 0-1." },
  { code: "A2", family: "position", name: "Expanding market", def: "Whether the overall market is still growing on its own, regardless of how hard you sell.", example: "Nvidia — the AI-chip market it sells into is expanding more than 30% a year on its own, lifting demand no matter how hard it sells.", a0: "Flat or shrinking market; penetration already high.", a3: "Growing in the mid-teens, but visibly maturing.", a5: ">30% category CAGR, TAM rising, penetration under 20%.", tip: "Is the pie itself getting bigger, independent of your own effort? GLP-1 weight-loss drugs (Eli Lilly) score a 5 right now; mature categories like fax machines score a 0." },
  { code: "A3", family: "position", name: "Global relevance", def: "Whether the same product works in new countries without major changes for each market.", example: "Netflix — the same service streams in 190+ countries with only local-language tweaks, never a market-by-market rebuild.", a0: "Local or regional only; not transferable across geographies.", a3: "Multi-region, but with heavy local adaptation.", a5: "Universally transferable layer, >60% international.", tip: "Could you drop this exact product into a new country tomorrow? Netflix travels near-perfectly; a regional bank's branch network does not." },
  { code: "A4", family: "position", name: "Capital advantage", def: "An advantage a rich competitor cannot buy their way into — built from know-how and experience, not just money or size.", example: "TSMC — its accumulated know-how for leading-edge chips can't be bought at any price; rivals can spend billions and still not match it.", a0: "Easily replicated with ordinary capital; no cost/knowledge moat.", a3: "Some scale advantage, replicable by a well-funded rival.", a5: "ROIC-WACC spread >15pp sustained; replication needs unbuyable knowledge.", tip: "Could a well-funded competitor just write a check and match you? TSMC's process knowledge cannot be bought at any price — that's a 5. A me-too SaaS feature any funded rival can copy in a quarter is a 1-2." },
  { code: "A5", family: "architecture", name: "Product-to-platform migration", def: "Whether other companies build their own products and revenue on top of yours, turning you into a platform.", example: "Shopify — millions of merchants run their own stores and revenue on top of it, and outside apps extend it far beyond Shopify's own features.", a0: "A product only; no third party builds on it.", a3: "Early platform — some third parties build, limited economics.", a5: "Third-party value is a multiple of your own revenue.", tip: "Do OTHER businesses build their own revenue on top of you? Shopify's App Store and Apple's App Store both score high — third-party sales dwarf what the platform charges directly." },
  { code: "A6", family: "architecture", name: "Embedded distribution", def: "Having a built-in, low-cost way to reach new customers that competitors have to pay for.", example: "Amazon Prime — 200M+ members are a near-zero-cost channel for every new Amazon service that rivals must pay to reach.", a0: "You pay full price to acquire every customer.", a3: "An owned channel meaningfully lowers acquisition cost.", a5: "Free, instant distribution across a billion-plus base.", tip: "Do you have a \"free\" channel to new customers that competitors have to pay for? Amazon Prime members trying a new Amazon service is a 5; a startup paying full price for every ad click is a 0-1." },
  { code: "A7", family: "architecture", name: "Ecosystem compounding", def: "Whether outside developers and partners now add value and innovate faster than your own team could alone.", example: "Apple's iOS — millions of outside developers ship apps and features faster than Apple's own teams ever could alone.", a0: "No ecosystem; you create all the value yourself.", a3: "An ecosystem exists, but you still out-innovate it.", a5: "The ecosystem innovates faster than you do.", tip: "Are outside developers/partners now inventing things faster than your own team could alone? iOS app developers collectively out-innovate Apple's internal teams — the signature of a 5." },
  { code: "A8", family: "architecture", name: "Strategic account depth", def: "How deeply you're woven into your customers' operations — how much of their work would break if you vanished.", example: "ServiceNow — once it runs a company's core IT workflows, ripping it out would break daily operations, so it rarely gets replaced.", a0: "Customers switch easily; you are one vendor of many.", a3: "Embedded in workflows; switching is costly but possible.", a5: "The customer's plan cannot execute without you.", tip: "If you vanished tomorrow, would customers' core operations break? ServiceNow scores a 5 — ripping it out means re-architecting how the whole company runs." },
  { code: "A9", family: "compounding", name: "Recurring economics", def: "How much of your revenue comes back automatically each period, like subscriptions, without winning the sale again.", example: "Adobe — Creative Cloud subscriptions renew automatically each month, so most revenue returns without re-selling it.", a0: "One-off transactions; revenue restarts every period.", a3: "Partly recurring; retention decent but churn is real.", a5: ">75% recurring, net revenue retention >120%.", tip: "Does revenue show up again next quarter without you re-selling it? A subscription with expanding seats (Datadog, Adobe) scores high; a one-time consulting project scores a 0." },
  { code: "A10", family: "compounding", name: "Proprietary learning loop", def: "Whether more customer usage keeps making your product better in a way competitors can't catch up to just by working harder.", example: "Google Search — every query trains its ranking, so more usage keeps widening a quality lead rivals can't close by trying harder.", a0: "No compounding data/quality edge; rivals catch up.", a3: "A learning edge exists, but the gap is stable, not widening.", a5: "The learning gap widens automatically with time.", tip: "Score the SLOPE, not the snapshot: does more usage make your product structurally better in a way rivals can't copy by trying harder? Netflix's recommendations and NVIDIA's CUDA ecosystem both widen automatically." },
  { code: "A11", family: "compounding", name: "Adjacency engine", def: "A proven habit of launching your next major business before the current one peaks.", example: "Amazon — funded AWS, then advertising, then devices out of retail profits, launching each next big business before the last one peaked.", a0: "Single business; no history of creating new categories.", a3: "Occasional successful adjacency — not yet serial.", a5: "Serial creation of category-defining adjacencies.", tip: "Have you repeatedly funded the NEXT profit pool before the current one matured? Alphabet funding Android and YouTube from search profits, years before either mattered, is the textbook 5." },
  { code: "A12", family: "compounding", name: "Narrative credibility", def: "Whether the market believes and organizes around your vision — credible only when your real position backs it up.", example: "Tesla — the market organizes around its story, credible because real production and technology leadership back it up.", a0: "No shared story; the market doesn't organise around you.", a3: "A credible story backed by position — but not agenda-setting.", a5: "The narrative organises an industry's expectations.", tip: "Careful with this one — a high score is only earned if A1/A4 back it up. A great story with no real position underneath is exactly the Bubble Flag this suite watches for (GE, 2000)." },
];

export const FAMILY_COLORS: Record<Family, string> = {
  position: "#4A33EE",
  architecture: "#00A86B",
  compounding: "#7A5AF8",
};

// Per-attribute family + colour lookups, so every A1–A12 code can be tinted to
// its family colour consistently across the app (scorecards, radar, sliders).
export const ATTR_FAMILY: Record<AttrCode, Family> = Object.fromEntries(
  ATTR_META.map((a) => [a.code, a.family]),
) as Record<AttrCode, Family>;

export const ATTR_COLOR: Record<AttrCode, string> = Object.fromEntries(
  ATTR_META.map((a) => [a.code, FAMILY_COLORS[a.family]]),
) as Record<AttrCode, string>;

export const FAMILY_LABEL: Record<Family, string> = {
  position: "Position",
  architecture: "Architecture",
  compounding: "Compounding",
};

// The six cumulative evidence tests behind the Altitude Locator.
export type LocatorCode = "L2" | "L3" | "L4" | "L4c" | "L5" | "L6";

export interface LocatorQuestion {
  code: LocatorCode;
  text: string;
  tip: string;
}

export const LOCATOR_QUESTIONS: LocatorQuestion[] = [
  { code: "L2", text: "Do end-customers pay for your offering directly at a price you set?", tip: "Example: a SaaS tool customers buy directly at your list price is a clear Yes. If you only exist inside someone else's bundle with no price of your own, that's a No." },
  { code: "L3", text: "Do you allocate capital across multiple products under one roof?", tip: "Example: a core product plus an add-on module plus a services arm, all sharing one balance sheet, is a Yes. A single-product company is a No — completely normal at this stage." },
  { code: "L4", text: "Do third parties earn their OWN revenue THROUGH something you own?", tip: "The bar here is high: a partner API two boutique shops quietly use is usually still a No. A real Yes looks like a marketplace where dozens of businesses build their OWN revenue on your rails and pay you a toll for it." },
  { code: "L4c", text: "COUNTER-TEST: if you shut that layer down tomorrow, will other companies' or individuals' revenue fall?", tip: "The honest test: picture the layer disappearing tomorrow. If a bunch of OTHER companies' revenue would collapse too — not just yours — that's a Yes. If only your number drops, it's a product with an API, not a hub." },
  { code: "L5", text: "Do you operate TWO OR MORE layers passing the L4 test, where taking part in one confers advantage in another?", tip: "Example: an App Store developer also benefiting from Apple Pay and iCloud (two hubs reinforcing each other) is a Yes. Most companies — even good ones — are a No here; it only shows up after L4 is a genuine Yes." },
  { code: "L6", text: "Does any government treat you as infrastructure (designation, structural remedy, export control)?", tip: "Example: export-control rules written around your product, or antitrust \"gatekeeper\" designation, count as Yes. Being big and well-known is not the same thing — this is about governments treating you as infrastructure." },
];

export const FIX_ADVICE: Record<AttrCode, string> = {
  A1: "Find the one node in your value chain that is hardest to replicate and invest disproportionately there — everything else should be treated as replaceable.",
  A2: "If the category itself is maturing, your next move is not more sales effort — it is finding or creating an adjacent pool that is still expanding.",
  A3: "Pick one additional geography and prove the product travels with minimal local rework before spreading thin across many.",
  A4: "Ask what a well-funded competitor could NOT buy their way into — usually accumulated data, tacit process knowledge, or regulatory standing. Build more of that specifically.",
  A5: "Identify the one internal tool or workflow third parties already ask to use, and price it separately from your core product — that is your aperture candidate.",
  A6: "Build one channel (referral, marketplace, embedded partner) that brings customers at near-zero incremental cost, and fund it like a product.",
  A7: "Open a real developer or partner surface with documented economics — not just an API — and measure whether outside builders start shipping things you would not have.",
  A8: "Map what of the customer's workflow would break if you disappeared tomorrow. If the answer is \"not much,\" that is the gap to close before you sell them anything new.",
  A9: "Convert one-off revenue into a subscription or usage-based model, even at a discount — recurring economics compound, one-off revenue restarts from zero every period.",
  A10: "Instrument the product so more usage measurably improves it, then check the trendline quarterly — a flat learning curve behaves like a feature, not a moat.",
  A11: "Fund your next category before the current one plateaus. If you cannot name what you are funding today for five years out, that is the gap.",
  A12: "Do not invest in the story until A1 and A4 justify it — a strong narrative without underlying position is the framework's Bubble Flag, not an asset.",
};

export const RETAIN_ADVICE: Record<AttrCode, string> = {
  A1: "Protect this by continuing to raise the cost of substitution — deepen the technical or relationship lock-in that makes routing around you painful.",
  A2: "Keep capacity and go-to-market investment ahead of category growth so you capture share while the pool is still expanding, not after it plateaus.",
  A3: "Keep the localization playbook documented and repeatable so new geographies are additive, not a rebuild each time.",
  A4: "Reinvest the advantage into the thing rivals genuinely cannot buy — do not let it decay into a spend-matchable feature war.",
  A5: "Keep third-party economics growing faster than your own — that ratio, not the absolute revenue, is what defines a real platform.",
  A6: "Keep the channel exclusive and improving; the moment a competitor can rent the same distribution, the advantage decays.",
  A7: "Keep publishing what the ecosystem needs to keep innovating faster than you — an ecosystem that stalls reverts to a plain vendor relationship.",
  A8: "Keep expanding the surface area embedded in the customer's operations — depth is easier to defend than price.",
  A9: "Protect net revenue retention specifically — a subscription with expanding usage is worth far more than one merely renewing flat.",
  A10: "Keep feeding the loop with more usage data and keep measuring the gap versus competitors — a learning edge left unmeasured quietly erodes.",
  A11: "Keep a visible pipeline of adjacencies in motion — serial creation, not a single lucky expansion, is what the market rewards.",
  A12: "Keep the story collateralized by real position — narrative strength is an amplifier of A1/A4, not a substitute for them.",
};

export const CEILING_TIPS = {
  pool: "NOT your revenue and NOT total market size (TAM). This is economic profit — (return on capital minus cost of capital) × capital invested — summed across every company competing at your altitude. It is the size of the prize everyone at your level is fighting over. Roughly $40B/yr of this supports about $1 trillion of value.",
  share: "Also called \"envisioned market share\" — the realistic slice of that pool you could capture AND defend from others taking it back. Anchor this to your A1 (Bottleneck) and A7 (Ecosystem) scores: weak position, low share; a genuine hub or scarce node, higher share. Above ~50% usually invites antitrust scrutiny.",
  multiple: "How many years' worth of that annual profit the market will pay for today, given how durable your route is. Route A (Orchestration) earns 25-35x because it persists; Route B (Constraint) only 12-18x because it cycles; Route C (Aggregation) 10-14x because the multiple is capped by design.",
} as const;

export interface Instrument {
  id: "locator" | "scorecard" | "routemap" | "ceiling" | "roadmap" | "shadowmatch" | "atlas" | "blueprint";
  num: number;
  name: string;
  question: string;
  description: string;
  long: string;
}

export const INSTRUMENT_META: Instrument[] = [
  { id: "locator", num: 1, name: "Altitude Locator", question: "WHERE are you?", description: "Six evidence tests place you on the pyramid: Component → Product → Enterprise → Hub → Ecosystem → Market. Your altitude is the highest level you can prove.", long: "Six yes/no evidence tests, answered cumulatively. Your altitude is the highest level you can prove, not the one on your pitch deck — the Hub level (4) additionally requires a counter-test: if you shut the layer down tomorrow, whose revenue falls besides yours?" },
  { id: "scorecard", num: 2, name: "ALI Scorecard", question: "HOW STRONG are you?", description: "Score 12 attributes 0-5. The suite computes your Altitude Index, three family scores, gates and flags.", long: "Twelve attributes across three families — Position (40%), Architecture (33%), Compounding (27%) — each scored 0-5 against printed anchors. The weighted blend produces your Altitude Index and tier, from Base Camp to Summit." },
  { id: "routemap", num: 3, name: "Route Studio", question: "WHICH route — proven, chosen, activated?", description: "Diagnoses the route your evidence supports, lets you choose the route you'll build, and tracks its three activation gates.", long: "Three states kept deliberately separate: the DIAGNOSED route the evidence supports today, the CHOSEN route you commit to build, and the ACTIVATED status — how many of the three evidence gates (the layer plus counter-test, the hub gate, and a named third party earning through it) it has passed. The chosen route never changes your scores or your diagnosed route; it carries its gate status everywhere, so aspiration can never impersonate evidence." },
  { id: "ceiling", num: 4, name: "Ceiling Test", question: "Is the mountain TALL ENOUGH?", description: "Pick your industry: two ceilings — what you own today vs what your chosen route would unlock — the route gap between them, and a BUILD / OWN / REPOSITION verdict against your ambition.", long: "Read from the Industry Atlas: the value you own today (pool access from your altitude × your defensible slice × your durability multiple) and the conditional ceiling your chosen route would unlock once its gates pass. The distance between them is the route gap — value transferred by evidence, never narrative — and the verdict weighs it against your target revenue. Economic profit only, never revenue or TAM." },
  { id: "roadmap", num: 5, name: "Route Roadmap", question: "What do you build first?", description: "The seven build questions change with your chosen route — hub, constraint, or adjacency engine — with dated 90/180/365-day milestones and a kill criterion.", long: "Once you have chosen a route, the roadmap turns it into an operational plan: the seven build questions specific to Orchestration, Constraint or Aggregation, three dated milestones (a 90-day, a 180-day, and a 365-day activation test), and the kill criterion that stops the build if the evidence never arrives — reviewed quarterly beside the decay monitor." },
  { id: "shadowmatch", num: 6, name: "Shadow Match", question: "Who are you shaped like?", description: "Finds your nearest shapes among 90 diagnosed casebank companies — a nearest success to study and a cautionary tale to avoid — and what happened to them.", long: "Your twelve scores are matched by distance against a casebank of 90 companies diagnosed to the same standard. It surfaces the nearest success — whose early architecture your scorecard rhymes with — and the nearest cautionary tale, whose error your shape is most prone to. Shape is not destiny; it is the outside view." },
  { id: "atlas", num: 7, name: "Industry Atlas", question: "Where does value sit in your industry?", description: "30 industries: the economic-profit pool, the value chain, the layer top value occupies, and the two attributes the highest-valued companies max.", long: "Thirty industries mapped by where value actually accrues: the annual economic-profit pool, the value chain from component to market, the layer the highest-valued companies occupy, and the two attributes their leaders max. The Ceiling Test and the Blueprint read this table so you pick an industry rather than estimate a market size." },
  { id: "blueprint", num: 8, name: "Blueprint", question: "Your strategy on one page", description: "Every instrument assembled into a board-ready read-out: where you stand, your route and gap, your next moves, and your standing flags.", long: "The payoff: every instrument assembled into a single plain-language read-out you can take to a board — where you stand, your industry read from the Atlas, your nearest shapes, your ceiling and route gap, your next three moves (route-aware), and your standing flags and cadence. Every line recalculates as your answers change." },
];
