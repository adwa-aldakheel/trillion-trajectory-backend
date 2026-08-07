// ─────────────────────────────────────────────────────────────
// Reference companies: the matching library shown against a user's
// diagnosis, plus the deep case studies and supporting tables.
// ─────────────────────────────────────────────────────────────

import type { AttrCode } from "./framework";

export type Scores = Record<AttrCode, number>;
export type Scale = "trillion" | "billion" | "watchlist";

export interface CaseStudy {
  id: string;
  name: string;
  routeLabel: string;
  color: string;
  scale: Scale;
  tags: string[];
  blurb: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  { id: "nvidia", name: "NVIDIA", routeLabel: "ROUTE A · ORCHESTRATION", color: "#4A33EE", scale: "trillion", tags: ["A", "A10", "A7"], blurb: "Funded CUDA through years of analyst punishment before it became the ecosystem moat nobody could replicate." },
  { id: "apple", name: "Apple", routeLabel: "ROUTE A · ORCHESTRATION", color: "#4A33EE", scale: "trillion", tags: ["A", "A5"], blurb: "The App Store was the aperture — Apple's own leaders fought opening it before it became a hub, not a product." },
  { id: "amazon", name: "Amazon", routeLabel: "ROUTE A · ORCHESTRATION", color: "#4A33EE", scale: "trillion", tags: ["A", "A6"], blurb: "An internal tool (AWS) became a hub third parties had to transact through — remember your own internal tools." },
  { id: "microsoft", name: "Microsoft", routeLabel: "ROUTE A · ORCHESTRATION", color: "#4A33EE", scale: "trillion", tags: ["A", "A5"], blurb: "Started as a component supplier; licensing DOS was the aperture decision that opened the platform route." },
  { id: "tsmc", name: "TSMC", routeLabel: "ROUTE B · CONSTRAINT", color: "#002AAD", scale: "trillion", tags: ["B", "A1"], blurb: "Owns the scarcest node in the value chain at maximum control — magnificent margins, cyclical by nature." },
  { id: "micron", name: "Micron", routeLabel: "ROUTE B · CONSTRAINT", color: "#002AAD", scale: "trillion", tags: ["B", "A4"], blurb: "Capital-intensive memory scale advantage — real, but the cycle must be re-earned every decade." },
  { id: "berkshire", name: "Berkshire Hathaway", routeLabel: "ROUTE C · AGGREGATION", color: "#7A5AF8", scale: "trillion", tags: ["C", "A11"], blurb: "Compounds capital across businesses with no shared layer — durable, but the multiple is capped near 3x." },
  { id: "netflix", name: "Netflix", routeLabel: "ASPIRANT · NO ROUTE YET", color: "#6E7191", scale: "trillion", tags: ["none", "A7"], blurb: "Strong position, but not yet a hub others must transact through — the aperture decision is still ahead." },
  { id: "ge", name: "GE (2000)", routeLabel: "BUBBLE FLAG — CALIBRATION CASE", color: "#E5484D", scale: "trillion", tags: ["bubble", "A12"], blurb: "Narrative ran far ahead of position — the framework's own calibration case for withholding a score." },
  { id: "intel", name: "Intel (2015)", routeLabel: "DECAY WATCH — CALIBRATION CASE", color: "#E5484D", scale: "trillion", tags: ["decay", "A10"], blurb: "Compounding decayed years before position did — roughly a four-year window before the market noticed." },
  { id: "shopify", name: "Shopify", routeLabel: "ROUTE A · ORCHESTRATION", color: "#4A33EE", scale: "billion", tags: ["A", "A5", "A6"], blurb: "~$150B: turned a storefront product into a hub — the App Store and Payments ecosystem now out-earn the core subscription." },
  { id: "servicenow", name: "ServiceNow", routeLabel: "ROUTE A · ORCHESTRATION", color: "#4A33EE", scale: "billion", tags: ["A", "A8", "A9"], blurb: "~$220B: workflow platform so embedded in enterprise operations that switching means re-architecting the company." },
  { id: "adobe", name: "Adobe", routeLabel: "ROUTE A · ORCHESTRATION", color: "#4A33EE", scale: "billion", tags: ["A", "A6", "A9"], blurb: "~$230B: Creative Cloud converted one-off software sales into embedded, recurring distribution across an entire industry." },
  { id: "salesforce", name: "Salesforce", routeLabel: "ROUTE A · ORCHESTRATION", color: "#4A33EE", scale: "billion", tags: ["A", "A7"], blurb: "~$300B: AppExchange built a partner ecosystem on top of the CRM — a hub earlier than most enterprise software companies dared." },
  { id: "intuit", name: "Intuit", routeLabel: "ROUTE A · ORCHESTRATION", color: "#4A33EE", scale: "billion", tags: ["A", "A9", "A6"], blurb: "~$180B: QuickBooks + TurboTax + Credit Karma compound one distribution engine across adjacent financial products." },
  { id: "airbnb", name: "Airbnb", routeLabel: "ROUTE A · ORCHESTRATION", color: "#4A33EE", scale: "billion", tags: ["A", "A1"], blurb: "~$90B: a two-sided marketplace bottleneck — hosts and guests both depend on the layer for their own revenue." },
  { id: "atlassian", name: "Atlassian", routeLabel: "ROUTE A · ORCHESTRATION", color: "#4A33EE", scale: "billion", tags: ["A", "A5", "A11"], blurb: "~$50B: Jira/Confluence opened a marketplace early, then compounded into an adjacency engine (Trello, Loom, AI)." },
  { id: "datadog", name: "Datadog", routeLabel: "ROUTE A (ASPIRANT)", color: "#4A33EE", scale: "billion", tags: ["A", "A10"], blurb: "~$45B: the observability learning loop widens with every integration added — a compounding data moat, still building the hub." },
  { id: "palo-alto", name: "Palo Alto Networks", routeLabel: "ROUTE A · ORCHESTRATION", color: "#4A33EE", scale: "billion", tags: ["A", "A8"], blurb: "~$130B: platformized dozens of point products into one security fabric — account depth now rivals the trillion club." },
  { id: "moodys", name: "Moody's", routeLabel: "ROUTE B · CONSTRAINT", color: "#002AAD", scale: "billion", tags: ["B", "A1"], blurb: "~$85B: a ratings duopoly node every bond issuer must pass through — narrow architecture, extreme control." },
  { id: "lvmh", name: "LVMH", routeLabel: "ROUTE C · AGGREGATION", color: "#7A5AF8", scale: "billion", tags: ["C", "A3"], blurb: "~$350B: compounds capital and brand equity across uncorrelated luxury houses — no shared operating layer, allocation is the skill." },
];

