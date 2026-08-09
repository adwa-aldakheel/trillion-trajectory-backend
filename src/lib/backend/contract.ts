// ═════════════════════════════════════════════════════════════
// THE BACKEND CONTRACT
//
// This file is the agreement between the front-end and the back-end.
// The UI only ever talks to the `Backend` interface below — never
// directly to Supabase, a server, or anything else. That means the
// real backend can be built and swapped in with ZERO changes to the UI,
// as long as it honours this contract.
//
// Two implementations satisfy it today:
//   • local.ts     — demo mode, stores everything in this browser
//   • supabase.ts  — the real backend (accounts + database)
//
// `index.ts` picks one automatically based on your environment.
// ═════════════════════════════════════════════════════════════

import type { Scores } from "@/lib/data/cases";
import type { LocatorState } from "@/lib/engine";
import type { LocatorCode } from "@/lib/data/framework";
import type { RoutePlayId } from "@/lib/data/routes";
import type { Lang } from "@/lib/i18n/strings";

// ── Accounts ─────────────────────────────────────────────────

export interface AuthUser {
  id: string;
  email: string;
  /** Full name and phone collected at signup. */
  name?: string;
  phone?: string;
  /** true once the account has passed phone verification. */
  verified: boolean;
  /** true once the user is entitled to the locked e-book chapters
   *  (granted only after verification). */
  hasEbookAccess: boolean;
}

export interface Session {
  user: AuthUser;
}

export interface Credentials {
  email: string;
  password: string;
  /** Collected at signup for account verification. */
  name?: string;
  phone?: string;
}

/** Returned when a verification code has been dispatched. In demo mode the
 *  code is echoed back so it can be shown on screen; live backends omit it. */
export interface VerificationChallenge {
  channel: "sms" | "email";
  sentTo: string;
  demoCode?: string;
}

// A discriminated result type so callers handle success/failure explicitly
// instead of relying on thrown exceptions bubbling up into the UI.
export type Result<T> =
  | { ok: true; data: T }
  | { ok: false; error: string };

// ── Saved diagnostics ────────────────────────────────────────

/** The raw inputs a user provides. Everything else is re-derived by the
 *  engine on read, so results always reflect the current framework. */
export interface DiagnosticInput {
  title: string;
  companyName: string;
  locator: LocatorState;
  /** Free-text evidence the user recorded behind each locator answer. */
  locatorEvidence: Record<LocatorCode, string>;
  scores: Scores;
  ceilingPool: number;
  ceilingShare: number;
  // ── Route Studio + Ceiling v2 selections ("two selections, no typed numbers") ──
  /** Chosen Atlas industry id for the Ceiling Test; "" until the user picks one. */
  industryId: string;
  /** Target value ($B) the ceiling verdict is computed against — the user's ambition. */
  ambitionB: number;
  /** The route management commits to build in the Route Studio. */
  chosenRoute: RoutePlayId;
  /** Gate 3 evidence: a named third party earns real revenue through the layer. */
  gate3Evidence: boolean;
  language: Lang;
}

/** A stored diagnostic: the inputs plus server-owned metadata. */
export interface SavedDiagnostic extends DiagnosticInput {
  id: string;
  userId: string;
  createdAt: string; // ISO timestamp
  updatedAt: string; // ISO timestamp
}

// ── Consultation requests (lead capture) ─────────────────────

/** Lifecycle of a request in the admin inbox. */
export type ConsultationStatus = "new" | "contacted" | "scheduled" | "closed";

/** What a visitor submits when requesting a strategy session. Anyone can
 *  submit — no account required — so this is the public lead-capture shape. */
export interface ConsultationInput {
  name: string;
  email: string;
  phone: string;
  company: string;
  role?: string;
  website?: string;
  companySize?: string;
  sessionType?: string;
  timeline?: string;
  /** What the visitor wants out of the session. */
  objective: string;
  /** Free-text brief about the company. */
  brief: string;
  /** Snapshot of their diagnostic (altitude / ALI / route) if they came from
   *  the results page — plain text, purely for the consultant's context. */
  diagnosticContext?: string;
  /** Where the request originated: "results", "consult", or "footer". */
  source: string;
  language: Lang;
}

/** A stored consultation request: the inputs plus server-owned metadata. */
export interface ConsultationRequest extends ConsultationInput {
  id: string;
  status: ConsultationStatus;
  createdAt: string; // ISO timestamp
  /** The signed-in user who submitted, if any (leads are usually anonymous). */
  userId: string | null;
}

// ── Analytics ────────────────────────────────────────────────

/** The tracked interactions. Kept deliberately small — everything else the
 *  dashboard needs (users, consultations) is derived from existing data. */
