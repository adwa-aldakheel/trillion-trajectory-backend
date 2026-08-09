// ─────────────────────────────────────────────────────────────
// DEMO-MODE backend. Satisfies the Backend contract using only the
// browser's localStorage — no network, no server. This lets the whole
// product work end-to-end (sign up, save, revisit) before Supabase is
// connected. Data lives only in this browser and is clearly labelled
// as demo data in the UI. Passwords are NOT secure here by design; the
// real security lives in the Supabase implementation.
// ─────────────────────────────────────────────────────────────

import type {
  AnalyticsEventInput, AnalyticsOverview, AnalyticsUser,
  Backend, AuthListener, AuthUser, ConsultationInput, ConsultationRequest,
  ConsultationStatus, Credentials, DiagnosticInput,
  Result, SavedDiagnostic, Session, VerificationChallenge,
} from "./contract";
import { buildOverview, type RawAnalyticsEvent } from "./analytics";

const USERS_KEY = "tt.demo.users";
const SESSION_KEY = "tt.demo.session";
const DIAG_KEY = "tt.demo.diagnostics";
const CONSULT_KEY = "tt.demo.consultations";
const ANALYTICS_KEY = "tt.demo.analytics";
const ANALYTICS_CAP = 5000; // keep the demo store bounded
const RECOVERY_KEY = "tt.demo.recovery"; // email awaiting a password reset (demo only)

interface StoredUser extends AuthUser {
  password: string;
  code?: string; // pending verification code (demo only)
  createdAt?: string; // ISO; added with the analytics dashboard
}

// A 6-digit demo verification code.
function makeCode(): string {
  return String(Math.floor(100000 + Math.random() * 900000));
}

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown): void {
  localStorage.setItem(key, JSON.stringify(value));
}

// A stable-enough id without external deps.
function makeId(): string {
  return "d_" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}

function publicUser(u: StoredUser): AuthUser {
  return {
    id: u.id, email: u.email, name: u.name, phone: u.phone,
    verified: u.verified, hasEbookAccess: u.hasEbookAccess,
  };
}

function saveUser(u: StoredUser): void {
  const users = read<StoredUser[]>(USERS_KEY, []);
  const idx = users.findIndex((x) => x.id === u.id);
  if (idx === -1) users.push(u);
  else users[idx] = u;
  write(USERS_KEY, users);
}