export interface CaseLibraryEntry {
  id: string;
  name: string;
  scale: Scale;
  sector: string;
  founded: string;
  marketCap: string;
  revenue: string;
  altitude: number;
  scores: Scores;
  narrative: string[];
}

export const CASE_LIBRARY: CaseLibraryEntry[] = [
  { id: "apple", name: "Apple", scale: "trillion", sector: "Consumer hardware & services", founded: "1976", marketCap: "~$3.8T", revenue: "~$400B/yr", altitude: 6,
    scores: { A1: 4, A2: 3, A3: 5, A4: 4, A5: 5, A6: 5, A7: 4, A8: 5, A9: 4, A10: 3, A11: 3, A12: 4 },
    narrative: ["Apple is the only company in the club that made the climb, fell nearly to bankruptcy as a closed product competing against a licensed hub (Windows), and made the climb a second time. The 2008 App Store reversal is the aperture: developer billings and sales passed $1.4 trillion in 2025 across 850 million weekly users, and Apple takes no commission on the large majority of it — the toll is the smallest part of the layer's value.", "What the twelve attributes show: Architecture (A5-A8) is Apple's clear engine — third-party value, embedded distribution through a billion-plus installed base, and account depth that makes switching costs enormous. Position is solid but not extreme (A1=4, not 5) because Android remains a credible, if lesser, alternative. Compounding is the honest gap: A10 and A11 trail the Architecture family, meaning the next decade's growth depends more on new categories (Vision Pro, services, AI) than on the core iPhone franchise deepening its own moat."] },
  { id: "microsoft", name: "Microsoft", scale: "trillion", sector: "Enterprise software & cloud", founded: "1975", marketCap: "~$3.9T", revenue: "~$280B/yr", altitude: 6,
    scores: { A1: 4, A2: 4, A3: 5, A4: 4, A5: 5, A6: 4, A7: 4, A8: 5, A9: 5, A10: 4, A11: 4, A12: 4 },
    narrative: ["The 1981 IBM deal — licensing MS-DOS non-exclusively — is the most consequential aperture in business history: Microsoft treated the OS as the layer while IBM treated the PC as the product. Windows and Win32 became a hub with a developer ecosystem so deep that decades-old applications still run today; the 2010s cloud pivot rebuilt the same architecture one level up, with Azure as the hub and Microsoft 365 as the recurring engine.", "The scorecard shows the most balanced profile in the club: no family below a 4.0 average. A9 (Recurring economics) is close to a perfect 5 — enterprise subscription and consumption revenue renewing automatically — and A11 (Adjacency engine) stays strong via GitHub, gaming, and AI investment. The binding constraint is Position's A1: Windows and Office face more credible substitution pressure than at any point in three decades, which is why the Azure/AI hub matters more to the next decade than the desktop franchise."] },
  { id: "amazon", name: "Amazon", scale: "trillion", sector: "E-commerce, cloud & advertising", founded: "1994", marketCap: "~$2.6T", revenue: "~$650B/yr", altitude: 6,
    scores: { A1: 3, A2: 4, A3: 5, A4: 4, A5: 5, A6: 5, A7: 4, A8: 4, A9: 4, A10: 4, A11: 5, A12: 4 },
    narrative: ["Three hubs from one bookstore: Marketplace (2000) opened the shelf to competitors, AWS (2006) converted internal computing plumbing into the world's most profitable hub, and an advertising auction was built on top of shopping intent. Prime is the embedded-distribution engine that lets every new hub launch into two hundred million households at near-zero acquisition cost.", "A11 (Adjacency engine) is the standout score — few companies have created as many category-defining businesses from one starting point. A1 (Bottleneck control) is the honest gap: retail itself remains genuinely competitive, which is precisely why AWS and Ads, not the storefront, carry the company's economic profit. The lesson for any operator: your internal components may be hubs waiting for an aperture — AWS existed for years as plumbing before someone asked what if others could rent it."] },
  { id: "nvidia", name: "NVIDIA", scale: "trillion", sector: "AI compute & silicon", founded: "1993", marketCap: "~$3.4T", revenue: "~$130B/yr", altitude: 5,
    scores: { A1: 5, A2: 5, A3: 5, A4: 5, A5: 5, A6: 3, A7: 5, A8: 4, A9: 3, A10: 5, A11: 3, A12: 4 },
    narrative: ["The proof of the whole framework's central claim about routes. From 1993-2006 NVIDIA was Route B in miniature — a component maker with cyclical fortunes. CUDA, launched 2006, was pure aperture: a decade of analyst punishment for spending with no visible market, until deep learning arrived needing exactly what it offered. Six million developers build on it today; switching costs are measured in years of engineering.", "Every Position attribute scores at or near maximum — this is the rare company where the framework's ceiling test is genuinely pool-limited rather than execution-limited, because the AI compute economic-profit pool is still expanding faster than NVIDIA can capture it. The one attribute to watch is A9 (Recurring economics): silicon revenue still carries hardware-cycle characteristics even as the software layer around it compounds — the CUDA moat is what converts a chip cycle into a persistent multiple."] },
  { id: "tsmc", name: "TSMC", scale: "trillion", sector: "Semiconductor manufacturing", founded: "1987", marketCap: "~$2.3T", revenue: "~$95B/yr", altitude: 3,
    scores: { A1: 5, A2: 4, A3: 4, A4: 5, A5: 3, A6: 2, A7: 3, A8: 4, A9: 3, A10: 5, A11: 2, A12: 3 },
    narrative: ["Morris Chang founded TSMC on a deliberately narrow premise: manufacture everyone's chips, design none. Pure constraint strategy — and by never competing with customers, it became the trusted node every designer must traverse. What makes TSMC the club's most interesting Route B member is the conversion in progress: the Open Innovation Platform (process design kits, an IP alliance) is passing the three-part hub test in real time.", "A10 (Learning loop) is near-maximum — decades of compounding process knowledge that no amount of capital can shortcut, which is exactly why A4 (Capital advantage) also scores a 5. A5 and A7 are the attributes to track: as the Open Innovation Platform matures past the hub gate (A5≥3 and A7≥3), TSMC converts from a Route B constraint owner into a Route A hub — the single highest-value manoeuvre available to it, and the reason it already trades at a persistence multiple no other manufacturer earns."] },
  { id: "berkshire", name: "Berkshire Hathaway", scale: "trillion", sector: "Diversified capital allocation", founded: "1965", marketCap: "~$1.1T", revenue: "~$370B/yr", altitude: 3,
    scores: { A1: 0, A2: 2, A3: 3, A4: 2, A5: 0, A6: 1, A7: 0, A8: 2, A9: 2, A10: 2, A11: 3, A12: 3 },
    narrative: ["Buffett turned a failing textile mill into a capital-allocation machine that deliberately owns no layer — the club's only proof that a third route exists. Architecture (A5-A8) is close to zero by design: Berkshire refuses hubs on purpose, because hubs concentrate risk and invite regulation. Aggregation compounds capital across uncorrelated businesses instead.", "The scorecard should not be read as weakness — it is the correct shape for the route. A11 (Adjacency engine) is the one attribute that matters here, capturing serial, disciplined acquisition of new businesses; the market prices the whole company at roughly three dollars per revenue dollar, versus ten to forty for structural position, and that multiple is not an insult — it is the market correctly pricing superb allocation with zero layers."] },
  { id: "asml", name: "ASML", scale: "watchlist", sector: "Semiconductor lithography equipment", founded: "1984", marketCap: "~$430B", revenue: "~$32B/yr", altitude: 2,
    scores: { A1: 5, A2: 4, A3: 4, A4: 5, A5: 1, A6: 1, A7: 1, A8: 4, A9: 2, A10: 4, A11: 1, A12: 3 },
    narrative: ["An absolute monopoly on EUV lithography — nobody makes leading-edge chips without ASML's machines. That single fact carries A1 and A4 to the maximum, and it is also the entire binding constraint: Architecture is nearly empty by design, and demand is capex-cycle driven rather than continuous, so the ceiling is a function of the AI buildout sustaining fab expansion through a full cycle.", "The path to a trillion runs through Architecture, not Position — Position is already near its ceiling. A services or software hub (predictive maintenance, fab optimization tools sold to every customer) would convert some of that constraint into a toll, lifting A5 and A7 and giving ASML a second, less cyclical leg. Until then, this is Route B in its purest form: magnificent margins while the constraint binds, and a mandatory cyclicality flag on any persistence assumption."] },
  { id: "novo-nordisk", name: "Novo Nordisk", scale: "watchlist", sector: "Pharmaceuticals — GLP-1", founded: "1923", marketCap: "~$380B", revenue: "~$42B/yr", altitude: 2,
    scores: { A1: 4, A2: 5, A3: 4, A4: 3, A5: 0, A6: 2, A7: 0, A8: 3, A9: 3, A10: 2, A11: 2, A12: 3 },
    narrative: ["Half of the GLP-1 duopoly in a pool that is expanding faster than almost any category in the framework's roster — A2 sits at the maximum. A1 is strong but shared with Eli Lilly, which is the honest read: this is a two-player constraint, not a monopoly, and the route is patent-system-derived rather than architectural.", "The binding constraint is durability, not size: patent clocks and a manufacturing scale-up race against Lilly. Architecture is essentially unbuilt (A5=0, A7=0) — there is no third-party economy here, and building one is not obviously the right move for a molecule business. The framework's honest note applies directly: Route B must be re-earned every decade, and Novo's decade starts the day its next-generation pipeline needs to replace this cliff before it arrives."] },
  { id: "netflix", name: "Netflix", scale: "watchlist", sector: "Streaming entertainment", founded: "1997", marketCap: "~$450B", revenue: "~$40B/yr", altitude: 3,
    scores: { A1: 2, A2: 2, A3: 5, A4: 2, A5: 1, A6: 2, A7: 2, A8: 2, A9: 5, A10: 4, A11: 2, A12: 3 },
    narrative: ["Strong Position on global reach and near-perfect Compounding on subscription economics (A9) and a genuinely widening recommendation loop (A10) — but no route locked in yet, because Architecture (A5-A8) has never crossed the hub gate. Netflix creates almost all its own value; no meaningful third-party economy builds on top of it.", "The aperture question is exactly where the ads marketplace and games/creator tools sit today: features, not yet hubs. If either converts (third parties earning their own revenue through Netflix, monetised separately, with real switching cost), A5 and A7 move together and the company crosses from a strong Level 3 product into genuine Route A territory. Until then, this is the textbook \"position first, aperture later\" profile the framework expects from most companies."] },
  { id: "palantir", name: "Palantir", scale: "watchlist", sector: "Enterprise & government software", founded: "2003", marketCap: "~$320B", revenue: "~$3.5B/yr", altitude: 3,
    scores: { A1: 3, A2: 4, A3: 3, A4: 2, A5: 2, A6: 1, A7: 1, A8: 5, A9: 4, A10: 3, A11: 2, A12: 5 },
    narrative: ["Account depth (A8=5) and narrative (A12=5) sit at the top of the scale — Palantir is deeply embedded in customer operations and commands one of the strongest stories in software. That combination is also exactly what the framework flags: A12 at 4.5+ while the mean of A1 and A4 sits at 2.5, well under the 3.0 bubble-flag threshold.", "This is not a verdict — it is a withheld score and an instruction to investigate before extrapolating the narrative. The path out of the flag is architectural: converting Ontology from an implementation-heavy product into something third parties genuinely build their own businesses on (moving A5 and A7 past the hub gate) before the narrative premium is asked to justify itself against unproven Position at scale. GE in 2000 is the framework's calibration case for what happens when that conversion never arrives."] },
  { id: "amd", name: "AMD", scale: "watchlist", sector: "Semiconductors — GPUs & CPUs", founded: "1969", marketCap: "~$260B", revenue: "~$28B/yr", altitude: 2,
    scores: { A1: 3, A2: 5, A3: 4, A4: 3, A5: 1, A6: 2, A7: 1, A8: 3, A9: 3, A10: 2, A11: 2, A12: 3 },
    narrative: ["Credible silicon and rising position (A1=3) inside a compute pool that is itself scoring a maximum A2 — the AI buildout is lifting every serious chip designer, AMD included. The honest constraint is Architecture: ROCm, AMD's software ecosystem, remains years behind CUDA's developer base and switching costs.", "AMD is the framework's live counterfactual for the NVIDIA case study: silicon alone, however competitive, does not close the gap — only ecosystem parity does. Every point AMD adds to A5 and A7 (developer tooling, framework support, the software layer around the chip) is worth more to its trillion-dollar prospects than another point of raw performance, because the gap between AMD and NVIDIA today is the hub, not the chip."] },
  { id: "stripe", name: "Stripe", scale: "watchlist", sector: "Payments infrastructure (private)", founded: "2010", marketCap: "~$95B (private valuation)", revenue: "~$5B/yr (est.)", altitude: 4,
    scores: { A1: 3, A2: 4, A3: 4, A4: 3, A5: 4, A6: 2, A7: 3, A8: 4, A9: 4, A10: 3, A11: 3, A12: 4 },
    narrative: ["The clearest Route A hub-in-formation on this list: A5 (Product-to-platform migration) already scores a 4 because Stripe genuinely is the payments layer of internet commerce for tens of thousands of businesses, each earning their own revenue through it. Account depth and recurring, usage-based economics follow naturally from that position.", "The binding constraint is pool share against incumbent card-network rails, and margin thinness relative to the value it enables. The path to a trillion is adjacency, not just payments share: billing, treasury, identity and fraud tooling compounding into a genuine financial-infrastructure ecosystem (lifting A7 and A11 together) is what would convert Stripe from a very good payments hub into the ecosystem-level orchestrator the framework rewards most."] },
];

