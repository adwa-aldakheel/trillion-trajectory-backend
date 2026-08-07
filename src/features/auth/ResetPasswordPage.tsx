import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useLang } from "@/context/LangContext";
import { Container, Button, Field, TextInput } from "@/components/ui";
import { AbtakerSeal } from "@/components/Logo";

// Landing page for the password-reset email link. supabase-js parses the
// recovery token out of the URL on load and opens a temporary session; this
// page then collects a new password and calls updatePassword(). If the link is
// invalid or expired, Supabase appends an `error` to the URL hash instead — we
// detect that and offer to request a fresh link.
export function ResetPasswordPage() {
  const { updatePassword } = useAuth();
  const { t } = useLang();
  const a = t.ui.auth;
  const navigate = useNavigate();

  // Read the hash once, before supabase-js has a chance to clear it.
  const [linkError] = useState(() => {
    const hash = window.location.hash.startsWith("#") ? window.location.hash.slice(1) : "";
    const params = new URLSearchParams(hash);
    return params.get("error") || params.get("error_code");
  });

  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  // Clean the recovery token out of the address bar so it isn't left in history.
  useEffect(() => {
    if (!linkError && window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname);
    }
  }, [linkError]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (password.length < 8) { setError(a.passwordTooShort); return; }
    if (password !== confirm) { setError(a.passwordsNoMatch); return; }
    setBusy(true);
    const res = await updatePassword(password);
    setBusy(false);
    if (res.ok) setDone(true);
    else setError(res.error);
  };

  return (
    <Container className="flex min-h-[70vh] items-center justify-center py-16">
      <div className="w-full max-w-md rounded-2xl border border-sand bg-paper p-7 shadow-xl">
        <div className="mb-4 flex items-center gap-2.5">
          <AbtakerSeal size={28} />
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-rust">{a.resetEyebrow}</span>
        </div>

        {linkError ? (
          <>
            <h1 className="mb-2 font-serif text-2xl text-ink">{a.resetInvalidTitle}</h1>
            <p className="mb-6 text-sm text-mud">{a.resetInvalidSub}</p>
            <Button className="w-full" onClick={() => navigate("/")}>{a.resetRequestNew}</Button>
          </>
        ) : done ? (
          <>
            <h1 className="mb-2 font-serif text-2xl text-ink">{a.resetDoneTitle}</h1>
            <p className="mb-6 text-sm text-mud">{a.resetDoneSub}</p>
            <Button className="w-full" onClick={() => navigate("/dashboard")}>{a.resetContinue}</Button>
          </>
        ) : (
          <>
            <h1 className="mb-2 font-serif text-2xl text-ink">{a.resetTitle}</h1>
            <p className="mb-5 text-sm text-mud">{a.resetSub}</p>
            <form onSubmit={submit} className="space-y-4">
              <Field label={a.newPassword}>
                <TextInput type="password" autoComplete="new-password" value={password}
                  onChange={(e) => setPassword(e.target.value)} required placeholder="••••••••" />
              </Field>
              <Field label={a.confirmPassword}>
                <TextInput type="password" autoComplete="new-password" value={confirm}
                  onChange={(e) => setConfirm(e.target.value)} required placeholder="••••••••" />
              </Field>
              {error && <p className="text-sm text-clay">{error}</p>}
              <Button type="submit" disabled={busy} className="w-full">
                {busy ? a.updatingPassword : a.updatePasswordCta}
              </Button>
            </form>
          </>
        )}
      </div>
    </Container>
  );
}