export type AnalyticsEventName = "page_view" | "diagnostic_completed";

/** What the client sends on each tracked interaction. Anonymous by design:
 *  a persistent visitorId (this browser) and a per-tab sessionId, no PII. */
export interface AnalyticsEventInput {
  event: AnalyticsEventName;
  /** Per-tab session id (sessionStorage) — the unit for bounce rate. */
  sessionId: string;
  /** Persistent per-browser id (localStorage) — the unit for unique visitors. */
  visitorId: string;
  /** Route path for page_view events. */
  path?: string;
  /** Optional extra properties (e.g. altitude for a completed diagnostic). */
  meta?: Record<string, unknown>;
  language: Lang;
}

/** A user surfaced in the admin dashboard (id + email + join date). */
export interface AnalyticsUser {
  id: string;
  email: string;
  name?: string;
  createdAt: string; // ISO timestamp
}

/** The fully-aggregated dashboard read-out for a chosen window (in days). */
export interface AnalyticsOverview {
  generatedAt: string;
  days: number;
  totals: {
    pageViews: number;
    uniqueVisitors: number;
    sessions: number;
    /** % of sessions with a single page view (0–100). */
    bounceRate: number;
    avgPagesPerSession: number;
    diagnosticsCompleted: number;
    /** Consultation requests received within the window. */
    consultations: number;
    /** New accounts created within the window. */
    signups: number;
    /** Total accounts, all-time. */
    users: number;
  };
  timeseries: { date: string; views: number; visitors: number }[];
  topPages: { path: string; views: number }[];
  byLanguage: { language: string; count: number }[];
  funnel: { visitors: number; diagnostics: number; consultations: number };
  consultationsByStatus: Record<ConsultationStatus, number>;
  recentUsers: AnalyticsUser[];
}

// ── The contract ─────────────────────────────────────────────

export type AuthListener = (session: Session | null) => void;

export interface Backend {
  /** Which implementation is active — surfaced in the UI as a banner. */
  readonly mode: "demo" | "live";

  auth: {
    getSession(): Promise<Session | null>;
    /** Step 1 of signup: create the (unverified) account and dispatch a
     *  verification code to the phone. The user is signed in but not yet
     *  verified — locked content stays gated until verify() succeeds. */
    signUp(creds: Credentials): Promise<Result<VerificationChallenge>>;
    /** Step 2 of signup: confirm the code and grant full access. */
    verify(code: string): Promise<Result<Session>>;
    /** Re-dispatch the verification code for the pending account. */
    resendCode(): Promise<Result<VerificationChallenge>>;
    signIn(creds: Credentials): Promise<Result<Session>>;
    /** Step 1 of password reset: email the user a reset link. Always resolves
     *  ok in live mode even when the address is unknown, so we never leak which
     *  emails have accounts. */
    requestPasswordReset(email: string): Promise<Result<VerificationChallenge>>;
    /** Step 2 of password reset: set a new password. Runs inside the temporary
     *  recovery session established when the user opens the emailed link (or the
     *  current session if already signed in). */
    updatePassword(newPassword: string): Promise<Result<Session>>;
    signOut(): Promise<void>;
    /** Subscribe to sign-in / sign-out. Returns an unsubscribe function. */
    onChange(listener: AuthListener): () => void;
  };

  diagnostics: {
    /** All of the current user's saved diagnostics, newest first. */
    list(): Promise<Result<SavedDiagnostic[]>>;
    get(id: string): Promise<Result<SavedDiagnostic>>;
    create(input: DiagnosticInput): Promise<Result<SavedDiagnostic>>;
    update(id: string, input: DiagnosticInput): Promise<Result<SavedDiagnostic>>;
    remove(id: string): Promise<Result<null>>;
  };

  consultations: {
    /** Public lead capture — anyone can submit a session request. */
    submit(input: ConsultationInput): Promise<Result<{ id: string }>>;
    /** Admin inbox — all requests, newest first. Restricted server-side (RLS)
     *  to admin accounts; non-admins get an empty/blocked result. */
    list(): Promise<Result<ConsultationRequest[]>>;
    /** Admin — move a request through its lifecycle. */
    updateStatus(id: string, status: ConsultationStatus): Promise<Result<null>>;
  };

  analytics: {
    /** Fire-and-forget interaction tracking. Anyone can call it; never throws
     *  and never blocks the UI — a failed track is silently dropped. */
    track(input: AnalyticsEventInput): Promise<void>;
    /** Admin — the aggregated dashboard over the last `days` (default 30).
     *  Restricted server-side (RLS) to admin accounts. */
    overview(days?: number): Promise<Result<AnalyticsOverview>>;
  };
}