export interface Multiple { label: string; value: number; color: string }
export const MULTIPLES_CHART: Multiple[] = [
  { label: "SpaceX (narrative premium)", value: 120, color: "#E5484D" },
  { label: "Route B (cycle-elevated)", value: 22, color: "#002AAD" },
  { label: "Route A (persistent)", value: 12, color: "#4A33EE" },
  { label: "Route C (allocation)", value: 3, color: "#7A5AF8" },
];

export interface RouteStat {
  route: string; members: number; tti: number; cap: string;
  capBarPct: string; multiple: string; signature: string; color: string;
}
export const ROUTE_STATS: RouteStat[] = [
  { route: "A · Orchestration", members: 8, tti: 86, cap: "$3.09T", capBarPct: "100%", multiple: "~12x", signature: "Persistent, ecosystem-renewed, regulation is the binding constraint", color: "#4A33EE" },
  { route: "B · Constraint", members: 7, tti: 62, cap: "$1.47T", capBarPct: "48%", multiple: "~22x (cycle-elevated)", signature: "High-margin, cyclical; multiple predicted to compress", color: "#002AAD" },
  { route: "C · Aggregation", members: 1, tti: 31, cap: "$1.06T", capBarPct: "34%", multiple: "~3x", signature: "Durable, multiple-capped, allocation-driven", color: "#7A5AF8" },
];

