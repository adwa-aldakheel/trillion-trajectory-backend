// ─────────────────────────────────────────────────────────────
// Interface strings (the "chrome": nav, headings, buttons, labels) in
// English and Arabic. `dir` drives right-to-left layout for Arabic.
// Content (attributes, cases, e-book) lives in content.ts / the .ar.ts
// data files; this file is the surrounding UI only.
// ─────────────────────────────────────────────────────────────

export type Lang = "en" | "ar";

export interface Strings {
  dir: "ltr" | "rtl";
  brand: string;
  navLibrary: string;
  navDiagnostic: string;
  navEbook: string;
  navDashboard: string;
  navConsult: string;
  signIn: string;
  signOut: string;
  startCta: string;
  eyebrow: string;
  heroHeadline: string;
  heroSub: string;
  heroCta1: string;
  heroCta2: string;
  ui: UI;
}

interface UI {
  home: {
    pyramidTitle: string;
    lineLabel: string; lineText: string; routeAvgA: string; routeAvgB: string; routeAvgC: string;
    routesTitle: string; routesSub: string;
    routeAName: string; routeABody: string; routeBName: string; routeBBody: string; routeCName: string; routeCBody: string;
    instrumentsTitle: string; instrumentsSub: string;
    attrsTitle: string; attrsSub: string; attrsNote: string;
    companiesTitle: string;
    aboutEyebrow: string; aboutHeadline: string; aboutP1: string; aboutP2: string;
    // The naming story + what ABtaker offers.
    nameTitle: string; nameBody: string;
    offersTitle: string;
    offer1Title: string; offer1Body: string; offer2Title: string; offer2Body: string;
    offer3Title: string; offer3Body: string; offer4Title: string; offer4Body: string;
    companiesLink: string;
    academyTitle: string; academyBody: string; academyCta: string; academyNote: string;
    ctaText: string; ctaButton: string;
  };
  diag: {
    step1Label: string; step2Label: string; step1Title: string; step2Title: string;
    yourAltitude: string; unlock: string; backToLocator: string; seeDiagnosis: string;
    yes: string; no: string; evidencePlaceholder: string; showGuidance: string;
    saveThis: string; diagNamePlaceholder: string; companyPlaceholder: string; save: string; saving: string;
    liveRead: string; altitude: string; index: string;
  };
  results: {
    exportPdf: string; altitude: string; indexLabel: string; route: string; ceiling: string;
    positioning: string; radar: string; ladder: string; routeMap: string;
    familyDiagnosis: string; bindingConstraints: string; yourEngine: string;
    aimFor: string; fix: string; operatingAt: string; retain: string;
    ceilingTest: string; poolLabel: string; shareLabel: string; multipleLabel: string;
    impliedCeiling: string; matchedCases: string; priorities: string; nextMove: string;
    control: string; altitudeAxis: string; you: string;
    // CTAs that route the user to a licensed consultant.
    ctaTopEyebrow: string; ctaTopTitle: string; ctaTopBody: string; ctaTopButton: string;
    ctaBottomEyebrow: string; ctaBottomTitle: string; ctaBottomBody: string;
    ctaBottomButton: string; ctaBottomNote: string;
    // The hub-verdict block — the stakes of the three-part hub test, framed by state.
    hub: {
      eyebrowPass: string; eyebrowFail: string; eyebrowAhead: string;
      passTitle: string; passBody: string;
      failTitle: string; failBody: string;
      aheadTitle: string; aheadBody: string;
    };
    // Plain-language explainers so each section is self-explanatory.
    explain: {
      altitudeHint: string; abiHint: string; routeHint: string; ceilingHint: string;
      abiHowTitle: string; abiHowBody: string;
      radarHint: string;
      familyIntro: string;
      familyPositionWhat: string; familyArchitectureWhat: string; familyCompoundingWhat: string;
      constraintsIntro: string; engineIntro: string;
    };
    // The v2 diagnostic suite: Route Studio, Ceiling v2, Shadow Match, Blueprint.
    v2: {
      studio: {
        title: string; intro: string;
        diagnosed: string; bestFit: string; fit: string; recNote: string;
        chosen: string; chosenMatch: string; chosenDiffers: string; changeRoute: string;
        activated: string; building: string; activatedWord: string; gatesOf: string;
        gate3: string; gate3Hint: string;
        cardTitle: string; killLabel: string; killNote: string; designRule: string;
        card: {
          objective: string; asset: string; relationship: string; model: string;
          proof: string; risk: string; milestone: string;
        };
      };
      ceiling: {
        title: string; intro: string;
        industry: string; industryPh: string; ambition: string; ambitionHint: string; ambitionExample: string;
        verdictPrompt: string;
        atlasTitle: string; pool: string; poolHint: string; chain: string; topLayer: string;
        leaders: string; exemplars: string;
        owned: string; ownedSub: string; access: string; accessHint: string;
        slice: string; sliceHint: string; multiple: string; multipleHint: string; ownedCeiling: string;
        conditional: string; conditionalSub: string; conditionalCeiling: string;
        gap: string; gapHint: string; missingPrefix: string; missingNone: string;
        verdict: string; ownV: string; ownBody: string; buildV: string; buildBody: string;
        repV: string; repBody: string; method: string;
      };
      shadows: {
        title: string; intro: string; nearestSuccess: string; nearestCaution: string;
        distance: string; alt: string; abi: string; route: string; seeAll: string;
        distanceExplain: string; distanceMax: string; clickHint: string;
        studyBusiness: string; studyDecisive: string; studyVerdict: string;
        studyScorecard: string; studyScorecardSolo: string; studyScorecardLegend: string; studyThisCompany: string; studyYou: string; studyClose: string;
      };
      blueprint: {
        title: string; intro: string;
        s1: string; s2: string; s3: string; s4: string; s5: string; s6: string;
        standAt: string; index: string; diagRoute: string; chosenRoute: string; status: string;
        inIndustry: string; topValue: string; leadersMax: string; youScore: string; and: string; gapHere: string;
        nearestShape: string; shapeSuccess: string; shapeCaution: string; shapeNote: string;
        ceilOwn: string; ceilCond: string; ceilGap: string; ceilVerdict: string;
        flagsBubble: string; flagsDecay: string; flagsRoute: string; clear: string; raised: string;
        kill: string; cadence: string;
      };
      roadmap: {
        title: string; intro: string; buildingRoute: string;
        questionsTitle: string; milestonesTitle: string;
        d90: string; d180: string; d365: string;
        killInForce: string; reviewNote: string;
      };
    };
  };
  consult: {
    eyebrow: string; title: string; sub: string;
    valueTitle: string; value1: string; value2: string; value3: string;
    formTitle: string; formSub: string;
    name: string; namePh: string; email: string; emailPh: string;
    phone: string; phonePh: string; company: string; companyPh: string;
    role: string; rolePh: string; website: string; websitePh: string;
    size: string; sizePick: string; size1: string; size2: string; size3: string; size4: string; size5: string;
    sessionType: string; typePick: string; typeLocator: string; typeRoute: string; typeFull: string; typeUnsure: string;
    timing: string; timingPick: string; timing1: string; timing2: string; timing3: string;
    objective: string; objectivePh: string; brief: string; briefPh: string;
    contextLabel: string; consent: string;
    submit: string; submitting: string;
    successTitle: string; successBody: string; successAgain: string;
    required: string; errorGeneric: string;
    // Reusable CTA band placed across the site.
    bandTitle: string; bandBody: string;
    // Footer "work with us" block.
    footerTitle: string; footerSub: string;
  };
  admin: {
    eyebrow: string; title: string; sub: string;
    tabDashboard: string; tabConsultations: string;
    loading: string; empty: string; denied: string; deniedSub: string;
    signInTitle: string; signInSub: string; signInCta: string;
    total: string; searchPh: string; allStatuses: string; refresh: string;
    statusNew: string; statusContacted: string; statusScheduled: string; statusClosed: string;
    colWhen: string; contact: string; companyCol: string; objectiveCol: string; briefCol: string;
    sourceCol: string; contextCol: string; statusCol: string;
    mailto: string;
  };
  // The exported PDF report — a branded marketing document.
  report: {
    title: string; tagline: string;
    preparedFor: string; forCompany: string;
    execSummary: string; snapshot: string; scorecard: string; scorecardSub: string;
    nearest: string; nearestSub: string;
    cta: string; ctaAction: string;
    lovePrefix: string; on: string; site: string;
    untitledCompany: string; anonymous: string; page: string;
  };
  lib: {
    toolLibrary: string; toolLibrarySub: string; caseLibrary: string; caseLibrarySub: string;
    trillionClub: string; watchlist: string; readFull: string; back: string;
    positioning12: string; analysis: string; disclaimer: string; bindingConstraints: string; theEngine: string;
    altitudeStat: string; routeStat: string; marketCapStat: string; revenueStat: string;
    // The Case Studies grid (the 90-company casebank) + its filters.
    caseStudies: string; caseStudiesSub: string; csSearch: string;
    csAll: string; csListedSuccess: string; csListedFailure: string; csVentureSuccess: string; csVentureFailure: string;
    csAllRoutes: string; csCompanies: string; csNoResults: string; csClear: string;
  };
  ebook: {
    title: string; subtitle: string; download: string; locked: string;
    chapterOf: string; minRead: string; unlockMsg: string; unlockButton: string;
    prev: string; next: string; restOfRoster: string; clickLevel: string;
  };
  dash: {
    account: string; title: string; newDiagnostic: string; loading: string;
    empty: string; startFirst: string; view: string; edit: string; delete: string;
    altitude: string; index: string;
  };
  auth: {
    join: string; welcome: string; verifyEyebrow: string;
    createTitle: string; signInTitle: string; verifyTitle: string; verifySub: string;
    fullName: string; namePlaceholder: string; email: string; phone: string; phonePlaceholder: string; password: string;
    sendCode: string; signIn: string; haveAccount: string; needAccount: string;
    codeLabel: string; codePlaceholder: string; verifyContinue: string; resend: string;
    oneMoment: string; verifying: string; demoNote: string; demoCodePrefix: string; codeSentPrefix: string;
    forgotLink: string; forgotTitle: string; forgotSub: string; sendResetLink: string;
    sendingReset: string; backToSignIn: string; resetSent: string;
    resetEyebrow: string; resetTitle: string; resetSub: string;
    newPassword: string; confirmPassword: string; updatePasswordCta: string; updatingPassword: string;
    passwordsNoMatch: string; passwordTooShort: string;
    resetDoneTitle: string; resetDoneSub: string; resetContinue: string;
    resetInvalidTitle: string; resetInvalidSub: string; resetRequestNew: string;
  };
  common: {
    demoBanner: string; footerTagline: string; footerAffiliation: string;
    footerConsult: string; footerNavHeading: string; footerContactHeading: string;
  };
}