export function createLocalBackend(): Backend {
  const listeners = new Set<AuthListener>();

  function currentSession(): Session | null {
    const userId = read<string | null>(SESSION_KEY, null);
    if (!userId) return null;
    const users = read<StoredUser[]>(USERS_KEY, []);
    const u = users.find((x) => x.id === userId);
    return u ? { user: publicUser(u) } : null;
  }

  function emit(): void {
    const s = currentSession();
    listeners.forEach((l) => l(s));
  }

  function requireUserId(): string | null {
    return read<string | null>(SESSION_KEY, null);
  }

  return {
    mode: "demo",

    auth: {
      async getSession() {
        return currentSession();
      },

      // Step 1: create an UNVERIFIED account and "send" a code. The user is
      // signed in but gated (hasEbookAccess=false) until verify() runs.
      async signUp({ email, password, name, phone }: Credentials): Promise<Result<VerificationChallenge>> {
        const clean = email.trim().toLowerCase();
        if (!clean || !password) return { ok: false, error: "Email and password are required." };
        if (!phone || phone.trim().length < 6) return { ok: false, error: "A valid phone number is required." };
        const users = read<StoredUser[]>(USERS_KEY, []);
        if (users.some((u) => u.email === clean)) {
          return { ok: false, error: "An account with that email already exists. Try signing in." };
        }
        const code = makeCode();
        const user: StoredUser = {
          id: makeId(), email: clean, password, name: name?.trim(), phone: phone.trim(),
          verified: false, hasEbookAccess: false, code, createdAt: new Date().toISOString(),
        };
        saveUser(user);
        write(SESSION_KEY, user.id);
        emit();
        return { ok: true, data: { channel: "email", sentTo: user.email, demoCode: code } };
      },

      // Step 2: confirm the code and grant full access.
      async verify(code: string): Promise<Result<Session>> {
        const userId = read<string | null>(SESSION_KEY, null);
        const users = read<StoredUser[]>(USERS_KEY, []);
        const u = users.find((x) => x.id === userId);
        if (!u) return { ok: false, error: "No signup in progress." };
        if (u.verified) return { ok: true, data: { user: publicUser(u) } };
        if (code.trim() !== u.code) return { ok: false, error: "That code doesn't match. Check and try again." };
        u.verified = true;
        u.hasEbookAccess = true;
        u.code = undefined;
        saveUser(u);
        emit();
        return { ok: true, data: { user: publicUser(u) } };
      },

      async resendCode(): Promise<Result<VerificationChallenge>> {
        const userId = read<string | null>(SESSION_KEY, null);
        const users = read<StoredUser[]>(USERS_KEY, []);
        const u = users.find((x) => x.id === userId);
        if (!u || !u.phone) return { ok: false, error: "No signup in progress." };
        u.code = makeCode();
        saveUser(u);
        return { ok: true, data: { channel: "email", sentTo: u.email, demoCode: u.code } };
      },

      async signIn({ email, password }: Credentials): Promise<Result<Session>> {
        const clean = email.trim().toLowerCase();
        const users = read<StoredUser[]>(USERS_KEY, []);
        const u = users.find((x) => x.email === clean);
        if (!u || u.password !== password) {
          return { ok: false, error: "That email and password don't match an account." };
        }
        write(SESSION_KEY, u.id);
        emit();
        return { ok: true, data: { user: publicUser(u) } };
      },

      // Demo mode can't send email, so we "arm" recovery for the address (if it
      // exists) and let /reset-password pick it up. We always resolve ok, mirroring
      // the live backend, so the UI never reveals which emails are registered.
      async requestPasswordReset(email: string): Promise<Result<VerificationChallenge>> {
        const clean = email.trim().toLowerCase();
        const users = read<StoredUser[]>(USERS_KEY, []);
        if (users.some((x) => x.email === clean)) write(RECOVERY_KEY, clean);
        return { ok: true, data: { channel: "email", sentTo: clean } };
      },

      async updatePassword(newPassword: string): Promise<Result<Session>> {
        if (!newPassword || newPassword.length < 8) {
          return { ok: false, error: "Password must be at least 8 characters." };
        }
        // Prefer the armed recovery target; fall back to the signed-in user.
        const recoveryEmail = read<string | null>(RECOVERY_KEY, null);
        const users = read<StoredUser[]>(USERS_KEY, []);
        const u =
          (recoveryEmail && users.find((x) => x.email === recoveryEmail)) ||
          users.find((x) => x.id === read<string | null>(SESSION_KEY, null));
        if (!u) return { ok: false, error: "Your reset link has expired. Please request a new one." };
        u.password = newPassword;
        saveUser(u);
        localStorage.removeItem(RECOVERY_KEY);
        write(SESSION_KEY, u.id);
        emit();
        return { ok: true, data: { user: publicUser(u) } };
      },

      async signOut() {
        localStorage.removeItem(SESSION_KEY);
        emit();
      },

      onChange(listener: AuthListener) {
        listeners.add(listener);
        return () => listeners.delete(listener);
      },
    },

    diagnostics: {
      async list(): Promise<Result<SavedDiagnostic[]>> {
        const userId = requireUserId();
        if (!userId) return { ok: false, error: "You need to sign in first." };
        const all = read<SavedDiagnostic[]>(DIAG_KEY, []);
        const mine = all
          .filter((d) => d.userId === userId)
          .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
        return { ok: true, data: mine };
      },

      async get(id: string): Promise<Result<SavedDiagnostic>> {
        const userId = requireUserId();
        if (!userId) return { ok: false, error: "You need to sign in first." };
        const all = read<SavedDiagnostic[]>(DIAG_KEY, []);
        const found = all.find((d) => d.id === id && d.userId === userId);
        return found ? { ok: true, data: found } : { ok: false, error: "Diagnostic not found." };
      },

      async create(input: DiagnosticInput): Promise<Result<SavedDiagnostic>> {
        const userId = requireUserId();
        if (!userId) return { ok: false, error: "You need to sign in first." };
        const now = new Date().toISOString();
        const record: SavedDiagnostic = { ...input, id: makeId(), userId, createdAt: now, updatedAt: now };
        const all = read<SavedDiagnostic[]>(DIAG_KEY, []);
        all.push(record);
        write(DIAG_KEY, all);
        return { ok: true, data: record };
      },

      async update(id: string, input: DiagnosticInput): Promise<Result<SavedDiagnostic>> {
        const userId = requireUserId();
        if (!userId) return { ok: false, error: "You need to sign in first." };
        const all = read<SavedDiagnostic[]>(DIAG_KEY, []);
        const idx = all.findIndex((d) => d.id === id && d.userId === userId);
        if (idx === -1) return { ok: false, error: "Diagnostic not found." };
        const updated: SavedDiagnostic = { ...all[idx], ...input, updatedAt: new Date().toISOString() };
        all[idx] = updated;
        write(DIAG_KEY, all);
        return { ok: true, data: updated };
      },

      async remove(id: string): Promise<Result<null>> {
        const userId = requireUserId();
        if (!userId) return { ok: false, error: "You need to sign in first." };
        const all = read<SavedDiagnostic[]>(DIAG_KEY, []);
        const next = all.filter((d) => !(d.id === id && d.userId === userId));
        write(DIAG_KEY, next);
        return { ok: true, data: null };
      },
    },

    // Demo mode stores requests in this browser only. In live mode they land in
    // Supabase and the admin inbox reads them back (see supabase.ts + schema.sql).
    consultations: {
      async submit(input: ConsultationInput): Promise<Result<{ id: string }>> {
        if (!input.name?.trim() || !input.email?.trim() || !input.objective?.trim()) {
          return { ok: false, error: "Name, email, and objective are required." };
        }
        const record: ConsultationRequest = {
          ...input,
          id: makeId(),
          status: "new",
          createdAt: new Date().toISOString(),
          userId: requireUserId(),
        };
        const all = read<ConsultationRequest[]>(CONSULT_KEY, []);
        all.push(record);
        write(CONSULT_KEY, all);
        return { ok: true, data: { id: record.id } };
      },

      async list(): Promise<Result<ConsultationRequest[]>> {
        // Demo has no roles — the local admin page shows everything in this browser.
        const all = read<ConsultationRequest[]>(CONSULT_KEY, []);
        const sorted = [...all].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
        return { ok: true, data: sorted };
      },

      async updateStatus(id: string, status: ConsultationStatus): Promise<Result<null>> {
        const all = read<ConsultationRequest[]>(CONSULT_KEY, []);
        const idx = all.findIndex((r) => r.id === id);
        if (idx === -1) return { ok: false, error: "Request not found." };
        all[idx] = { ...all[idx], status };
        write(CONSULT_KEY, all);
        return { ok: true, data: null };
      },
    },

    // Demo analytics live in this browser only. Events accumulate in
    // localStorage (bounded), and overview() aggregates them alongside the
    // demo users + consultations using the same maths as the live backend.
    analytics: {
      async track(input: AnalyticsEventInput): Promise<void> {
        try {
          const all = read<RawAnalyticsEvent[]>(ANALYTICS_KEY, []);
          all.push({
            event: input.event,
            sessionId: input.sessionId,
            visitorId: input.visitorId,
            path: input.path,
            language: input.language,
            createdAt: new Date().toISOString(),
          });
          // Keep only the most recent events so the demo store can't grow forever.
          const trimmed = all.length > ANALYTICS_CAP ? all.slice(all.length - ANALYTICS_CAP) : all;
          write(ANALYTICS_KEY, trimmed);
        } catch {
          /* analytics must never break the app */
        }
      },

      async overview(days = 30): Promise<Result<AnalyticsOverview>> {
        const events = read<RawAnalyticsEvent[]>(ANALYTICS_KEY, []);
        const storedUsers = read<StoredUser[]>(USERS_KEY, []);
        const users: AnalyticsUser[] = storedUsers.map((u) => ({
          id: u.id, email: u.email, name: u.name, createdAt: u.createdAt ?? "",
        }));
        const consultations = read<ConsultationRequest[]>(CONSULT_KEY, []);
        return {
          ok: true,
          data: buildOverview({ events, users, consultations, days, now: new Date() }),
        };
      },
    },
  };
}