export interface ApertureRow {
  company: string; founded: string; moment: string;
  year: string; gaveUp: string; gained: string;
}
export const APERTURE_TIMELINE: ApertureRow[] = [
  { company: "Microsoft", founded: "Component — BASIC for the Altair (1975)", moment: "Licensed MS-DOS to IBM non-exclusively, then to every clone maker", year: "1981", gaveUp: "The hardware margin", gained: "The OS toll on an entire industry" },
  { company: "Apple", founded: "Product — Apple I kit (1976)", moment: "Opened the App Store after initially resisting third-party apps", year: "2008", gaveUp: "Total control of the iPhone experience", gained: "A 30% toll on a developer economy" },
  { company: "Amazon", founded: "Product — online bookstore (1994)", moment: "Opened Marketplace: let competitors sell beside its own inventory", year: "2000", gaveUp: "Retail margin on those sales", gained: "A take rate on other people's commerce" },
  { company: "Google", founded: "Component — PageRank algorithm (1998)", moment: "AdWords auction: let advertisers set prices against each other", year: "2000", gaveUp: "Fixed ad pricing", gained: "A self-pricing toll on intent" },
  { company: "NVIDIA", founded: "Component — gaming GPU (1993)", moment: "Funded CUDA for a decade while Wall Street punished the spending", year: "2006", gaveUp: "Near-term margin, a cheaper roadmap", gained: "The operating layer of AI, 17 years later" },
  { company: "Meta", founded: "Product — college directory (2004)", moment: "Facebook Platform, then the self-serve ad auction", year: "2007", gaveUp: "Feed purity", gained: "A developer layer and an intent auction" },
  { company: "TSMC", founded: "Component by design — pure-play foundry (1987)", moment: "Open Innovation Platform: PDKs and IP alliance for all designers", year: "2008", gaveUp: "Nothing — it deepened the moat", gained: "A hub on top of the constraint (B→A)" },
  { company: "Tesla", founded: "Product — Roadster (2008)", moment: "Supercharger network + FSD data loop (in progress)", year: "2012–", gaveUp: "Proprietary-only charging (opened NACS)", gained: "A standard other automakers adopted" },
];

