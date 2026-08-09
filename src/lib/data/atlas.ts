// ─────────────────────────────────────────────────────────────
// The Industry Atlas — where value sits in 30 industries: the
// economic-profit pool, the value chain, the layer the highest-valued
// companies occupy, and the two attributes those leaders max. The
// Ceiling Test and Blueprint read this table so the user picks an
// industry rather than estimating a market size. Pools are indicative
// expert estimates [V] — verify against primary research annually.
// Source: the ABtaker Industry Atlas. English is canonical.
// ─────────────────────────────────────────────────────────────

import type { AttrCode } from "./framework";

export type AtlasRoute = "A" | "B" | "C" | "none";

export interface AtlasIndustry {
  id: string;
  name: string;
  /** Economic-profit pool $B/yr — profit above the cost of capital across the industry [V]. */
  poolB: number;
  growth: string;
  /** The value chain, component → market. Altitude is where you sit on this chain. */
  valueChain: string;
  /** The layer the industry's most valuable companies occupy. */
  topLayer: string;
  /** Plain-language label for the two attributes leaders max. */
  leadersMax: string;
  /** The two attributes the highest-valued companies score 4–5 on. */
  leaderAttrs: [AttrCode, AttrCode];
  /** The route the top of the industry runs. */
  routeAtTop: AtlasRoute;
  /** Reference companies — and the industry's warning case. */
  exemplars: string;
}

