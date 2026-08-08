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
    companiesTitle: string;
    aboutEyebrow: string; aboutHeadline: string; aboutP1: string; aboutP2: string;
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
    loading: string; empty: string; denied: string; deniedSub: string;
    signInTitle: string; signInSub: string; signInCta: string;
    total: string; searchPh: string; allStatuses: string; refresh: string;
    statusNew: string; statusContacted: string; statusScheduled: string; statusClosed: string;
    colWhen: string; contact: string; companyCol: string; objectiveCol: string; briefCol: string;
    sourceCol: string; contextCol: string; statusCol: string;
    mailto: string;
  };
  lib: {
    toolLibrary: string; toolLibrarySub: string; caseLibrary: string; caseLibrarySub: string;
    trillionClub: string; watchlist: string; readFull: string; back: string;
    positioning12: string; analysis: string; disclaimer: string; bindingConstraints: string; theEngine: string;
    altitudeStat: string; routeStat: string; marketCapStat: string; revenueStat: string;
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
    heroSub: "Five linked instruments that read your position from evidence, tell you plainly where you stand and why, and hand you the one decision that raises your altitude.",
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
        instrumentsTitle: "Five instruments, worked in order",
        instrumentsSub: "Everything recalculates live as you answer — your Dashboard is the payoff.",
        companiesTitle: "Sixteen companies. Three routes.",
        aboutEyebrow: "What is ABtaker",
        aboutHeadline: "A framework design system for the age of AI — where trillions are the new billions.",
        aboutP1: "The unit of ambition has changed. A decade ago the summit was a billion-dollar company; today sixteen companies have crossed a trillion, and the architecture that gets a business there has been quietly rewritten. ABtaker is the design system for that new terrain.",
        aboutP2: "We take the updated understanding of business architecture — altitude, control, the aperture that turns a product into a layer — and turn it into instruments any operator can use to read exactly where they stand and make the one move that raises them. Built for a fast-moving world, so your strategy keeps pace with it.",
        academyTitle: "Join the ABtaker Academy",
        academyBody: "Join the waitlist to be among the first licensed to apply the ABtaker frameworks — with the full diagnostic suite, the book, and the tools to teach them inside your own organisation.",
        academyCta: "Join the ABtaker Academy waitlist →",
        academyNote: "Free to join · we verify every account before access.",
        ctaText: "Most leaders discover they are one level lower, and one decision closer, than they thought.",
        ctaButton: "Take the free Altitude Locator",
      },
      diag: {
        step1Label: "Step 1 of 2 · Altitude Locator", step2Label: "Step 2 of 2 · ABI Scorecard",
        step1Title: "WHERE are you?", step2Title: "HOW STRONG are you?",
        yourAltitude: "YOUR ALTITUDE", unlock: "Unlock the full ABtaker Index →",
        backToLocator: "← Back to the Locator", seeDiagnosis: "See my full diagnosis →",
        yes: "Yes", no: "No",
        evidencePlaceholder: "Your evidence (required — if you can't fill it, the answer is No)",
        showGuidance: "Show guidance",
        saveThis: "Save this diagnostic", diagNamePlaceholder: "Diagnostic name", companyPlaceholder: "Company being assessed",
        save: "Save", saving: "Saving…",
        liveRead: "Live read", altitude: "Altitude", index: "ABtaker Index",
      },
      results: {
        exportPdf: "Export as PDF", altitude: "ALTITUDE", indexLabel: "ABI (0-100)", route: "ROUTE", ceiling: "CEILING",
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
          abiHowTitle: "How your ABI is built",
          abiHowBody: "Your 12 attribute scores (each 0–5) roll up into three families, then into one 0–100 index — weighted Position 40%, Architecture 33%, Compounding 27%, because a defensible position is worth more than either engine alone. Tiers: Base Camp (under 30) · The Climb (30) · Contender (50) · Ascendant (70) · Summit (85+). Altitude tells you where you stand; the ABI tells you how strongly you hold it.",
          radarHint: "Hover any point to see its attribute and score. The further a point sits from the centre, the stronger that attribute.",
          familyIntro: "Your 12 attributes group into three families. Each family's average feeds the ABI, and the verdict below is set by that average — a strength at 4.0+, developing from 2.5, the binding drag below that. In a developing family, the single weakest attribute is named as where to start.",
          familyPositionWhat: "Position (A1–A4) — how defensible your place in the market is: bottleneck control, market pull, reach, capital.",
          familyArchitectureWhat: "Architecture (A5–A8) — whether you're a layer others build on: hub machinery, distribution, ecosystem, account depth.",
          familyCompoundingWhat: "Compounding (A9–A12) — whether advantage grows on its own: recurring economics, learning loops, adjacency, narrative.",
          constraintsIntro: "Your three lowest-scoring attributes — the ceiling on everything else until they move. \"Aim for\" is what a 5/5 looks like; \"Fix\" is the move that gets you there.",
          engineIntro: "Your three highest-scoring attributes — the strengths carrying you today. Protecting these usually returns more than chasing a new one, because losing a real strength costs more than adding an average one.",
        },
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
        view: "View", edit: "Edit", delete: "Delete", altitude: "Altitude", index: "ABI",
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
        title: "Consultation requests",
        sub: "Every session request submitted across the site, newest first.",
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
    heroSub: "خمس أدوات مترابطة تقرأ موقعك من الأدلة، وتخبرك بوضوح أين تقف ولماذا، وتمنحك القرار الوحيد الذي يرفع ارتفاعك.",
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
        instrumentsTitle: "خمس أدوات، تُستخدم بالترتيب",
        instrumentsSub: "كل شيء يُعاد حسابه فورًا وأنت تجيب — ولوحتك هي المكافأة.",
        companiesTitle: "ست عشرة شركة. ثلاثة مسارات.",
        aboutEyebrow: "ما هو ABtaker",
        aboutHeadline: "نظام تصميم أُطُر لعصر الذكاء الاصطناعي — حيث صارت التريليونات هي المليارات الجديدة.",
        aboutP1: "لقد تغيّرت وحدة الطموح. قبل عقد كانت القمّة شركة بمليار دولار؛ أمّا اليوم فقد تجاوزت ست عشرة شركة حاجز التريليون، وأُعيدت كتابة البنية التي تُوصل الأعمال إلى هناك بهدوء. وABtaker هو نظام التصميم لهذه التضاريس الجديدة.",
        aboutP2: "نأخذ الفهم المُحدَّث لبنية الأعمال — الارتفاع، والتحكّم، و«الفتحة» التي تحوّل المنتج إلى طبقة — ونحوّله إلى أدوات يستطيع أي قائد استخدامها ليقرأ موقعه بدقّة ويتّخذ الخطوة الوحيدة التي ترفعه. مصمَّم لعالمٍ سريع الإيقاع، كي تواكب استراتيجيتك سرعته.",
        academyTitle: "انضمّ إلى أكاديمية ABtaker",
        academyBody: "انضمّ إلى قائمة الانتظار لتكون من أوائل المرخَّص لهم بتطبيق أُطُر ABtaker — مع مجموعة التشخيص الكاملة، والكتاب، وأدوات تدريسها داخل مؤسستك.",
        academyCta: "انضمّ إلى قائمة انتظار أكاديمية ABtaker ←",
        academyNote: "الانضمام مجاني · نتحقّق من كل حساب قبل منح الوصول.",
        ctaText: "يكتشف معظم القادة أنهم أدنى بمستوى واحد، وأقرب بقرار واحد، ممّا كانوا يظنّون.",
        ctaButton: "ابدأ محدّد الارتفاع مجانًا",
      },
      diag: {
        step1Label: "الخطوة 1 من 2 · محدّد الارتفاع", step2Label: "الخطوة 2 من 2 · بطاقة تقييم ABI",
        step1Title: "أين تقف؟", step2Title: "ما مدى قوّتك؟",
        yourAltitude: "ارتفاعك", unlock: "افتح مؤشّر ABtaker الكامل ←",
        backToLocator: "→ العودة إلى المحدّد", seeDiagnosis: "شاهد تشخيصي الكامل ←",
        yes: "نعم", no: "لا",
        evidencePlaceholder: "دليلك (مطلوب — إن لم تستطع تعبئته، فالإجابة لا)",
        showGuidance: "عرض الإرشاد",
        saveThis: "احفظ هذا التشخيص", diagNamePlaceholder: "اسم التشخيص", companyPlaceholder: "الشركة قيد التقييم",
        save: "حفظ", saving: "جارٍ الحفظ…",
        liveRead: "القراءة الحيّة", altitude: "الارتفاع", index: "مؤشّر ABtaker",
      },
      results: {
        exportPdf: "تصدير PDF", altitude: "الارتفاع", indexLabel: "ABI (0-100)", route: "المسار", ceiling: "السقف",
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
          abiHowTitle: "كيف يُبنى مؤشّر ABI",
          abiHowBody: "تتجمّع درجات سماتك الاثنتي عشرة (كلٌّ من 0 إلى 5) في ثلاث عائلات، ثم في مؤشّرٍ واحد من 0 إلى 100 — بأوزان: الموقع 40٪، البنية 33٪، التراكم 27٪، لأن الموقع القابل للدفاع أثمن من أي محرّك بمفرده. الفئات: المخيّم الأساسي (دون 30) · الصعود (30) · المنافِس (50) · الصاعد (70) · القمّة (85+). الارتفاع يخبرك أين تقف؛ ومؤشّر ABI يخبرك بمدى تمسّكك بموقعك.",
          radarHint: "مرّر المؤشّر على أي نقطة لرؤية سمتها ودرجتها. كلّما ابتعدت النقطة عن المركز كانت تلك السمة أقوى.",
          familyIntro: "تنتظم سماتك الاثنتا عشرة في ثلاث عائلات. متوسّط كل عائلة يغذّي مؤشّر ABI، والحُكم أدناه يُحدَّد بذلك المتوسّط — قوّة عند 4.0+، قيد التطوّر من 2.5، وقيدٌ مُلزِم دون ذلك. وفي العائلة قيد التطوّر، تُسمّى السمة الأضعف كنقطة البداية.",
          familyPositionWhat: "الموقع (A1–A4) — مدى قابلية موقعك في السوق للدفاع: التحكّم بالعُقدة، جذب السوق، الانتشار، رأس المال.",
          familyArchitectureWhat: "البنية (A5–A8) — هل أنت طبقةٌ يبني عليها الآخرون: آليّة المركز، التوزيع، المنظومة، عمق الحساب.",
          familyCompoundingWhat: "التراكم (A9–A12) — هل تنمو الميزة من تلقاء نفسها: الاقتصاد المتكرّر، حلقات التعلّم، التوسّع الجانبي، السردية.",
          constraintsIntro: "سماتك الثلاث الأدنى درجةً — وهي سقف كل ما عداها حتى تتحرّك. «استهدِف» يصف ما تبدو عليه الـ 5/5؛ و«الإصلاح» هو الخطوة التي توصلك إليها.",
          engineIntro: "سماتك الثلاث الأعلى درجةً — وهي القوى التي تحملك اليوم. حمايتها غالبًا تعود بأكثر من مطاردة سمة جديدة، لأن خسارة قوّةٍ حقيقية أغلى من إضافة سمةٍ متوسّطة.",
        },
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
        view: "عرض", edit: "تعديل", delete: "حذف", altitude: "الارتفاع", index: "ABI",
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
        title: "طلبات الاستشارة",
        sub: "كل طلبات الجلسات المُرسَلة عبر الموقع، الأحدث أولًا.",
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