export interface CaseDeep { id: string; name: string; route: string; color: string; summary: string; lesson: string }
export const CASE_DEEP: CaseDeep[] = [
  { id: "apple", name: "Apple", route: "A", color: "#4A33EE", summary: "The only company to make the climb, fall off the pyramid, and make it again — App Store (2008) was the aperture that turned a product into a hub, then an ecosystem.", lesson: "A product, however beloved, loses to a layer. Apple is the only company that has been on both sides of that sentence." },
  { id: "microsoft", name: "Microsoft", route: "A", color: "#4A33EE", summary: "The 1981 IBM deal is the most consequential aperture in business history: Microsoft kept the right to license MS-DOS to other manufacturers.", lesson: "Microsoft chose the layer over the box in 1981 and has repeated the same move at every technology transition since." },
  { id: "amazon", name: "Amazon", route: "A", color: "#4A33EE", summary: "A 1994 bookstore opened its shelf to competitors (2000), converted internal computing plumbing into AWS (2006), then built an ad auction on shopping intent.", lesson: "Your internal components may be hubs waiting for an aperture. AWS existed for years as plumbing before someone asked to rent it out." },
  { id: "alphabet", name: "Alphabet", route: "A", color: "#4A33EE", summary: "PageRank was a component; AdWords (2000) made it a hub. Android, YouTube and Cloud followed — the adjacency engine (A11) is the moat.", lesson: "Reinvest into the next profit pool before the current one matures — while competitors are still milking theirs." },
  { id: "nvidia", name: "NVIDIA", route: "A", color: "#4A33EE", summary: "CUDA (2006) was pure aperture — a decade of analyst punishment before deep learning arrived needing exactly what it offered.", lesson: "The B→A conversion is the highest-value manoeuvre in strategy, usually built years before the demand that rewards it." },
  { id: "tsmc", name: "TSMC", route: "B", color: "#002AAD", summary: "Founded 1987 on a deliberately Level 1 premise: manufacture everyone's chips, design none. The Open Innovation Platform is a hub converting in real time.", lesson: "Route B is a legitimate route to a trillion — and its ceiling lifts the moment you build a hub on top of the constraint." },
];

