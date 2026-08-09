// ─────────────────────────────────────────────────────────────
// LIVE backend. Satisfies the exact same Backend contract using
// Supabase for real accounts (Supabase Auth) and a real database
// (a `diagnostics` table protected by Row Level Security, so each user
// can only ever see their own rows). See supabase/schema.sql for the
// table + policies this expects.
// ─────────────────────────────────────────────────────────────

import { createClient, type SupabaseClient, type Session as SbSession } from "@supabase/supabase-js";
import type {
  AnalyticsEventInput, AnalyticsOverview, AnalyticsUser,
  Backend, AuthListener, AuthUser, ConsultationInput, ConsultationRequest,
  ConsultationStatus, Credentials, DiagnosticInput,
  Result, SavedDiagnostic, Session, VerificationChallenge,
} from "./contract";
import { buildOverview, type RawAnalyticsEvent } from "./analytics";

// Shape of a row in the `diagnostics` table (snake_case, as Postgres stores it).
interface DiagnosticRow {
  id: string;
  user_id: string;
  title: string;
  company_name: string;
  locator: SavedDiagnostic["locator"];
  locator_evidence: SavedDiagnostic["locatorEvidence"];
  scores: SavedDiagnostic["scores"];
  ceiling_pool: number;
  ceiling_share: number;
  industry_id: string | null;
  ambition_b: number | null;
  chosen_route: SavedDiagnostic["chosenRoute"] | null;
  gate3_evidence: boolean | null;
  language: SavedDiagnostic["language"];
  created_at: string;
  updated_at: string;
}

function rowToDiagnostic(r: DiagnosticRow): SavedDiagnostic {
  return {
    id: r.id,
    userId: r.user_id,
    title: r.title,
    companyName: r.company_name,
    locator: r.locator,
    locatorEvidence: r.locator_evidence ?? {},
    scores: r.scores,
    ceilingPool: r.ceiling_pool,
    ceilingShare: r.ceiling_share,
    // Columns added with the v2 suite — tolerate rows saved before the migration.
    industryId: r.industry_id ?? "",
    ambitionB: r.ambition_b ?? 50,
    chosenRoute: r.chosen_route ?? "A",
    gate3Evidence: r.gate3_evidence ?? false,
    language: r.language,
    createdAt: r.created_at,
    updatedAt: r.updated_at,
  };
}

function inputToRow(input: DiagnosticInput) {
  return {
    title: input.title,
    company_name: input.companyName,
    locator: input.locator,
    locator_evidence: input.locatorEvidence,
    scores: input.scores,
    ceiling_pool: input.ceilingPool,
    ceiling_share: input.ceilingShare,
    industry_id: input.industryId || null,
    ambition_b: input.ambitionB,
    chosen_route: input.chosenRoute,
    gate3_evidence: input.gate3Evidence,
    language: input.language,
  };
}

// Shape of a row in the `consultation_requests` table (snake_case).
interface ConsultationRow {
  id: string;
  user_id: string | null;
  status: ConsultationStatus;
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  role: string | null;
  website: string | null;
  company_size: string | null;
  session_type: string | null;
  timeline: string | null;
  objective: string;
  brief: string | null;
  diagnostic_context: string | null;
  source: string | null;
  language: ConsultationRequest["language"];
  created_at: string;
}

function rowToConsultation(r: ConsultationRow): ConsultationRequest {
  return {
    id: r.id,
    userId: r.user_id,
    status: r.status,
    name: r.name,
    email: r.email,
    phone: r.phone ?? "",
    company: r.company ?? "",
    role: r.role ?? undefined,
    website: r.website ?? undefined,
    companySize: r.company_size ?? undefined,
    sessionType: r.session_type ?? undefined,
    timeline: r.timeline ?? undefined,
    objective: r.objective,
    brief: r.brief ?? "",
    diagnosticContext: r.diagnostic_context ?? undefined,
    source: r.source ?? "",
    language: r.language,
    createdAt: r.created_at,
  };
}

function consultationToRow(input: ConsultationInput) {
  return {
    name: input.name.trim(),
    email: input.email.trim(),
    phone: input.phone?.trim() || null,
    company: input.company?.trim() || null,
    role: input.role?.trim() || null,
    website: input.website?.trim() || null,
    company_size: input.companySize || null,
    session_type: input.sessionType || null,
    timeline: input.timeline || null,
    objective: input.objective.trim(),
    brief: input.brief?.trim() || null,
    diagnostic_context: input.diagnosticContext?.trim() || null,
    source: input.source || null,
    language: input.language,
  };
}

// Shape of a row in the `analytics_events` table (snake_case).
interface AnalyticsRow {
  event: string;
  session_id: string;
  visitor_id: string;
  path: string | null;
  language: string | null;
  created_at: string;
}

// Shape of a row in the `profiles` table (snake_case) — populated by a trigger
// on auth.users so admins can read the user list without touching auth.users.
interface ProfileRow {
  id: string;
  email: string | null;
  name: string | null;
  created_at: string;
}

