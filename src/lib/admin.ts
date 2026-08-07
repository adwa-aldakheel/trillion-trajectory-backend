// ─────────────────────────────────────────────────────────────
// Who counts as an ABtaker admin (can see the consultation inbox).
//
// The list comes from VITE_ADMIN_EMAILS (comma-separated) with a sensible
// default. This gates the /admin ROUTE in the UI; the real enforcement lives
// in Supabase Row Level Security (see supabase/schema.sql), which must list
// the SAME emails so a non-admin can't read the table even by API.
// ─────────────────────────────────────────────────────────────

const DEFAULT_ADMINS = ["adwa@falak.sa"];

const ADMIN_EMAILS: string[] = (import.meta.env.VITE_ADMIN_EMAILS ?? "")
  .split(",")
  .map((e: string) => e.trim().toLowerCase())
  .filter(Boolean);

const ADMINS = ADMIN_EMAILS.length ? ADMIN_EMAILS : DEFAULT_ADMINS.map((e) => e.toLowerCase());

export function isAdmin(email: string | null | undefined): boolean {
  if (!email) return false;
  return ADMINS.includes(email.trim().toLowerCase());
}