export interface CaseBrief { company: string; origin: string; route: string; line: string }
export const CASE_BRIEF: CaseBrief[] = [
  { company: "Meta", origin: "College directory, 2004 (L2)", route: "A", line: "Product → ad-auction hub (2007) → multi-app ecosystem; five DMA-designated services, one test short of the giants." },
  { company: "Tesla", origin: "Roadster, 2008 (L2)", route: "A (aspirant)", line: "Building hubs in real time: Supercharger/NACS as a standard, FSD data as a learning loop." },
  { company: "SpaceX", origin: "Falcon 1, 2002 (L2)", route: "A (ascending)", line: "Launch reuse created a bottleneck; rideshare made launch a hub; Starlink is a second hub forming." },
  { company: "Broadcom", origin: "HP semiconductor ops, 1961 (L1)", route: "B/C hybrid", line: "Serial roll-up of bottleneck components plus infrastructure software; account depth is the engine." },
  { company: "Saudi Aramco", origin: "Concession, 1933 (L1)", route: "B — the exception", line: "The only member born on its route; passes L6 through state power, a named boundary condition." },
  { company: "Eli Lilly", origin: "Pharmacy, 1876 (L2)", route: "B", line: "A 150-year product company whose route is the patent system itself; the GLP-1 pool did the recent lifting." },
  { company: "Samsung", origin: "Grocery trading, 1938 (L3)", route: "B", line: "The 1983 memory bet converted a trading conglomerate into a constraint owner; no ecosystem yet." },
  { company: "SK hynix", origin: "Hyundai Electronics, 1983 (L1)", route: "B", line: "The early HBM bet (2013) positioned it for AI memory scarcity — Route B timing at its best, and most cyclical." },
  { company: "Micron", origin: "Boise basement, 1978 (L1)", route: "B", line: "Pure-play memory through five brutal cycles; in the club because the constraint currently binds." },
  { company: "Berkshire", origin: "Failing textile mill, 1965 (L3)", route: "C", line: "Buffett turned a dying product company into a capital-allocation machine that deliberately owns no layer." },
];