function toAuthUser(sb: SbSession): AuthUser {
  const meta = (sb.user.user_metadata ?? {}) as { full_name?: string; phone?: string };
  // Verified once the email is confirmed (via the emailed 6-digit code).
  // Full access follows verification.
  const verified = !!sb.user.email_confirmed_at;
  return {
    id: sb.user.id,
    email: sb.user.email ?? "",
    name: meta.full_name,
    phone: meta.phone, // collected for data capture, not verified
    verified,
    hasEbookAccess: verified,
  };
}

export function createSupabaseBackend(url: string, anonKey: string): Backend {
  const sb: SupabaseClient = createClient(url, anonKey, {
    auth: { persistSession: true, autoRefreshToken: true },
  });

  // The email awaiting verification, remembered between signUp() and verify().
  let pendingEmail: string | null = null;

  return {
    mode: "live",

    auth: {
      async getSession(): Promise<Session | null> {
        const { data } = await sb.auth.getSession();
        return data.session ? { user: toAuthUser(data.session) } : null;
      },

      // Creates the account (email + password), stores name/phone in metadata
      // (phone is captured, not verified), and Supabase emails a 6-digit code.
      // Requires "Confirm email" ON and the confirmation template to use the
      // {{ .Token }} code (see README / Supabase Auth → Email Templates).
      async signUp({ email, password, name, phone }: Credentials): Promise<Result<VerificationChallenge>> {
        if (!phone || phone.trim().length < 6) return { ok: false, error: "A valid phone number is required." };
        const clean = email.trim();
        const { data, error } = await sb.auth.signUp({
          email: clean,
          password,
          options: { data: { full_name: name?.trim(), phone: phone.trim() } },
        });
        if (error) return { ok: false, error: error.message };
        // If email confirmation is off, a session comes back immediately.
        if (data.session) {
          pendingEmail = null;
          return { ok: true, data: { channel: "email", sentTo: clean } };
        }
        pendingEmail = clean;
        return { ok: true, data: { channel: "email", sentTo: clean } };
      },

      async verify(code: string): Promise<Result<Session>> {
        if (!pendingEmail) {
          // Already signed in (confirmation was off) — return current session.
          const { data } = await sb.auth.getSession();
          if (data.session) return { ok: true, data: { user: toAuthUser(data.session) } };
          return { ok: false, error: "No signup in progress." };
        }
        const { data, error } = await sb.auth.verifyOtp({ email: pendingEmail, token: code.trim(), type: "signup" });
        if (error) return { ok: false, error: error.message };
        if (!data.session) return { ok: false, error: "Verification failed. Please try again." };
        pendingEmail = null;
        return { ok: true, data: { user: toAuthUser(data.session) } };
      },

      async resendCode(): Promise<Result<VerificationChallenge>> {
        if (!pendingEmail) return { ok: false, error: "No signup in progress." };
        const { error } = await sb.auth.resend({ type: "signup", email: pendingEmail });
        if (error) return { ok: false, error: error.message };
        return { ok: true, data: { channel: "email", sentTo: pendingEmail } };
      },

      async signIn({ email, password }: Credentials): Promise<Result<Session>> {
        const { data, error } = await sb.auth.signInWithPassword({ email: email.trim(), password });
        if (error) return { ok: false, error: error.message };
        if (!data.session) return { ok: false, error: "Sign-in failed. Please try again." };
        return { ok: true, data: { user: toAuthUser(data.session) } };
      },

      // Emails a reset link that lands on /reset-password. supabase-js parses
      // the recovery token from that URL on load and opens a temporary session,
      // which updatePassword() then uses. We swallow "user not found" so the UI
      // can't be used to probe which emails are registered.
      async requestPasswordReset(email: string): Promise<Result<VerificationChallenge>> {
        const clean = email.trim();
        const { error } = await sb.auth.resetPasswordForEmail(clean, {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        if (error) return { ok: false, error: error.message };
        return { ok: true, data: { channel: "email", sentTo: clean } };
      },

      async updatePassword(newPassword: string): Promise<Result<Session>> {
        const { error } = await sb.auth.updateUser({ password: newPassword });
        if (error) return { ok: false, error: error.message };
        const { data } = await sb.auth.getSession();
        if (!data.session) return { ok: false, error: "Your reset link has expired. Please request a new one." };
        return { ok: true, data: { user: toAuthUser(data.session) } };
      },

      async signOut(): Promise<void> {
        await sb.auth.signOut();
      },

      onChange(listener: AuthListener): () => void {
        const { data } = sb.auth.onAuthStateChange((_event, session) => {
          listener(session ? { user: toAuthUser(session) } : null);
        });
        return () => data.subscription.unsubscribe();
      },
    },

    diagnostics: {
      async list(): Promise<Result<SavedDiagnostic[]>> {
        const { data, error } = await sb
          .from("diagnostics")
          .select("*")
          .order("updated_at", { ascending: false });
        if (error) return { ok: false, error: error.message };
        return { ok: true, data: (data as DiagnosticRow[]).map(rowToDiagnostic) };
      },

      async get(id: string): Promise<Result<SavedDiagnostic>> {
        const { data, error } = await sb.from("diagnostics").select("*").eq("id", id).single();
        if (error) return { ok: false, error: error.message };
        return { ok: true, data: rowToDiagnostic(data as DiagnosticRow) };
      },

      async create(input: DiagnosticInput): Promise<Result<SavedDiagnostic>> {
        const { data: userData } = await sb.auth.getUser();
        const userId = userData.user?.id;
        if (!userId) return { ok: false, error: "You need to sign in first." };
        const { data, error } = await sb
          .from("diagnostics")
          .insert({ ...inputToRow(input), user_id: userId })
          .select("*")
          .single();
        if (error) return { ok: false, error: error.message };
        return { ok: true, data: rowToDiagnostic(data as DiagnosticRow) };
      },

      async update(id: string, input: DiagnosticInput): Promise<Result<SavedDiagnostic>> {
        const { data, error } = await sb
          .from("diagnostics")
          .update({ ...inputToRow(input), updated_at: new Date().toISOString() })
          .eq("id", id)
          .select("*")
          .single();
        if (error) return { ok: false, error: error.message };
        return { ok: true, data: rowToDiagnostic(data as DiagnosticRow) };
      },

      async remove(id: string): Promise<Result<null>> {
        const { error } = await sb.from("diagnostics").delete().eq("id", id);
        if (error) return { ok: false, error: error.message };
        return { ok: true, data: null };
      },
    },

    // Backed by the `consultation_requests` table. RLS lets ANYONE insert
    // (public lead capture) but restricts SELECT/UPDATE to admin emails, so the
    // admin inbox works with the same anon client — see supabase/schema.sql.
    consultations: {
      async submit(input: ConsultationInput): Promise<Result<{ id: string }>> {
        const { data: userData } = await sb.auth.getUser();
        const userId = userData.user?.id ?? null;
        // Generate the id client-side so we can return it WITHOUT reading the
        // row back. Anonymous leads have INSERT permission but no SELECT (reads
        // are admin-only), so an insert().select() would be blocked by RLS.
        const id =
          typeof crypto !== "undefined" && "randomUUID" in crypto
            ? crypto.randomUUID()
            : undefined;
        const { error } = await sb
          .from("consultation_requests")
          .insert({ ...(id ? { id } : {}), ...consultationToRow(input), user_id: userId });
        if (error) return { ok: false, error: error.message };
        return { ok: true, data: { id: id ?? "" } };
      },

      async list(): Promise<Result<ConsultationRequest[]>> {
        const { data, error } = await sb
          .from("consultation_requests")
          .select("*")
          .order("created_at", { ascending: false });
        if (error) return { ok: false, error: error.message };
        return { ok: true, data: (data as ConsultationRow[]).map(rowToConsultation) };
      },

      async updateStatus(id: string, status: ConsultationStatus): Promise<Result<null>> {
        const { error } = await sb
          .from("consultation_requests")
          .update({ status })
          .eq("id", id);
        if (error) return { ok: false, error: error.message };
        return { ok: true, data: null };
      },
    },

    // Backed by `analytics_events` (anyone may INSERT; only admins SELECT) plus
    // the `profiles` table (admin-readable user list). overview() reads the raw
    // rows for the window and aggregates them with the shared buildOverview().
    // See supabase/schema.sql.
    analytics: {
      async track(input: AnalyticsEventInput): Promise<void> {
        try {
          const { data: userData } = await sb.auth.getUser();
          await sb.from("analytics_events").insert({
            event: input.event,
            session_id: input.sessionId,
            visitor_id: input.visitorId,
            path: input.path ?? null,
            meta: input.meta ?? null,
            language: input.language,
            user_id: userData.user?.id ?? null,
          });
        } catch {
          /* analytics must never break the app */
        }
      },

      async overview(days = 30): Promise<Result<AnalyticsOverview>> {
        const cutoff = new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();

        const [evtRes, profRes, consultRes] = await Promise.all([
          sb.from("analytics_events")
            .select("event,session_id,visitor_id,path,language,created_at")
            .gte("created_at", cutoff)
            .order("created_at", { ascending: false })
            .limit(50000),
          sb.from("profiles").select("id,email,name,created_at"),
          sb.from("consultation_requests").select("*"),
        ]);

        if (evtRes.error) return { ok: false, error: evtRes.error.message };
        if (profRes.error) return { ok: false, error: profRes.error.message };
        if (consultRes.error) return { ok: false, error: consultRes.error.message };

        const events: RawAnalyticsEvent[] = (evtRes.data as AnalyticsRow[]).map((r) => ({
          event: r.event,
          sessionId: r.session_id,
          visitorId: r.visitor_id,
          path: r.path ?? undefined,
          language: r.language ?? undefined,
          createdAt: r.created_at,
        }));
        const users: AnalyticsUser[] = (profRes.data as ProfileRow[]).map((r) => ({
          id: r.id,
          email: r.email ?? "",
          name: r.name ?? undefined,
          createdAt: r.created_at,
        }));
        const consultations = (consultRes.data as ConsultationRow[]).map(rowToConsultation);

        return {
          ok: true,
          data: buildOverview({ events, users, consultations, days, now: new Date() }),
        };
      },
    },
  };
}
