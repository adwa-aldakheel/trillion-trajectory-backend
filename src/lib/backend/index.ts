// ─────────────────────────────────────────────────────────────
// Picks the backend automatically:
//   • If VITE_SUPABASE_URL + VITE_SUPABASE_ANON_KEY are set → LIVE backend.
//   • Otherwise → DEMO backend (browser-only), so the app always runs.
// The rest of the app imports `backend` from here and never cares which.
// ─────────────────────────────────────────────────────────────

import type { Backend } from "./contract";
import { createLocalBackend } from "./local";
import { createSupabaseBackend } from "./supabase";

const url = import.meta.env.VITE_SUPABASE_URL?.trim();
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim();

export const backend: Backend =
  url && anonKey ? createSupabaseBackend(url, anonKey) : createLocalBackend();

export const isLive = backend.mode === "live";

export * from "./contract";