export interface FallenGiant { company: string; peak: string; brokeFirst: string; family: string; note: string; warning: string }
export const FALLEN_GIANTS: FallenGiant[] = [
  { company: "IBM", peak: "A8, brand — the most dominant company in modern history, 1985", brokeFirst: "Altitude error, 1980-81", family: "architecture", note: "Outsourced the OS and CPU to Microsoft and Intel — and let both sell to others. IBM built the industry and handed the layer to its suppliers.", warning: "12 years" },
  { company: "Intel", peak: "A1, A4, A6, A7, A8 — five at max, 2015", brokeFirst: "A10 — learning loop", family: "compounding", note: "IDM coupling meant the 10nm stumble poisoned the roadmap; refused the iPhone chip at the exact moment the aperture opened.", warning: "~4 yrs" },
  { company: "Nokia", peak: "A6=5, A3=5, A7=4 — a billion handsets", brokeFirst: "A5 — fake hub", family: "architecture", note: "Symbian was a hub in name only: no independent economics, no real developer profit.", warning: "~3 yrs" },
  { company: "Kodak", peak: "A1=5, A3=5, A10=4 — invented the digital camera (1975)", brokeFirst: "A11 — adjacency refusal", family: "compounding", note: "Film's 70% margins made the digital pool look like poverty; Kodak owned the future and declined to fund it.", warning: "~10 yrs" },
  { company: "GE", peak: "A3, A4, A11, A12 — most admired company on earth, 2000", brokeFirst: "A1 — no bottleneck", family: "position", note: "Narrative and financial engineering were carrying the valuation — the bubble-flag calibration case.", warning: "~5 yrs" },
  { company: "Cisco", peak: "A1, A7, A8, A9 — most valuable company on earth, March 2000", brokeFirst: "A2 — market stopped expanding", family: "position", note: "Enterprise networking hardware matured; value migrated to cloud, one level above the boxes.", warning: "~2 yrs" },
  { company: "Boeing", peak: "A1=5, A4=5, A8=5 — half of a global duopoly", brokeFirst: "A10 inverted", family: "compounding", note: "Outsourcing and cost culture degraded the quality feedback that a century had compounded.", warning: "~6 yrs" },
];