export const I18N: Record<Lang, Strings> = {
  en: {
    dir: "ltr",
    brand: "ABtaker",
    navLibrary: "Library",
    navDiagnostic: "Diagnostic",
    navEbook: "E-Book",
    navDashboard: "My Diagnostics",
    navConsult: "Request a Consultation",
    signIn: "Sign in",
    signOut: "Sign out",
    startCta: "Start Diagnostic",
    eyebrow: "THE ALTITUDE DIAGNOSTIC SUITE",
    heroHeadline: "Winning your level isn’t the prize. Becoming the level everyone else competes on is.",
    heroSub: "Eight linked instruments that read your position from evidence, tell you plainly where you stand and why, and hand you the one decision that raises your altitude.",
    heroCta1: "Take the free Altitude Locator",
    heroCta2: "Explore the tool library",
    ui: {
      home: {
        pyramidTitle: "The Pyramid · Six Altitudes",
        lineLabel: "The $2.5T Line",
        lineText: "Amazon $2.64T · then a gap · TSMC $2.25T. Nothing else in strategy separates that sharply.",
        routeAvgA: "Route A avg", routeAvgB: "Route B avg", routeAvgC: "Route C avg",
        routesTitle: "Three routes to a trillion",
        routesSub: "Fifteen of the sixteen companies that crossed it did not start on the route they finished on.",
        routeAName: "ROUTE A · ORCHESTRATION", routeABody: "Climb the levels: product → hub → ecosystem → infrastructure. Persistent, ~12x revenue multiple.",
        routeBName: "ROUTE B · CONSTRAINT", routeBBody: "Own a scarce node at maximum control. Magnificent margins, but cyclical — re-earn it every decade.",
        routeCName: "ROUTE C · AGGREGATION", routeCBody: "Compound capital across businesses, own no layer. Durable, but multiple-capped at ~3x.",
        instrumentsTitle: "Eight instruments, worked in order",
        instrumentsSub: "Everything recalculates live as you answer — your Blueprint is the payoff.",
        attrsTitle: "The 12 attributes",
        attrsSub: "These twelve attributes are what ABtaker looks at to judge how strong a company really is. When you run a diagnostic, each one is rated from 0 (weak) to 5 (strong). They're organised into three groups — or \"families\" — explained just below. Here is what each attribute means, in plain terms.",
        attrsNote: "The three families: Position — where you stand in your market (counts for 40% of the score) · Architecture — how your business is built (33%) · Compounding — what keeps growing on its own over time (27%).",
        companiesTitle: "Ninety companies. Three routes.",
        companiesLink: "See all 90 case studies →",
        aboutEyebrow: "What is ABtaker",
        aboutHeadline: "A framework design system for the age of AI — where trillions are the new billions.",
        aboutP1: "The unit of ambition has changed. A decade ago the summit was a billion-dollar company; today sixteen companies have crossed a trillion, and the architecture that gets a business there has been quietly rewritten. ABtaker is the design system for that new terrain.",
        aboutP2: "We take the updated understanding of business architecture — altitude, control, the aperture that turns a product into a layer — and turn it into instruments any operator can use to read exactly where they stand and make the one move that raises them. Built for a fast-moving world, so your strategy keeps pace with it.",
        nameTitle: "Why the name ABtaker?",
        nameBody: "In an age where shipping a product is faster than ever, genuine and durable competitive advantage is harder than ever — and it no longer lives in the product. It lives in business-model engineering. To model a business that lasts, great founders and executives must master their value chain and the twelve attributes we have diagnosed inside the world's trillion-dollar companies. ABtaker is a play on A/B: don't just run the test — take it, make it yours, and turn it into the architecture that sustains your growth and builds the next billion-to-trillion company.",
        offersTitle: "What ABtaker gives you",
        offer1Title: "90 diagnosed case studies",
        offer1Body: "A casebank of ninety companies — listed and venture, triumphs and cautionary tales — each read against the framework: the business, the decisive moment, the verdict, and its 12-attribute scorecard.",
        offer2Title: "A free diagnostic suite",
        offer2Body: "The full eight-instrument Altitude Diagnostic Suite, free — built on our licensed framework, the Altitude Framework — so you can read exactly where you stand and what to do next.",
        offer3Title: "Become a licensed practitioner",
        offer3Body: "Train and get licensed to apply the Altitude Framework as a professional — to sharpen your own business, or to diagnose and advise others.",
        offer4Title: "Book a 1-on-1 consultation",
        offer4Body: "Work your diagnosis directly with a licensed Altitude consultant, and leave with the specific moves that raise your altitude.",
        academyTitle: "Join the ABtaker Academy",
        academyBody: "Join the waitlist to be among the first licensed to apply the ABtaker frameworks — with the full diagnostic suite, the book, and the tools to teach them inside your own organisation.",
        academyCta: "Join the ABtaker Academy waitlist →",
        academyNote: "Free to join · we verify every account before access.",
        ctaText: "Most leaders discover they are one level lower, and one decision closer, than they thought.",
        ctaButton: "Take the free Altitude Locator",
      },
      diag: {
        step1Label: "Step 1 of 2 · Altitude Locator", step2Label: "Step 2 of 2 · ALI Scorecard",
        step1Title: "WHERE are you?", step2Title: "HOW STRONG are you?",
        yourAltitude: "YOUR ALTITUDE", unlock: "Unlock the full Altitude Index →",
        backToLocator: "← Back to the Locator", seeDiagnosis: "See my full diagnosis →",
        yes: "Yes", no: "No",
        evidencePlaceholder: "Your evidence (required — if you can't fill it, the answer is No)",
        showGuidance: "Show guidance",
        saveThis: "Save this diagnostic", diagNamePlaceholder: "Diagnostic name", companyPlaceholder: "Company being assessed",
        save: "Save", saving: "Saving…",
        liveRead: "Live read", altitude: "Altitude", index: "Altitude Index",
      },
      results: {
        exportPdf: "Export as PDF", altitude: "ALTITUDE", indexLabel: "ALI (0-100)", route: "ROUTE", ceiling: "CEILING",
        positioning: "Your positioning", radar: "Radar", ladder: "Ladder", routeMap: "Route Map",
        familyDiagnosis: "Family diagnosis", bindingConstraints: "Binding constraints — fix these first", yourEngine: "Your engine — protect these",
        aimFor: "Aim for", fix: "Fix", operatingAt: "Operating at", retain: "Retain",
        ceilingTest: "Ceiling test", poolLabel: "Economic-profit pool ($B/yr)", shareLabel: "Envisioned market share you can defend (%)",
        multipleLabel: "Persistence multiple (route-suggested)",
        impliedCeiling: "Implied ceiling", matchedCases: "Matched case studies", priorities: "12-month priorities, in order", nextMove: "Your next move",
        control: "Control →", altitudeAxis: "↑ Altitude", you: "YOU",
        ctaTopEyebrow: "Turn this read into a route",
        ctaTopTitle: "Don't leave your route to chance",
        ctaTopBody: "A licensed Altitude Framework consultant works this diagnosis with you — closing your binding constraint, locking the right route, and building the move that raises your altitude.",
        ctaTopButton: "Request a Consultation →",
        ctaBottomEyebrow: "Your next altitude",
        ctaBottomTitle: "Ready to act on this diagnosis?",
        ctaBottomBody: "Book a strategy session with a licensed Altitude Framework consultant. We take your positioning, define your route, and build the 12-month plan that moves you to the next level.",
        ctaBottomButton: "Request a Consultation →",
        ctaBottomNote: "First session is a scoped working session — no obligation.",
        hub: {
          eyebrowPass: "The aperture · crossed",
          eyebrowFail: "The aperture · not yet earned",
          eyebrowAhead: "The aperture · your highest-value move",
          passTitle: "You've crossed the aperture most companies never reach.",
          passBody: "A genuine hub is the hinge of the whole framework — you've stopped being the value and become the layer value passes through. That is what earns Route A's ~12× persistence multiple, and why your ceiling sits where it does. Protect A5 and A7 like the asset they are.",
          failTitle: "This is the gate between a product and a trillion-dollar layer — and your evidence hasn't cleared it yet.",
          failBody: "You're positioned as a hub the numbers don't yet support: third parties aren't earning their own revenue through you at scale (A5 and A7 sit below the line). Until they do, your defensible ceiling is a Level 3 product, not a Level 4 layer. Closing A5 and A7 is the single highest-value move on this page.",
          aheadTitle: "Your next real inflection isn't more sales — it's the aperture.",
          aheadBody: "The move that changes your economics is turning your product into a layer others transact through: a hub. It is the gate to Level 4 and Route A's ~12× persistence multiple — and the hardest thing in strategy to fake, because it only counts when other companies' revenue would fall if you disappeared tomorrow.",
        },
        explain: {
          altitudeHint: "WHERE you sit on the six-level pyramid — the highest level your evidence can prove.",
          abiHint: "HOW STRONG you are at that level: a 0–100 score across the 12 attributes.",
          routeHint: "The path your position implies to the top — A, B, C, or none locked in yet.",
          ceilingHint: "What your position could realistically be worth at full potential.",
          abiHowTitle: "How your ALI is built",
          abiHowBody: "Your 12 attribute scores (each 0–5) roll up into three families, then into one 0–100 index — weighted Position 40%, Architecture 33%, Compounding 27%, because a defensible position is worth more than either engine alone. Tiers: Base Camp (under 30) · The Climb (30) · Contender (50) · Ascendant (70) · Summit (85+). Altitude tells you where you stand; the ALI tells you how strongly you hold it.",
          radarHint: "Hover any point to see its attribute and score. The further a point sits from the centre, the stronger that attribute.",
          familyIntro: "Your 12 attributes group into three families. Each family's average feeds the ALI, and the verdict below is set by that average — a strength at 4.0+, developing from 2.5, the binding drag below that. In a developing family, the single weakest attribute is named as where to start.",
          familyPositionWhat: "Position (A1–A4) — how defensible your place in the market is: bottleneck control, market pull, reach, capital.",
          familyArchitectureWhat: "Architecture (A5–A8) — whether you're a layer others build on: hub machinery, distribution, ecosystem, account depth.",
          familyCompoundingWhat: "Compounding (A9–A12) — whether advantage grows on its own: recurring economics, learning loops, adjacency, narrative.",
          constraintsIntro: "Your three lowest-scoring attributes — the ceiling on everything else until they move. \"Aim for\" is what a 5/5 looks like; \"Fix\" is the move that gets you there.",
          engineIntro: "Your three highest-scoring attributes — the strengths carrying you today. Protecting these usually returns more than chasing a new one, because losing a real strength costs more than adding an average one.",
        },
        v2: {
          studio: {
            title: "Route Studio",
            intro: "Three states, kept deliberately separate: the route your evidence proves, the route you choose to build, and whether you've activated it. Most companies start with none proven — that is normal, and it is what the choice exists for.",
            diagnosed: "Diagnosed — the route your evidence supports today",
            bestFit: "Best fit from evidence",
            fit: "Fit scores",
            recNote: "A recommendation, not a verdict — you may choose differently, with reasons.",
            chosen: "Chosen — the route you commit to build",
            chosenMatch: "Your choice matches the best-fit route from your own evidence.",
            chosenDiffers: "You've chosen a route your evidence doesn't yet rank first — a legitimate bet, made with reasons.",
            changeRoute: "Change chosen route",
            activated: "Activated — has your chosen route passed its evidence gates?",
            building: "BUILDING",
            activatedWord: "ACTIVATED",
            gatesOf: "of 3 gates",
            gate3: "A named third party earns real revenue through the layer",
            gate3Hint: "The only gate you attest to — the other two are read from your scorecard and altitude.",
            cardTitle: "Your route strategy card",
            killLabel: "Kill criterion",
            killNote: "The choice is a commitment with a stop rule, not a label. Review it quarterly.",
            designRule: "The chosen route never changes your scores, your index, or your diagnosed route. It appears everywhere with its status attached — so aspiration can never impersonate evidence. Presenting a chosen route as a diagnosed one is, in this framework's language, exactly what WeWork and Nikola did.",
            card: {
              objective: "Strategic objective", asset: "Core asset", relationship: "Primary relationship",
              model: "Economic model", proof: "Main proof", risk: "Main risk", milestone: "First milestone",
            },
          },
          ceiling: {
            title: "Ceiling Test — is the mountain tall enough?",
            intro: "Pick your industry; every other number derives from your scores, your altitude and your chosen route. Two ceilings: what you OWN today, and what your chosen route would UNLOCK.",
            industry: "Your industry", industryPh: "Select your industry…",
            ambition: "Your ambition — target annual revenue ($M)",
            ambitionHint: "The verdict is computed against this — the framework's $1T threshold, generalised to your own ambition.",
            ambitionExample: "Enter your target annual revenue in millions of dollars. For example: a $1 billion target is 1000 · $500 million is 500 · $10 billion is 10000.",
            verdictPrompt: "Enter your ambition above to see the verdict against it.",
            atlasTitle: "What the Atlas says about your industry",
            pool: "Economic-profit pool", poolHint: "The prize pool: profit above the cost of capital, per year, across the industry.",
            chain: "Value chain", topLayer: "Where top value sits", leaders: "What the leaders max", exemplars: "Who sits there today",
            owned: "Ceiling 1 · What you OWN today", ownedSub: "Current architecture, no change.",
            access: "Pool access from your altitude", accessHint: "How much of the industry pool is addressable from your altitude — a product company cannot toll flows it never touches; access expands only by climbing.",
            slice: "Your defensible slice", sliceHint: "Derived from your scorecard — the share of an addressable pool your position could capture and defend. Above ~50% invites a regulatory remedy.",
            multiple: "Durability multiple", multipleHint: "What the market pays per dollar of durable profit: ~25× orchestration, ~15× constraint, ~12× aggregation, ~8× pre-route product economics.",
            ownedCeiling: "Ceiling you own",
            conditional: "Ceiling 2 · What your chosen route would UNLOCK", conditionalSub: "Conditional — you do not own this until the gates pass.",
            conditionalCeiling: "Conditional ceiling",
            gap: "The route gap", gapHint: "The distance between your two ceilings is the value of building the route — transferred to you by evidence, never by narrative.",
            missingPrefix: "Missing evidence:", missingNone: "all gates already pass.",
            verdict: "The verdict, against your ambition",
            ownV: "OWN IT", ownBody: "Your current architecture already reaches your ambition — the constraint is execution, not the route. Run it well.",
            buildV: "BUILD", buildBody: "Your current architecture cannot reach your ambition, but your chosen route can. The constraint is neither execution nor market size — it is BUILDING THE ROUTE. Every resource that does not serve the activation gates is misallocated.",
            repV: "REPOSITION", repBody: "Even your activated route cannot reach this ambition in this industry — the pool itself is the limit. Re-scope the ambition, or pick a larger pool.",
            method: "Method: economic profit only (returns above the cost of capital), never revenue or TAM. Access is the share of the pool addressable from each altitude; your slice derives from Bottleneck control, Ecosystem compounding and Account depth; multiples price durability by route. Every number can answer: where did this come from?",
          },
          shadows: {
            title: "Shadow Match — your nearest shapes",
            intro: "Your closest shapes in the 90-company casebank, by distance across the twelve attributes. Shape is not destiny — it is the outside view.",
            nearestSuccess: "Nearest success — study how it built and defends the layer",
            nearestCaution: "Nearest cautionary tale — the error your shape is prone to",
            distance: "distance", alt: "Altitude", abi: "ALI", route: "Route",
            seeAll: "See the full casebank →",
            distanceExplain: "Distance is the total gap across all twelve of your 0–5 scores — add up how far each attribute differs. 0 means an identical shape; 60 is the opposite. The lower the number, the more your scorecards rhyme.",
            distanceMax: "of 60",
            clickHint: "Click to read the full case study",
            studyBusiness: "The business",
            studyDecisive: "The decisive moment",
            studyVerdict: "Framework verdict",
            studyScorecard: "The 12-attribute scorecard vs yours",
            studyScorecardSolo: "The 12-attribute scorecard",
            studyScorecardLegend: "The 12 attributes, in three families (Position, Architecture, Compounding), each rated 0 (weak) to 5 (strong). Hover any row to see what it means.",
            studyThisCompany: "This company",
            studyYou: "You",
            studyClose: "Close",
          },
          blueprint: {
            title: "Your Blueprint",
            intro: "Everything the suite knows, assembled into a strategy you can read aloud to a board. Every line recalculates as your answers change.",
            s1: "1 · Where you stand", s2: "2 · Your industry, read from the Atlas", s3: "3 · Your shadows",
            s4: "4 · The ceiling and the gap", s5: "5 · Your next three moves (weakest attributes, route-aware)", s6: "6 · Standing flags & cadence",
            standAt: "You stand at", index: "with an index of", diagRoute: "Diagnosed route", chosenRoute: "Chosen route", status: "status",
            inIndustry: "In", topValue: ", top value sits at", leadersMax: "The highest-valued companies max", youScore: "You score", and: "and",
            gapHere: "— the gap between you and the top of your industry is, in attribute terms, exactly here. These two belong at the top of the roadmap.",
            nearestShape: "Your nearest shape is", shapeSuccess: "Your nearest shape is itself a success — study how it built and defends the layer, because your scores rhyme with its early architecture.", shapeCaution: "Your nearest shape is a cautionary tale — the error it made is the one your shape is most prone to.", shapeNote: "Shape is not destiny; it is the outside view.",
            ceilOwn: "Ceiling you own today", ceilCond: "Conditional ceiling if the route activates", ceilGap: "route gap you do not own until the gates pass", ceilVerdict: "Verdict against your ambition",
            flagsBubble: "Bubble", flagsDecay: "Decay", flagsRoute: "Route stall", clear: "clear", raised: "raised",
            kill: "Kill criterion", cadence: "Re-run this suite quarterly: score first, discuss second, and let the flags argue back.",
          },
          roadmap: {
            title: "Route Roadmap",
            intro: "The build questions change with the route you chose in the Route Studio. Answer them with evidence and dates — an aperture that costs nothing has not been found yet.",
            buildingRoute: "Building Route",
            questionsTitle: "The seven build questions",
            milestonesTitle: "Dated milestones — the preregistration made operational",
            d90: "90-day milestone",
            d180: "180-day milestone",
            d365: "365-day activation test",
            killInForce: "Kill criterion in force",
            reviewNote: "Review quarterly, beside the decay monitor.",
          },
        },
      },
      report: {
        title: "Altitude Diagnostic Report",
        tagline: "The Altitude Diagnostics Suite from abtaker.com",
        preparedFor: "Prepared for",
        forCompany: "For",
        execSummary: "The diagnosis",
        snapshot: "Your snapshot",
        scorecard: "The 12-attribute scorecard",
        scorecardSub: "Twelve attributes in three families, each scored 0 (weak) to 5 (strong).",
        nearest: "Companies you are shaped like",
        nearestSub: "The nearest diagnosed companies to your current architecture.",
        cta: "Request your consultation with an Altitude Framework Professional via abtaker.com to begin your business-engineer ascent.",
        ctaAction: "Request your consultation → abtaker.com",
        lovePrefix: "Diagnosed with strategic love for",
        on: "on",
        site: "abtaker.com",
        untitledCompany: "your company",
        anonymous: "—",
        page: "Page",
      },
      lib: {
        toolLibrary: "Tool library", toolLibrarySub: "Five instruments, diagnose → insight → roadmap.",
        caseLibrary: "Case study library",
        caseLibrarySub: "Every profile below runs the same instruments as your own diagnostic — Altitude, the 12-attribute scorecard, Route & Control, and gap analysis — applied to real companies, from the trillion club to the businesses on watch to join it.",
        trillionClub: "The Trillion Club", watchlist: "The Watchlist — Ascending Now", readFull: "Read full case study →",
        back: "← Back to case study library", positioning12: "The 12-attribute positioning", analysis: "Analysis",
        disclaimer: "Financials and scores are indicative estimates for illustration, in keeping with the framework's own standard of expert judgement pending measured verification.",
        bindingConstraints: "Binding constraints", theEngine: "The engine",
        altitudeStat: "ALTITUDE", routeStat: "ROUTE", marketCapStat: "EST. MARKET CAP", revenueStat: "EST. REVENUE",
        caseStudies: "Case Studies",
        caseStudiesSub: "Ninety companies diagnosed to case standard against the framework — listed and venture, successes and cautionary tales. Filter by outcome or route, or search by name, and open any one for the full read: the business, the decisive moment, the framework verdict, and its 12-attribute scorecard.",
        csSearch: "Search by company name…",
        csAll: "All", csListedSuccess: "Listed successes", csListedFailure: "Listed failures",
        csVentureSuccess: "Venture successes", csVentureFailure: "Venture failures",
        csAllRoutes: "All routes", csCompanies: "companies", csNoResults: "No companies match these filters.", csClear: "Clear filters",
      },
      ebook: {
        title: "ABtaker", subtitle: "The Altitude Advantage — Mini-Book", download: "⬇ Download full e-book (PDF)", locked: "🔒 Locked",
        chapterOf: "Chapter", minRead: "min read",
        unlockMsg: "This chapter unlocks with a free account.", unlockButton: "Unlock the full e-book",
        prev: "Previous", next: "Next", restOfRoster: "The rest of the roster, briefly", clickLevel: "Click a level to read its definition.",
      },
      dash: {
        account: "Your account", title: "My diagnostics", newDiagnostic: "+ New diagnostic", loading: "Loading…",
        empty: "You haven't saved any diagnostics yet.", startFirst: "Start your first one →",
        view: "View", edit: "Edit", delete: "Delete", altitude: "Altitude", index: "ALI",
      },
      auth: {
        join: "Join ABtaker", welcome: "Welcome back", verifyEyebrow: "Verify your account",
        createTitle: "Create your account and join the mission", signInTitle: "Sign in to continue",
        verifyTitle: "Enter your verification code",
        verifySub: "We need to confirm it's really you before granting full access to the diagnostic suite and the book.",
        fullName: "Full name", namePlaceholder: "Your name", email: "Email", phone: "Phone number", phonePlaceholder: "+966 5X XXX XXXX", password: "Password",
        sendCode: "Send verification code", signIn: "Sign in",
        haveAccount: "Already have an account? Sign in", needAccount: "Need an account? Sign up",
        codeLabel: "6-digit code", codePlaceholder: "123456", verifyContinue: "Verify & continue", resend: "Didn't get it? Resend code",
        oneMoment: "One moment…", verifying: "Verifying…",
        demoNote: "Demo mode: this account is stored only in your browser, and the code is shown on screen.",
        demoCodePrefix: "Demo mode — your verification code is", codeSentPrefix: "We sent a 6-digit code to",
        forgotLink: "Forgot your password?",
        forgotTitle: "Forgot your password and 100 others?",
        forgotSub: "This happens to the best of us — even the ones building trillion-dollar companies. Enter your email and we'll send you a reset link.",
        sendResetLink: "Send reset link", sendingReset: "Sending…", backToSignIn: "← Back to sign in",
        resetSent: "If an account exists for that email, we've sent a reset link. Check your inbox (and your spam folder).",
        resetEyebrow: "Reset password", resetTitle: "Choose a new password",
        resetSub: "You're one click from getting back on your trajectory. Pick a new password below.",
        newPassword: "New password", confirmPassword: "Confirm new password",
        updatePasswordCta: "Update password", updatingPassword: "Updating…",
        passwordsNoMatch: "Those passwords don't match.", passwordTooShort: "Use at least 8 characters.",
        resetDoneTitle: "Password updated", resetDoneSub: "You're all set — you can continue to your dashboard.",
        resetContinue: "Continue",
        resetInvalidTitle: "This link is invalid or has expired",
        resetInvalidSub: "Password reset links expire after a short time and work only once. Request a fresh one and we'll send it right over.",
        resetRequestNew: "Request a new link",
      },
      consult: {
        eyebrow: "Altitude Framework Consulting",
        title: "Work with a licensed Altitude consultant",
        sub: "The diagnostic tells you where you stand. A consultant gets you to the next level — closing your binding constraint, defining your route, and building the plan that raises your altitude.",
        valueTitle: "What a session gives you",
        value1: "A clear read of your current altitude, route, and the one constraint holding you down.",
        value2: "A defined route — A, B, or C — with the specific moves that fit your position.",
        value3: "A prioritised 12-month plan your team can act on the next morning.",
        formTitle: "Request a working session",
        formSub: "Tell us about your company and what you want out of the session. We'll reply within two business days to schedule.",
        name: "Full name", namePh: "Your name",
        email: "Work email", emailPh: "you@company.com",
        phone: "Phone / WhatsApp", phonePh: "+966 5X XXX XXXX",
        company: "Company", companyPh: "Company name",
        role: "Your role", rolePh: "e.g. Founder, Head of Strategy",
        website: "Company website", websitePh: "company.com (optional)",
        size: "Company size", sizePick: "Select…",
        size1: "1–10", size2: "11–50", size3: "51–200", size4: "201–1,000", size5: "1,000+",
        sessionType: "Session focus", typePick: "Select…",
        typeLocator: "Altitude & positioning review", typeRoute: "Route definition (A / B / C)",
        typeFull: "Full strategy diagnostic", typeUnsure: "Not sure yet — advise me",
        timing: "Timeline", timingPick: "Select…",
        timing1: "As soon as possible", timing2: "Within the next month", timing3: "Exploring for now",
        objective: "What do you want from this session?", objectivePh: "The decision, problem, or goal you want to work on — e.g. \"We're at a component level and need to define which route gets us to the next altitude.\"",
        brief: "Brief about your company", briefPh: "What you do, your market, roughly your size/stage, and any current strategy context that helps us prepare.",
        contextLabel: "Attached from your diagnostic",
        consent: "I agree to be contacted about my request.",
        submit: "Request my session", submitting: "Sending…",
        successTitle: "Request received",
        successBody: "Thank you — your request is in. An Altitude Framework consultant will reach out within two business days to schedule your session.",
        successAgain: "Send another request",
        required: "Please fill in the required fields.",
        errorGeneric: "Something went wrong sending your request. Please try again.",
        bandTitle: "Ready to raise your altitude?",
        bandBody: "Work with a licensed Altitude Framework consultant to define your route and build your next move.",
        footerTitle: "Book a strategy session",
        footerSub: "Work with a licensed Altitude consultant to define your route and next move.",
      },
      admin: {
        eyebrow: "ABtaker admin",
        title: "Admin",
        sub: "Performance, engagement, and consultation requests across abtaker.com.",
        tabDashboard: "Dashboard",
        tabConsultations: "Consultations",
        loading: "Loading requests…",
        empty: "No consultation requests yet.",
        denied: "Admins only",
        deniedSub: "You're signed in, but this account isn't an ABtaker administrator. The consultation inbox is restricted to admin accounts.",
        signInTitle: "Sign in to view the inbox",
        signInSub: "The consultation inbox is for ABtaker administrators. Sign in with your admin account to continue.",
        signInCta: "Sign in",
        total: "requests",
        searchPh: "Search name, company, email…",
        allStatuses: "All statuses", refresh: "Refresh",
        statusNew: "New", statusContacted: "Contacted", statusScheduled: "Scheduled", statusClosed: "Closed",
        colWhen: "When", contact: "Contact", companyCol: "Company", objectiveCol: "Objective", briefCol: "Brief",
        sourceCol: "Source", contextCol: "Diagnostic context", statusCol: "Status",
        mailto: "Email",
      },
      common: {
        demoBanner: "Demo mode — accounts & saved diagnostics live only in this browser. Connect Supabase to go live.",
        footerTagline: "The Altitude Diagnostic Suite",
        footerAffiliation: "A Falak Holding Product · Saudi Arabia",
        footerConsult: "Consulting",
        footerNavHeading: "Explore",
        footerContactHeading: "Work with us",
      },
    },
  },

  ar: {
    dir: "rtl",
    brand: "ABtaker",
    navLibrary: "المكتبة",
    navDiagnostic: "التشخيص",
    navEbook: "الكتاب",
    navDashboard: "تشخيصاتي",
    navConsult: "اطلب استشارة",
    signIn: "تسجيل الدخول",
    signOut: "تسجيل الخروج",
    startCta: "ابدأ التشخيص",
    eyebrow: "مجموعة تشخيص الارتفاع",
    heroHeadline: "الفوز بمستواك ليس الجائزة. أن تصبح المستوى الذي يتنافس عليه الجميع هو الجائزة.",
    heroSub: "ثماني أدوات مترابطة تقرأ موقعك من الأدلة، وتخبرك بوضوح أين تقف ولماذا، وتمنحك القرار الوحيد الذي يرفع ارتفاعك.",
    heroCta1: "ابدأ محدّد الارتفاع مجانًا",
    heroCta2: "استكشف مكتبة الأدوات",
    ui: {
      home: {
        pyramidTitle: "الهرم · الارتفاعات الستة",
        lineLabel: "خط الـ 2.5 تريليون",
        lineText: "Amazon بـ 2.64 تريليون دولار · ثم فجوة · TSMC بـ 2.25 تريليون. لا شيء آخر في الاستراتيجية يفصل بهذه الحدّة.",
        routeAvgA: "متوسط المسار أ", routeAvgB: "متوسط المسار ب", routeAvgC: "متوسط المسار ج",
        routesTitle: "ثلاثة مسارات نحو التريليون",
        routesSub: "خمس عشرة من الشركات الست عشرة التي تجاوزته لم تبدأ على المسار الذي انتهت إليه.",
        routeAName: "المسار أ · التنسيق", routeABody: "اصعد المستويات: منتج ← مركز ← منظومة ← بنية تحتية. مستمرّ، بمُضاعف إيرادات نحو 12×.",
        routeBName: "المسار ب · التحكّم بالعُقدة", routeBBody: "امتلك عُقدة نادرة بأقصى تحكّم. هوامش رائعة، لكنها دوريّة — تُكتسب من جديد كل عقد.",
        routeCName: "المسار ج · التجميع", routeCBody: "راكِم رأس المال عبر الأعمال دون امتلاك أي طبقة. متين، لكن مُضاعفه مُقيَّد عند نحو 3×.",
        instrumentsTitle: "ثماني أدوات، تُستخدم بالترتيب",
        instrumentsSub: "كل شيء يُعاد حسابه فورًا وأنت تجيب — ومخطّطك هو المكافأة.",
        attrsTitle: "السمات الاثنتا عشرة",
        attrsSub: "هذه السمات الاثنتا عشرة هي ما ينظر إليه ABtaker ليحكم على مدى قوة الشركة فعلًا. حين تُجري تشخيصًا، تُقيَّم كلٌّ منها من 0 (ضعيف) إلى 5 (قوي). وهي منظَّمة في ثلاث مجموعات — أو «عائلات» — موضّحة أدناه. وفيما يلي معنى كل سمة بعباراتٍ بسيطة.",
        attrsNote: "العائلات الثلاث: الموقع — أين تقف في سوقك (يمثّل 40% من الدرجة) · البنية — كيف بُني عملك (33%) · المُراكمة — ما يستمر في النمو من تلقاء نفسه مع الوقت (27%).",
        companiesTitle: "تسعون شركة. ثلاثة مسارات.",
        companiesLink: "اطّلع على دراسات الحالة التسعين ←",
        aboutEyebrow: "ما هو ABtaker",
        aboutHeadline: "نظام تصميم أُطُر لعصر الذكاء الاصطناعي — حيث صارت التريليونات هي المليارات الجديدة.",
        aboutP1: "لقد تغيّرت وحدة الطموح. قبل عقد كانت القمّة شركة بمليار دولار؛ أمّا اليوم فقد تجاوزت ست عشرة شركة حاجز التريليون، وأُعيدت كتابة البنية التي تُوصل الأعمال إلى هناك بهدوء. وABtaker هو نظام التصميم لهذه التضاريس الجديدة.",
        aboutP2: "نأخذ الفهم المُحدَّث لبنية الأعمال — الارتفاع، والتحكّم، و«الفتحة» التي تحوّل المنتج إلى طبقة — ونحوّله إلى أدوات يستطيع أي قائد استخدامها ليقرأ موقعه بدقّة ويتّخذ الخطوة الوحيدة التي ترفعه. مصمَّم لعالمٍ سريع الإيقاع، كي تواكب استراتيجيتك سرعته.",
        nameTitle: "لماذا سمّيناه ABtaker؟",
        nameBody: "في عصرٍ صار فيه إطلاق المنتج أسرع من أي وقت، صارت الميزة التنافسية الحقيقية والمُستدامة أصعب من أي وقت — ولم تعد تكمن في المنتج، بل في هندسة نموذج العمل. ولكي يُصمّم القادةُ والمؤسسون البارعون أعمالًا تدوم، عليهم إتقان سلسلة قيمتهم والسمات الاثنتي عشرة التي شخّصناها داخل شركات التريليون في العالم. وABtaker تلاعبٌ على A/B: لا تكتفِ بإجراء الاختبار — بل خُذه، واجعله لك، وحوّله إلى البنية التي تُديم نموّك وتبني الشركة التالية من المليار إلى التريليون.",
        offersTitle: "ما الذي يمنحك إياه ABtaker",
        offer1Title: "٩٠ دراسة حالة مُشخَّصة",
        offer1Body: "مكتبة حالاتٍ من تسعين شركة — مُدرَجة ومغامِرة، انتصاراتٍ وحالاتٍ تحذيريّة — كلٌّ منها مقروءةٌ مقابل الإطار: النشاط، واللحظة الحاسمة، والحُكم، وبطاقة سماتها الاثنتَي عشرة.",
        offer2Title: "أداة تشخيص مجّانية",
        offer2Body: "مجموعة تشخيص الارتفاع كاملةً بأدواتها الثماني، مجّانًا — مبنيّةً على إطارنا المُرخَّص، إطار الارتفاع — لتقرأ بالضبط أين تقف وما خطوتك التالية.",
        offer3Title: "كُن ممارسًا مُرخَّصًا",
        offer3Body: "تدرّب واحصل على ترخيصٍ لتطبيق إطار الارتفاع باحترافية — لتطوير عملك، أو لتشخيص الآخرين وإرشادهم.",
        offer4Title: "احجز استشارةً فرديّة",
        offer4Body: "اعمل على تشخيصك مباشرةً مع مستشار ارتفاعٍ مُرخَّص، واخرج بالخطوات المحدّدة التي ترفع ارتفاعك.",
        academyTitle: "انضمّ إلى أكاديمية ABtaker",
        academyBody: "انضمّ إلى قائمة الانتظار لتكون من أوائل المرخَّص لهم بتطبيق أُطُر ABtaker — مع مجموعة التشخيص الكاملة، والكتاب، وأدوات تدريسها داخل مؤسستك.",
        academyCta: "انضمّ إلى قائمة انتظار أكاديمية ABtaker ←",
        academyNote: "الانضمام مجاني · نتحقّق من كل حساب قبل منح الوصول.",
        ctaText: "يكتشف معظم القادة أنهم أدنى بمستوى واحد، وأقرب بقرار واحد، ممّا كانوا يظنّون.",
        ctaButton: "ابدأ محدّد الارتفاع مجانًا",
      },
      diag: {
        step1Label: "الخطوة 1 من 2 · محدّد الارتفاع", step2Label: "الخطوة 2 من 2 · بطاقة تقييم ALI",
        step1Title: "أين تقف؟", step2Title: "ما مدى قوّتك؟",
        yourAltitude: "ارتفاعك", unlock: "افتح مؤشّر الارتفاع الكامل ←",
        backToLocator: "→ العودة إلى المحدّد", seeDiagnosis: "شاهد تشخيصي الكامل ←",
        yes: "نعم", no: "لا",
        evidencePlaceholder: "دليلك (مطلوب — إن لم تستطع تعبئته، فالإجابة لا)",
        showGuidance: "عرض الإرشاد",
        saveThis: "احفظ هذا التشخيص", diagNamePlaceholder: "اسم التشخيص", companyPlaceholder: "الشركة قيد التقييم",
        save: "حفظ", saving: "جارٍ الحفظ…",
        liveRead: "القراءة الحيّة", altitude: "الارتفاع", index: "مؤشّر الارتفاع",
      },
      results: {
        exportPdf: "تصدير PDF", altitude: "الارتفاع", indexLabel: "ALI (0-100)", route: "المسار", ceiling: "السقف",
        positioning: "موقعك", radar: "الرادار", ladder: "السلّم", routeMap: "خريطة المسار",
        familyDiagnosis: "تشخيص العائلات", bindingConstraints: "القيود المُلزِمة — أصلِحها أولًا", yourEngine: "محرّكك — احمِ هذه",
        aimFor: "استهدِف", fix: "الإصلاح", operatingAt: "يعمل عند", retain: "حافِظ",
        ceilingTest: "اختبار السقف", poolLabel: "وعاء الربح الاقتصادي (مليار $/سنة)", shareLabel: "الحصّة السوقية التي يمكنك الدفاع عنها (%)",
        multipleLabel: "مُضاعف الاستمرارية (المقترَح للمسار)",
        impliedCeiling: "السقف الضمني", matchedCases: "دراسات حالة مطابِقة", priorities: "أولويات 12 شهرًا، بالترتيب", nextMove: "خطوتك التالية",
        control: "التحكّم ←", altitudeAxis: "↑ الارتفاع", you: "أنت",
        ctaTopEyebrow: "حوّل هذه القراءة إلى مسار",
        ctaTopTitle: "لا تترك مسارك للصدفة",
        ctaTopBody: "يعمل مستشار مرخَّص في إطار الارتفاع على هذا التشخيص معك — يعالج قيدك المُلزِم، ويثبّت المسار الصحيح، ويبني الخطوة التي ترفع ارتفاعك.",
        ctaTopButton: "اطلب استشارة ←",
        ctaBottomEyebrow: "ارتفاعك التالي",
        ctaBottomTitle: "جاهز للعمل على هذا التشخيص؟",
        ctaBottomBody: "احجز جلسة استراتيجية مع مستشار مرخَّص في إطار الارتفاع. نأخذ موقعك، ونحدّد مسارك، ونبني خطة الاثني عشر شهرًا التي تنقلك إلى المستوى التالي.",
        ctaBottomButton: "اطلب استشارة ←",
        ctaBottomNote: "الجلسة الأولى جلسة عمل محدّدة النطاق — دون التزام.",
        hub: {
          eyebrowPass: "الفتحة · تم عبورها",
          eyebrowFail: "الفتحة · لم تُكتسب بعد",
          eyebrowAhead: "الفتحة · خطوتك الأعلى قيمة",
          passTitle: "لقد عبرت «الفتحة» التي لا تبلغها معظم الشركات.",
          passBody: "المركز الحقيقي هو محور الإطار كلّه — لم تعد أنت القيمة، بل صرت الطبقة التي تمرّ القيمة عبرها. هذا ما يكسب مُضاعف الاستمرارية لمسار أ (نحو 12×)، وهو ما يضع سقفك حيث هو. احمِ A5 و A7 كأصلٍ ثمين.",
          failTitle: "هذه هي البوّابة بين المنتج وطبقةٍ بقيمة التريليونات — وأدلّتك لم تجتزها بعد.",
          failBody: "أنت موضوعٌ كمركز لا تدعمه الأرقام بعد: الأطراف الثالثة لا تكسب إيراداتها الخاصة عبرك بحجمٍ كافٍ (A5 و A7 دون الخط). وحتى يحدث ذلك، فسقفك القابل للدفاع هو منتج عند المستوى 3، لا طبقة عند المستوى 4. ومعالجة A5 و A7 هي الخطوة الأعلى قيمة في هذه الصفحة.",
          aheadTitle: "انعطافتك الحقيقية القادمة ليست مزيدًا من المبيعات — بل «الفتحة».",
          aheadBody: "الخطوة التي تغيّر اقتصادياتك هي تحويل منتجك إلى طبقةٍ يتعامل الآخرون عبرها: مركز. إنها البوّابة إلى المستوى 4 ومُضاعف الاستمرارية لمسار أ (نحو 12×) — وأصعب ما يُزيَّف في الاستراتيجية، لأنها لا تُحتسب إلا حين تنهار إيرادات شركاتٍ أخرى لو اختفيت غدًا.",
        },
        explain: {
          altitudeHint: "أين تقف على هرم المستويات الستة — أعلى مستوى تستطيع أدلّتك إثباته.",
          abiHint: "ما مدى قوّتك عند ذلك المستوى: درجة من 0 إلى 100 عبر السمات الاثنتي عشرة.",
          routeHint: "المسار الذي يشير إليه موقعك نحو القمّة — أ أو ب أو ج، أو لا شيء بعد.",
          ceilingHint: "القيمة التي يمكن لموقعك أن يبلغها واقعيًا عند كامل إمكاناته.",
          abiHowTitle: "كيف يُبنى مؤشّر ALI",
          abiHowBody: "تتجمّع درجات سماتك الاثنتي عشرة (كلٌّ من 0 إلى 5) في ثلاث عائلات، ثم في مؤشّرٍ واحد من 0 إلى 100 — بأوزان: الموقع 40٪، البنية 33٪، التراكم 27٪، لأن الموقع القابل للدفاع أثمن من أي محرّك بمفرده. الفئات: المخيّم الأساسي (دون 30) · الصعود (30) · المنافِس (50) · الصاعد (70) · القمّة (85+). الارتفاع يخبرك أين تقف؛ ومؤشّر ALI يخبرك بمدى تمسّكك بموقعك.",
          radarHint: "مرّر المؤشّر على أي نقطة لرؤية سمتها ودرجتها. كلّما ابتعدت النقطة عن المركز كانت تلك السمة أقوى.",
          familyIntro: "تنتظم سماتك الاثنتا عشرة في ثلاث عائلات. متوسّط كل عائلة يغذّي مؤشّر ALI، والحُكم أدناه يُحدَّد بذلك المتوسّط — قوّة عند 4.0+، قيد التطوّر من 2.5، وقيدٌ مُلزِم دون ذلك. وفي العائلة قيد التطوّر، تُسمّى السمة الأضعف كنقطة البداية.",
          familyPositionWhat: "الموقع (A1–A4) — مدى قابلية موقعك في السوق للدفاع: التحكّم بالعُقدة، جذب السوق، الانتشار، رأس المال.",
          familyArchitectureWhat: "البنية (A5–A8) — هل أنت طبقةٌ يبني عليها الآخرون: آليّة المركز، التوزيع، المنظومة، عمق الحساب.",
          familyCompoundingWhat: "التراكم (A9–A12) — هل تنمو الميزة من تلقاء نفسها: الاقتصاد المتكرّر، حلقات التعلّم، التوسّع الجانبي، السردية.",
          constraintsIntro: "سماتك الثلاث الأدنى درجةً — وهي سقف كل ما عداها حتى تتحرّك. «استهدِف» يصف ما تبدو عليه الـ 5/5؛ و«الإصلاح» هو الخطوة التي توصلك إليها.",
          engineIntro: "سماتك الثلاث الأعلى درجةً — وهي القوى التي تحملك اليوم. حمايتها غالبًا تعود بأكثر من مطاردة سمة جديدة، لأن خسارة قوّةٍ حقيقية أغلى من إضافة سمةٍ متوسّطة.",
        },
        v2: {
          studio: {
            title: "استوديو المسار",
            intro: "ثلاث حالاتٍ نفصل بينها عمدًا: المسار الذي تُثبِته أدلّتك، والمسار الذي تختار بناءه، وما إذا كنت قد فعّلته. أغلب الشركات تبدأ دون أيّ مسارٍ مُثبَت — وهذا طبيعيّ، وهو ما وُجِد الاختيار من أجله.",
            diagnosed: "المُشخَّص — المسار الذي تدعمه أدلّتك اليوم",
            bestFit: "الأنسب حسب الأدلّة",
            fit: "درجات الملاءمة",
            recNote: "توصيةٌ لا حُكم — يمكنك أن تختار غير ذلك، مع أسباب.",
            chosen: "المختار — المسار الذي تلتزم ببنائه",
            chosenMatch: "اختيارك يطابق المسار الأنسب المستمدّ من أدلّتك.",
            chosenDiffers: "اخترت مسارًا لا تُرتّبه أدلّتك أوّلًا بعد — رهانٌ مشروع، يُتّخذ بأسباب.",
            changeRoute: "غيّر المسار المختار",
            activated: "المُفعَّل — هل اجتاز مسارك المختار بوّابات الأدلّة؟",
            building: "قيد البناء",
            activatedWord: "مُفعَّل",
            gatesOf: "من ٣ بوّابات",
            gate3: "طرفٌ ثالثٌ مُسمّى يكسب إيرادًا حقيقيًّا من خلال الطبقة",
            gate3Hint: "البوّابة الوحيدة التي تُقرّها بنفسك — تُقرأ الأُخرَيان من بطاقة درجاتك وارتفاعك.",
            cardTitle: "بطاقة استراتيجيّة مسارك",
            killLabel: "معيار الإيقاف",
            killNote: "الاختيار التزامٌ بقاعدة توقّف، لا تسمية. راجِعه فصليًّا.",
            designRule: "المسار المختار لا يُغيّر درجاتك ولا مؤشّرك ولا مسارك المُشخَّص. يظهر في كلّ مكانٍ وحالته مرفقةٌ به — كي لا ينتحل الطموحُ صفةَ الدليل. تقديم المسار المختار على أنّه مُشخَّص هو، بلغة الحالات الثلاث، ما فعلته WeWork و Nikola تحديدًا.",
            card: {
              objective: "الهدف الاستراتيجي", asset: "الأصل الجوهري", relationship: "العلاقة الأساسية",
              model: "النموذج الاقتصادي", proof: "الإثبات الرئيس", risk: "الخطر الرئيس", milestone: "أوّل معلَم",
            },
          },
          ceiling: {
            title: "اختبار السقف — هل الجبل عالٍ بما يكفي؟",
            intro: "اختر صناعتك؛ كلّ رقمٍ آخر يُشتقّ من درجاتك وارتفاعك ومسارك المختار. سقفان: ما تملكه اليوم، وما سيفتحه مسارك المختار.",
            industry: "صناعتك", industryPh: "اختر صناعتك…",
            ambition: "طموحك — الإيراد السنويّ المستهدَف (مليون $)",
            ambitionHint: "يُحتسَب الحكم مقابل هذا الرقم — عتبة التريليون في الإطار، مُعمّمةً على طموحك أنت.",
            ambitionExample: "أدخِل إيرادك السنويّ المستهدَف بملايين الدولارات. مثلًا: هدف مليار دولار يُكتَب 1000 · و500 مليون يُكتَب 500 · و10 مليارات تُكتَب 10000.",
            verdictPrompt: "أدخِل طموحك أعلاه لترى الحكم مقابله.",
            atlasTitle: "ما يقوله الأطلس عن صناعتك",
            pool: "وعاء الربح الاقتصادي", poolHint: "وعاء الجائزة: الربح فوق كُلفة رأس المال، سنويًّا، عبر الصناعة.",
            chain: "سلسلة القيمة", topLayer: "أين تقع أعلى قيمة", leaders: "ما الذي يُعظّمه الروّاد", exemplars: "من يجلس هناك اليوم",
            owned: "السقف ١ · ما تملكه اليوم", ownedSub: "البنية الحالية، دون تغيير.",
            access: "نفاذك إلى الوعاء من ارتفاعك", accessHint: "كم من وعاء الصناعة يمكن الوصول إليه من ارتفاعك — شركة المنتج لا تستطيع فرض رسمٍ على تدفّقاتٍ لا تلمسها؛ يتّسع النفاذ بالصعود فقط.",
            slice: "حصّتك القابلة للدفاع", sliceHint: "مُشتقّة من بطاقة درجاتك — حصّة الوعاء القابل للوصول التي يمكن لموقعك أن يلتقطها ويدافع عنها. فوق ~٥٠٪ تستدعي علاجًا تنظيميًّا.",
            multiple: "مُضاعِف الاستدامة", multipleHint: "ما يدفعه السوق لكلّ دولار ربحٍ مُستدام: ~٢٥× تنسيق، ~١٥× تحكّم بالعُقدة، ~١٢× تجميع، ~٨× اقتصاديّات منتجٍ قبل المسار.",
            ownedCeiling: "السقف الذي تملكه",
            conditional: "السقف ٢ · ما سيفتحه مسارك المختار", conditionalSub: "مشروط — لا تملكه حتى تجتاز البوّابات.",
            conditionalCeiling: "السقف المشروط",
            gap: "فجوة المسار", gapHint: "المسافة بين سقفَيك هي قيمة بناء المسار — تنتقل إليك بالدليل لا بالسرديّة.",
            missingPrefix: "أدلّةٌ ناقصة:", missingNone: "كلّ البوّابات تُجتاز أصلًا.",
            verdict: "الحكم، مقابل طموحك",
            ownV: "تملكه", ownBody: "بنيتك الحالية تبلغ طموحك أصلًا — القيد هو التنفيذ لا المسار. أَحسِن تشغيله.",
            buildV: "ابْنِ", buildBody: "بنيتك الحالية لا تبلغ طموحك، لكن مسارك المختار يبلغه. القيد ليس التنفيذ ولا حجم السوق — بل بناء المسار. كلّ موردٍ لا يخدم بوّابات التفعيل هو موردٌ مُساء تخصيصه.",
            repV: "أعِد التموضع", repBody: "حتى مسارك المُفعَّل لا يبلغ هذا الطموح في هذه الصناعة — الوعاء نفسه هو الحدّ. أعِد تحجيم الطموح، أو اختر وعاءً أكبر.",
            method: "المنهج: الربح الاقتصادي فقط (عوائد فوق كُلفة رأس المال)، لا الإيراد ولا حجم السوق الكلّي. النفاذ هو حصّة الوعاء القابلة للوصول من كلّ ارتفاع؛ وحصّتك تُشتقّ من التحكّم بالعُقدة وتراكُم المنظومة وعُمق الحساب؛ والمُضاعِفات تُسعّر الاستدامة حسب المسار. كلّ رقمٍ يمكنه الإجابة: من أين جاء هذا؟",
          },
          shadows: {
            title: "مطابقة الظلال — أقرب أشكالك",
            intro: "أقرب أشكالك في مكتبة الحالات المكوّنة من ٩٠ شركة، بحسب المسافة عبر السمات الاثنتَي عشرة. الشكل ليس قدَرًا — بل هو النظرة الخارجيّة.",
            nearestSuccess: "أقرب نجاح — ادرس كيف بنى الطبقة ودافع عنها",
            nearestCaution: "أقرب حالة تحذيريّة — الخطأ الذي يميل شكلك إليه",
            distance: "المسافة", alt: "الارتفاع", abi: "ALI", route: "المسار",
            seeAll: "اطّلع على مكتبة الحالات كاملةً ←",
            distanceExplain: "المسافة هي مجموع الفجوة عبر درجاتك الاثنتَي عشرة (٠–٥) — اجمع كم يبتعد كلّ سمةٍ عن نظيرتها. الصفر يعني شكلًا مطابقًا؛ و٦٠ هو النقيض. كلّما قلّ الرقم، تشابهت بطاقتا الدرجات أكثر.",
            distanceMax: "من ٦٠",
            clickHint: "انقر لقراءة دراسة الحالة كاملةً",
            studyBusiness: "النشاط",
            studyDecisive: "اللحظة الحاسمة",
            studyVerdict: "حُكم الإطار",
            studyScorecard: "بطاقة السمات الاثنتَي عشرة مقابل درجاتك",
            studyScorecardSolo: "بطاقة السمات الاثنتَي عشرة",
            studyScorecardLegend: "السمات الاثنتا عشرة، في ثلاث عائلات (الموقع، والبنية، والمُراكمة)، تُقيَّم كلٌّ منها من 0 (ضعيف) إلى 5 (قوي). مرّر المؤشر على أي صفٍّ لتعرف معناه.",
            studyThisCompany: "هذه الشركة",
            studyYou: "أنت",
            studyClose: "إغلاق",
          },
          blueprint: {
            title: "مخطّطك",
            intro: "كلّ ما تعرفه الأداة، مجموعًا في استراتيجيّةٍ تقرؤها أمام مجلس إدارة. كلّ سطرٍ يُعاد حسابه مع تغيّر إجاباتك.",
            s1: "١ · أين تقف", s2: "٢ · صناعتك، مقروءةً من الأطلس", s3: "٣ · ظِلالك",
            s4: "٤ · السقف والفجوة", s5: "٥ · خطواتك الثلاث التالية (أضعف السمات، بحسب المسار)", s6: "٦ · الرايات القائمة والإيقاع",
            standAt: "أنت تقف عند", index: "بمؤشّرٍ قدره", diagRoute: "المسار المُشخَّص", chosenRoute: "المسار المختار", status: "الحالة",
            inIndustry: "في", topValue: "، تقع أعلى قيمةٍ عند", leadersMax: "الشركات الأعلى قيمةً تُعظّم", youScore: "أنت تُسجّل", and: "و",
            gapHere: "— الفجوة بينك وبين قمّة صناعتك، بلغة السمات، هنا تحديدًا. هاتان السمتان في رأس خارطة الطريق.",
            nearestShape: "أقرب شكلٍ لك هو", shapeSuccess: "أقرب شكلٍ لك هو نفسه نجاح — ادرس كيف بنى الطبقة ودافع عنها، فدرجاتك تُشابه بنيته المبكّرة.", shapeCaution: "أقرب شكلٍ لك حالةٌ تحذيريّة — الخطأ الذي ارتكبته هو أكثر ما يميل شكلك إليه.", shapeNote: "الشكل ليس قدَرًا؛ إنّه النظرة الخارجيّة.",
            ceilOwn: "السقف الذي تملكه اليوم", ceilCond: "السقف المشروط إذا تفعّل المسار", ceilGap: "فجوة مسارٍ لا تملكها حتى تُجتاز البوّابات", ceilVerdict: "الحكم مقابل طموحك",
            flagsBubble: "الفقاعة", flagsDecay: "التآكل", flagsRoute: "تعثّر المسار", clear: "خالٍ", raised: "مرفوعة",
            kill: "معيار الإيقاف", cadence: "أعِد تشغيل هذه الأداة فصليًّا: سجّل أوّلًا، ناقِش ثانيًا، ودَعِ الرايات تُجادلك.",
          },
          roadmap: {
            title: "خارطة طريق المسار",
            intro: "أسئلة البناء تتغيّر بتغيّر المسار الذي اخترته في استوديو المسار. أجِب عنها بالأدلّة والتواريخ — الفتحة التي لا تُكلّف شيئًا لم تُوجَد بعد.",
            buildingRoute: "بناء المسار",
            questionsTitle: "أسئلة البناء السبعة",
            milestonesTitle: "معالمُ مؤرّخة — التسجيل المسبق مُفعَّلًا",
            d90: "معلَم ٩٠ يومًا",
            d180: "معلَم ١٨٠ يومًا",
            d365: "اختبار التفعيل عند ٣٦٥ يومًا",
            killInForce: "معيار الإيقاف السّاري",
            reviewNote: "راجِعه فصليًّا، إلى جانب مِرقاب التآكل.",
          },
        },
      },
      report: {
        title: "تقرير تشخيص الارتفاع",
        tagline: "مجموعة تشخيص الارتفاع من abtaker.com",
        preparedFor: "أُعِدَّ لـ",
        forCompany: "لصالح",
        execSummary: "التشخيص",
        snapshot: "لمحتك السريعة",
        scorecard: "بطاقة السمات الاثنتَي عشرة",
        scorecardSub: "اثنتا عشرة سمة في ثلاث عائلات، تُقيَّم كلٌّ منها من 0 (ضعيف) إلى 5 (قوي).",
        nearest: "شركاتٌ تُشبِه شكلك",
        nearestSub: "أقرب الشركات المُشخَّصة إلى بِنية عملك الحالية.",
        cta: "اطلب استشارتك مع محترفٍ في إطار الارتفاع عبر abtaker.com لتبدأ صعودك في هندسة الأعمال.",
        ctaAction: "اطلب استشارتك ← abtaker.com",
        lovePrefix: "شُخِّص بحبٍّ استراتيجيّ لصالح",
        on: "في",
        site: "abtaker.com",
        untitledCompany: "شركتك",
        anonymous: "—",
        page: "صفحة",
      },
      lib: {
        toolLibrary: "مكتبة الأدوات", toolLibrarySub: "خمس أدوات: تشخيص ← رؤية ← خارطة طريق.",
        caseLibrary: "مكتبة دراسات الحالة",
        caseLibrarySub: "كل ملف أدناه يُشغّل الأدوات نفسها التي يستخدمها تشخيصك — الارتفاع، وبطاقة الاثنتي عشرة سمة، والمسار والتحكّم، وتحليل الفجوات — مطبَّقة على شركات حقيقية، من نادي التريليون إلى الأعمال المرشَّحة للانضمام إليه.",
        trillionClub: "نادي التريليون", watchlist: "قائمة المراقبة — صاعدون الآن", readFull: "اقرأ دراسة الحالة كاملة ←",
        back: "→ العودة إلى مكتبة دراسات الحالة", positioning12: "الموقع عبر الاثنتي عشرة سمة", analysis: "التحليل",
        disclaimer: "الأرقام المالية والدرجات تقديرات إرشادية للتوضيح، تماشيًا مع معيار الإطار نفسه القائم على الحُكم الخبير بانتظار التحقّق المُقاس.",
        bindingConstraints: "القيود المُلزِمة", theEngine: "المحرّك",
        altitudeStat: "الارتفاع", routeStat: "المسار", marketCapStat: "القيمة السوقية التقديرية", revenueStat: "الإيراد التقديري",
        caseStudies: "دراسات الحالة",
        caseStudiesSub: "تسعون شركةً شُخِّصت وفق المعيار مقابل الإطار — مُدرَجة ومغامِرة، ناجحة وتحذيريّة. رشِّح حسب النتيجة أو المسار، أو ابحث بالاسم، وافتح أيّ شركة لقراءتها كاملةً: النشاط، واللحظة الحاسمة، وحُكم الإطار، وبطاقة سماتها الاثنتَي عشرة.",
        csSearch: "ابحث باسم الشركة…",
        csAll: "الكل", csListedSuccess: "نجاحات مُدرَجة", csListedFailure: "إخفاقات مُدرَجة",
        csVentureSuccess: "نجاحات مغامِرة", csVentureFailure: "إخفاقات مغامِرة",
        csAllRoutes: "كل المسارات", csCompanies: "شركة", csNoResults: "لا توجد شركات تطابق هذه المرشِّحات.", csClear: "مسح المرشِّحات",
      },
      ebook: {
        title: "ABtaker", subtitle: "ميزة الارتفاع — كُتيّب", download: "⬇ حمّل الكتاب كاملًا (PDF)", locked: "🔒 مقفل",
        chapterOf: "الفصل", minRead: "دقيقة قراءة",
        unlockMsg: "يُفتح هذا الفصل بحساب مجاني.", unlockButton: "افتح الكتاب كاملًا",
        prev: "السابق", next: "التالي", restOfRoster: "بقيّة القائمة، باختصار", clickLevel: "انقر على مستوى لقراءة تعريفه.",
      },
      dash: {
        account: "حسابك", title: "تشخيصاتي", newDiagnostic: "+ تشخيص جديد", loading: "جارٍ التحميل…",
        empty: "لم تحفظ أي تشخيص بعد.", startFirst: "ابدأ أول تشخيص لك ←",
        view: "عرض", edit: "تعديل", delete: "حذف", altitude: "الارتفاع", index: "ALI",
      },
      auth: {
        join: "انضمّ إلى ABtaker", welcome: "مرحبًا بعودتك", verifyEyebrow: "تحقّق من حسابك",
        createTitle: "أنشئ حسابك وانضمّ إلى المهمّة", signInTitle: "سجّل الدخول للمتابعة",
        verifyTitle: "أدخل رمز التحقّق",
        verifySub: "علينا التأكّد أنه أنت فعلًا قبل منحك الوصول الكامل إلى مجموعة التشخيص والكتاب.",
        fullName: "الاسم الكامل", namePlaceholder: "اسمك", email: "البريد الإلكتروني", phone: "رقم الهاتف", phonePlaceholder: "+966 5X XXX XXXX", password: "كلمة المرور",
        sendCode: "أرسل رمز التحقّق", signIn: "تسجيل الدخول",
        haveAccount: "لديك حساب بالفعل؟ سجّل الدخول", needAccount: "تحتاج حسابًا؟ سجّل",
        codeLabel: "رمز من 6 أرقام", codePlaceholder: "123456", verifyContinue: "تحقّق وتابع", resend: "لم يصلك؟ أعد إرسال الرمز",
        oneMoment: "لحظة…", verifying: "جارٍ التحقّق…",
        demoNote: "الوضع التجريبي: هذا الحساب مخزَّن في متصفّحك فقط، والرمز يظهر على الشاشة.",
        demoCodePrefix: "الوضع التجريبي — رمز التحقّق الخاص بك هو", codeSentPrefix: "أرسلنا رمزًا من 6 أرقام إلى",
        forgotLink: "نسيت كلمة المرور؟",
        forgotTitle: "نسيت كلمة المرور ومعها 100 كلمة أخرى؟",
        forgotSub: "يحدث هذا لأفضلنا — حتى مَن يبنون شركات بترليونات الدولارات. أدخل بريدك الإلكتروني وسنرسل لك رابط إعادة التعيين.",
        sendResetLink: "أرسل رابط إعادة التعيين", sendingReset: "جارٍ الإرسال…", backToSignIn: "→ العودة لتسجيل الدخول",
        resetSent: "إن كان هناك حساب بهذا البريد، فقد أرسلنا رابط إعادة التعيين. تحقّق من بريدك (ومجلّد الرسائل غير المرغوبة).",
        resetEyebrow: "إعادة تعيين كلمة المرور", resetTitle: "اختر كلمة مرور جديدة",
        resetSub: "أنت على بُعد نقرة واحدة من العودة إلى مسارك. اختر كلمة مرور جديدة أدناه.",
        newPassword: "كلمة المرور الجديدة", confirmPassword: "تأكيد كلمة المرور الجديدة",
        updatePasswordCta: "تحديث كلمة المرور", updatingPassword: "جارٍ التحديث…",
        passwordsNoMatch: "كلمتا المرور غير متطابقتين.", passwordTooShort: "استخدم 8 أحرف على الأقل.",
        resetDoneTitle: "تم تحديث كلمة المرور", resetDoneSub: "كل شيء جاهز — يمكنك المتابعة إلى لوحة التحكم.",
        resetContinue: "متابعة",
        resetInvalidTitle: "هذا الرابط غير صالح أو منتهي الصلاحية",
        resetInvalidSub: "تنتهي صلاحية روابط إعادة التعيين بعد وقت قصير وتعمل مرة واحدة فقط. اطلب رابطًا جديدًا وسنرسله فورًا.",
        resetRequestNew: "اطلب رابطًا جديدًا",
      },
      consult: {
        eyebrow: "استشارات إطار الارتفاع",
        title: "اعمل مع مستشار ارتفاع مرخَّص",
        sub: "يخبرك التشخيص أين تقف. أمّا المستشار فينقلك إلى المستوى التالي — بمعالجة قيدك المُلزِم، وتحديد مسارك، وبناء الخطة التي ترفع ارتفاعك.",
        valueTitle: "ماذا تمنحك الجلسة",
        value1: "قراءة واضحة لارتفاعك الحالي ومسارك والقيد الوحيد الذي يحدّك.",
        value2: "مسار محدَّد — أ أو ب أو ج — مع الخطوات المحدّدة التي تناسب موقعك.",
        value3: "خطة اثني عشر شهرًا مرتّبة الأولويات يستطيع فريقك تنفيذها في صباح اليوم التالي.",
        formTitle: "اطلب جلسة عمل",
        formSub: "أخبرنا عن شركتك وما تريده من الجلسة. سنردّ خلال يومَي عمل لتحديد الموعد.",
        name: "الاسم الكامل", namePh: "اسمك",
        email: "البريد الإلكتروني للعمل", emailPh: "you@company.com",
        phone: "الهاتف / واتساب", phonePh: "+966 5X XXX XXXX",
        company: "الشركة", companyPh: "اسم الشركة",
        role: "دورك", rolePh: "مثلاً: مؤسّس، رئيس الاستراتيجية",
        website: "موقع الشركة", websitePh: "company.com (اختياري)",
        size: "حجم الشركة", sizePick: "اختر…",
        size1: "1–10", size2: "11–50", size3: "51–200", size4: "201–1,000", size5: "1,000+",
        sessionType: "محور الجلسة", typePick: "اختر…",
        typeLocator: "مراجعة الارتفاع والموقع", typeRoute: "تحديد المسار (أ / ب / ج)",
        typeFull: "تشخيص استراتيجي كامل", typeUnsure: "لست متأكّدًا بعد — انصحني",
        timing: "الإطار الزمني", timingPick: "اختر…",
        timing1: "في أقرب وقت ممكن", timing2: "خلال الشهر القادم", timing3: "استكشاف حاليًا",
        objective: "ماذا تريد من هذه الجلسة؟", objectivePh: "القرار أو المشكلة أو الهدف الذي تريد العمل عليه — مثلاً: «نحن عند مستوى مكوّن ونحتاج لتحديد المسار الذي يوصلنا للارتفاع التالي».",
        brief: "نبذة عن شركتك", briefPh: "ماذا تفعلون، سوقكم، حجمكم/مرحلتكم تقريبًا، وأي سياق استراتيجي حالي يساعدنا على الاستعداد.",
        contextLabel: "مُرفَق من تشخيصك",
        consent: "أوافق على التواصل معي بشأن طلبي.",
        submit: "اطلب جلستي", submitting: "جارٍ الإرسال…",
        successTitle: "تم استلام الطلب",
        successBody: "شكرًا لك — وصلنا طلبك. سيتواصل معك مستشار من إطار الارتفاع خلال يومَي عمل لتحديد موعد جلستك.",
        successAgain: "أرسل طلبًا آخر",
        required: "يرجى تعبئة الحقول المطلوبة.",
        errorGeneric: "حدث خطأ أثناء إرسال طلبك. يرجى المحاولة مرة أخرى.",
        bandTitle: "جاهز لرفع ارتفاعك؟",
        bandBody: "اعمل مع مستشار مرخَّص في إطار الارتفاع لتحديد مسارك وبناء خطوتك التالية.",
        footerTitle: "احجز جلسة استراتيجية",
        footerSub: "اعمل مع مستشار ارتفاع مرخَّص لتحديد مسارك وخطوتك التالية.",
      },
      admin: {
        eyebrow: "لوحة إدارة ABtaker",
        title: "لوحة الإدارة",
        sub: "الأداء والتفاعل وطلبات الاستشارة عبر abtaker.com.",
        tabDashboard: "اللوحة",
        tabConsultations: "الاستشارات",
        loading: "جارٍ تحميل الطلبات…",
        empty: "لا توجد طلبات استشارة بعد.",
        denied: "للمشرفين فقط",
        deniedSub: "أنت مسجّل الدخول، لكن هذا الحساب ليس حساب مشرف في ABtaker. صندوق طلبات الاستشارة مقصور على حسابات المشرفين.",
        signInTitle: "سجّل الدخول لعرض الصندوق",
        signInSub: "صندوق طلبات الاستشارة مخصّص لمشرفي ABtaker. سجّل الدخول بحساب المشرف للمتابعة.",
        signInCta: "تسجيل الدخول",
        total: "طلب",
        searchPh: "ابحث بالاسم أو الشركة أو البريد…",
        allStatuses: "كل الحالات", refresh: "تحديث",
        statusNew: "جديد", statusContacted: "تم التواصل", statusScheduled: "مجدوَل", statusClosed: "مغلق",
        colWhen: "التاريخ", contact: "جهة الاتصال", companyCol: "الشركة", objectiveCol: "الهدف", briefCol: "النبذة",
        sourceCol: "المصدر", contextCol: "سياق التشخيص", statusCol: "الحالة",
        mailto: "مراسلة",
      },
      common: {
        demoBanner: "الوضع التجريبي — الحسابات والتشخيصات المحفوظة تبقى في هذا المتصفّح فقط. اربط Supabase للانتقال المباشر.",
        footerTagline: "مجموعة تشخيص الارتفاع",
        footerAffiliation: "منتج من شركة فلك القابضة · المملكة العربية السعودية",
        footerConsult: "الاستشارات",
        footerNavHeading: "استكشف",
        footerContactHeading: "اعمل معنا",
      },
    },
  },
};