export const INDUSTRY_ATLAS: AtlasIndustry[] = [
  { id: "aerospace-defence", name: "Aerospace & defence", poolB: 55, growth: "5%",
    valueChain: "Suppliers → Primes → Launch/platforms → Services", topLayer: "Launch + constellation layer",
    leadersMax: "Bottleneck control + Capital advantage", leaderAttrs: ["A1", "A4"], routeAtTop: "B",
    exemplars: "SpaceX; converting B to A via rideshare" },
  { id: "automotive-oem", name: "Automotive OEM", poolB: 65, growth: "3%",
    valueChain: "Suppliers → OEMs → Dealers → Charging/software layers", topLayer: "Software/charging layer forming",
    leadersMax: "Learning loop + Platform migration", leaderAttrs: ["A10", "A5"], routeAtTop: "none",
    exemplars: "Tesla is the live conversion attempt" },
  { id: "batteries-energy-transition", name: "Batteries & energy transition", poolB: 22, growth: "20%",
    valueChain: "Materials → Cells → Packs → OEMs → Charging networks", topLayer: "Cell manufacturing node",
    leadersMax: "Learning loop + Capital advantage", leaderAttrs: ["A10", "A4"], routeAtTop: "B",
    exemplars: "CATL; Northvolt is the warning" },
  { id: "cloud-infrastructure", name: "Cloud infrastructure", poolB: 160, growth: "18%",
    valueChain: "Chips → Data centres → IaaS → PaaS → Developer ecosystem", topLayer: "IaaS/PaaS + ecosystem",
    leadersMax: "Ecosystem compounding + Capital advantage", leaderAttrs: ["A7", "A4"], routeAtTop: "A",
    exemplars: "AWS, Azure, Google Cloud" },
  { id: "construction-built-world", name: "Construction & built world", poolB: 28, growth: "4%",
    valueChain: "Materials → Design → Components → Contractors → Software", topLayer: "Design/components platform, unwon",
    leadersMax: "Platform migration + Capital advantage", leaderAttrs: ["A5", "A4"], routeAtTop: "none",
    exemplars: "Katerra is the warning case" },
  { id: "consumer-banking-fintech", name: "Consumer banking & fintech", poolB: 420, growth: "6%",
    valueChain: "Balance sheet → Rails → Distribution/apps → Data layers", topLayer: "Rails + data layers",
    leadersMax: "Bottleneck control + Recurring economics", leaderAttrs: ["A1", "A9"], routeAtTop: "A",
    exemplars: "Visa, Nubank, Plaid, Tabby" },
  { id: "consumer-internet-advertising", name: "Consumer internet & advertising", poolB: 250, growth: "8%",
    valueChain: "Content/creators → Platforms → Ad auctions → Commerce", topLayer: "Platform + ad auction",
    leadersMax: "Embedded distribution + Ecosystem compounding", leaderAttrs: ["A6", "A7"], routeAtTop: "A",
    exemplars: "Alphabet, Meta, Tencent" },
  { id: "e-commerce-marketplaces", name: "E-commerce & marketplaces", poolB: 190, growth: "9%",
    valueChain: "Suppliers → Marketplaces → Logistics → Payments → Advertising", topLayer: "Marketplace + attached hubs",
    leadersMax: "Platform migration + Embedded distribution", leaderAttrs: ["A5", "A6"], routeAtTop: "A",
    exemplars: "Amazon, Shopify, Coupang" },
  { id: "education-edtech", name: "Education & edtech", poolB: 12, growth: "8%",
    valueChain: "Content → Platforms → Institutions → Credentials", topLayer: "Credential/distribution node",
    leadersMax: "Embedded distribution + Recurring economics", leaderAttrs: ["A6", "A9"], routeAtTop: "none",
    exemplars: "Byju's is the warning case" },
  { id: "enterprise-software-saas", name: "Enterprise software (SaaS)", poolB: 300, growth: "11%",
    valueChain: "Infrastructure → Platforms → Applications → Marketplaces → Services", topLayer: "Platform + marketplace",
    leadersMax: "Platform migration + Recurring economics", leaderAttrs: ["A5", "A9"], routeAtTop: "A",
    exemplars: "Microsoft, Salesforce, Shopify" },
  { id: "food-delivery-q-commerce", name: "Food delivery & q-commerce", poolB: 10, growth: "7%",
    valueChain: "Restaurants → Couriers → Platforms → Ads/fintech", topLayer: "Platform + ads layer",
    leadersMax: "Embedded distribution + Ecosystem compounding", leaderAttrs: ["A6", "A7"], routeAtTop: "A",
    exemplars: "Talabat, Meituan; thin pool" },
  { id: "gaming", name: "Gaming", poolB: 65, growth: "8%",
    valueChain: "Engines/tools → Studios → Publishing → Platforms/stores → Creators", topLayer: "Engine + store + creator economy",
    leadersMax: "Platform migration + Ecosystem compounding", leaderAttrs: ["A5", "A7"], routeAtTop: "A",
    exemplars: "Epic, Roblox, Nintendo" },
  { id: "healthcare-services-rcm", name: "Healthcare services & RCM", poolB: 130, growth: "7%",
    valueChain: "Providers → Payers → Clearinghouses → Data layers", topLayer: "Clearinghouse / claims rail",
    leadersMax: "Bottleneck control + Account depth", leaderAttrs: ["A1", "A8"], routeAtTop: "A",
    exemplars: "Waystar; Olive AI is the warning" },
  { id: "industrial-automation", name: "Industrial automation", poolB: 65, growth: "7%",
    valueChain: "Components → Machines → Software/OS → Integrators", topLayer: "Industrial OS layer",
    leadersMax: "Account depth + Learning loop", leaderAttrs: ["A8", "A10"], routeAtTop: "B",
    exemplars: "Siemens, Fanuc" },
  { id: "insurance", name: "Insurance", poolB: 110, growth: "5%",
    valueChain: "Capital → Underwriting → Distribution → Claims/data", topLayer: "Data + distribution",
    leadersMax: "Learning loop + Account depth", leaderAttrs: ["A10", "A8"], routeAtTop: "none",
    exemplars: "Progressive; few true layers exist" },
  { id: "logistics-freight", name: "Logistics & freight", poolB: 45, growth: "6%",
    valueChain: "Assets → Carriers → Brokerage → Freight platforms → Trade finance", topLayer: "Platform layer, rarely won",
    leadersMax: "Account depth + Learning loop", leaderAttrs: ["A8", "A10"], routeAtTop: "none",
    exemplars: "DAT, Flexport; Convoy is the warning" },
  { id: "luxury-goods", name: "Luxury goods", poolB: 85, growth: "6%",
    valueChain: "Craft/supply → Houses/brands → Distribution → Resale", topLayer: "Brand portfolio (Level 3)",
    leadersMax: "Capital advantage + Narrative", leaderAttrs: ["A4", "A12"], routeAtTop: "C",
    exemplars: "LVMH: proof brand is not a layer" },
  { id: "medical-devices-diagnostics", name: "Medical devices & diagnostics", poolB: 85, growth: "7%",
    valueChain: "Components → Devices → Platforms → Health systems", topLayer: "Installed-base platform",
    leadersMax: "Account depth + Recurring economics", leaderAttrs: ["A8", "A9"], routeAtTop: "B",
    exemplars: "Medtronic, Intuitive" },
  { id: "mobility-ride-hailing", name: "Mobility & ride-hailing", poolB: 18, growth: "9%",
    valueChain: "Vehicles → Drivers/fleets → Matching platforms → Payments", topLayer: "Matching platform (weak lock)",
    leadersMax: "Embedded distribution + Narrative", leaderAttrs: ["A6", "A12"], routeAtTop: "A",
    exemplars: "Uber; switching cost is the sector's weakness" },
  { id: "oil-gas", name: "Oil & gas", poolB: 320, growth: "2%",
    valueChain: "Reserves → Extraction → Refining → Distribution → Trading", topLayer: "Low-cost reserves",
    leadersMax: "Bottleneck control + Capital advantage", leaderAttrs: ["A1", "A4"], routeAtTop: "B",
    exemplars: "Aramco; the framework's boundary case" },
  { id: "payments-money-movement", name: "Payments & money movement", poolB: 260, growth: "7%",
    valueChain: "Issuing → Networks/rails → Acquiring → Checkout → Value-added services", topLayer: "Networks / rails",
    leadersMax: "Bottleneck control + Ecosystem compounding", leaderAttrs: ["A1", "A7"], routeAtTop: "A",
    exemplars: "Visa, Stripe, Mercado Pago" },
  { id: "pharma-branded", name: "Pharma — branded", poolB: 210, growth: "6%",
    valueChain: "Discovery → Trials → Manufacturing → Distribution → Prescribing", topLayer: "Patent node",
    leadersMax: "Bottleneck control + Capital advantage", leaderAttrs: ["A1", "A4"], routeAtTop: "B",
    exemplars: "Eli Lilly, Novo Nordisk" },
  { id: "professional-services", name: "Professional services", poolB: 95, growth: "5%",
    valueChain: "Talent → Firms → Methodologies → Platforms/IP", topLayer: "Methodology/IP licence layer",
    leadersMax: "Account depth + Adjacency engine", leaderAttrs: ["A8", "A11"], routeAtTop: "C",
    exemplars: "The certification model itself" },
  { id: "real-estate-proptech", name: "Real estate & proptech", poolB: 45, growth: "4%",
    valueChain: "Assets → Brokerage → Platforms → Operating systems", topLayer: "Operating-system layer, rarely won",
    leadersMax: "Account depth + Platform migration", leaderAttrs: ["A8", "A5"], routeAtTop: "none",
    exemplars: "WeWork is the warning case" },
  { id: "retail-grocery-mass", name: "Retail — grocery & mass", poolB: 75, growth: "3%",
    valueChain: "Suppliers → Distribution → Stores/online → Media networks", topLayer: "Retail media network",
    leadersMax: "Embedded distribution + Recurring economics", leaderAttrs: ["A6", "A9"], routeAtTop: "none",
    exemplars: "Costco: excellent Level 3 by choice" },
  { id: "semiconductors-design", name: "Semiconductors — design", poolB: 130, growth: "14%",
    valueChain: "IP/architecture → Design → Fab → Packaging → Software layer", topLayer: "Architecture + software layer",
    leadersMax: "Bottleneck control + Ecosystem compounding", leaderAttrs: ["A1", "A7"], routeAtTop: "A",
    exemplars: "NVIDIA, ARM, Broadcom" },
  { id: "semiconductors-manufacturing", name: "Semiconductors — manufacturing", poolB: 95, growth: "12%",
    valueChain: "Equipment → Materials → Fabrication → Packaging/test", topLayer: "Fabrication node",
    leadersMax: "Bottleneck control + Learning loop", leaderAttrs: ["A1", "A10"], routeAtTop: "B",
    exemplars: "TSMC, ASML, Samsung" },
  { id: "streaming-media", name: "Streaming & media", poolB: 25, growth: "5%",
    valueChain: "Production → Aggregation → Distribution → Devices", topLayer: "Distribution (rented!)",
    leadersMax: "Recurring economics + Learning loop", leaderAttrs: ["A9", "A10"], routeAtTop: "none",
    exemplars: "Netflix; note: most media rents its layer" },
  { id: "telecom", name: "Telecom", poolB: 105, growth: "2%",
    valueChain: "Spectrum → Networks → Retail → Adjacent services", topLayer: "Spectrum + network node",
    leadersMax: "Capital advantage + Account depth", leaderAttrs: ["A4", "A8"], routeAtTop: "B",
    exemplars: "Regulated constraint; multiple-capped" },
  { id: "travel-hospitality", name: "Travel & hospitality", poolB: 50, growth: "7%",
    valueChain: "Assets → Operators → Distribution/OTAs → Loyalty", topLayer: "Distribution + trust graph",
    leadersMax: "Platform migration + Embedded distribution", leaderAttrs: ["A5", "A6"], routeAtTop: "A",
    exemplars: "Booking, Airbnb" },
];