export interface Ascendant { company: string; route: string; strongest: string; constraint: string }
export const ASCENDANTS: Ascendant[] = [
  { company: "ASML", route: "B (pure)", strongest: "A1=5 — absolute EUV monopoly", constraint: "Pool size and cyclicality" },
  { company: "Novo Nordisk", route: "B", strongest: "A1=4, A2=5 — half of the GLP-1 duopoly", constraint: "Patent clocks vs Lilly" },
  { company: "Visa / Mastercard", route: "A (mature hubs)", strongest: "A7, A9 — near-perfect recurring toll", constraint: "A2 — pool grows GDP-plus; stablecoins attack from below" },
  { company: "Netflix", route: "A2/L3, hub ambitions", strongest: "A9=5, A10=4 — subscription and recommendation loop", constraint: "A5/A7 — no third-party economy yet" },
  { company: "AMD", route: "B, aspiring A", strongest: "A1=3 rising — credible silicon", constraint: "A5/A7 — ROCm years behind CUDA" },
  { company: "Palantir", route: "A (aspirant)", strongest: "A8=5, A12=5 — depth and narrative", constraint: "Bubble-flag watch: narrative high, position unproven at scale" },
  { company: "ByteDance", route: "A", strongest: "A10=5 — strongest recommendation loop", constraint: "Geopolitical partition of the ecosystem" },
  { company: "OpenAI / Anthropic", route: "A (contested)", strongest: "A5, A7 forming — APIs, agent platforms", constraint: "Component risk if models commoditise" },
  { company: "Stripe", route: "A", strongest: "A5=4 — the payments layer of internet commerce", constraint: "Pool share vs incumbent rails; margin thinness" },
];
