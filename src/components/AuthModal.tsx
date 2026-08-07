import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useLang } from "@/context/LangContext";
import { Button, Field, TextInput } from "./ui";
import { AbtakerSeal } from "./Logo";

// One modal for signing in and for the reworked signup:
//   Step 1 (details): name, email, phone, password → sends a code.
//   Step 2 (verify):  6-digit code → verifies and grants full access.
export function AuthModal({
  open,
  intent = "signup",
  onClose,
  onSuccess,
}: {
  open: boolean;
  intent?: "signup" | "signin";
  onClose: () => void;
  onSuccess?: () => void;
}) {
  const { signUp, verify, resendCode, signIn, requestPasswordReset, isDemo } = useAuth();
  const { t } = useLang();
  const a = t.ui.auth;
  const [mode, setMode] = useState<"signup" | "signin">(intent);
  const [step, setStep] = useState<"details" | "verify" | "forgot">("details");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");

  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (open) {
      setMode(intent);
      setStep("details");
      setError(null);
      setNotice(null);
      setCode("");
    }
  }, [open, intent]);

  if (!open) return null;

  const submitDetails = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    setNotice(null);
    if (mode === "signin") {
      const res = await signIn({ email, password });
      setBusy(false);
      if (res.ok) { onClose(); onSuccess?.(); } else setError(res.error);
      return;
    }
    const res = await signUp({ name, email, phone, password });
    setBusy(false);
    if (res.ok) {
      setStep("verify");
      setNotice(res.data.demoCode ? `${a.demoCodePrefix} ${res.data.demoCode}` : `${a.codeSentPrefix} ${res.data.sentTo}.`);
    } else setError(res.error);
  };

  const submitCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const res = await verify(code);
    setBusy(false);
    if (res.ok) { onClose(); onSuccess?.(); } else setError(res.error);
  };

  const resend = async () => {
    setError(null);
    const res = await resendCode();
    if (res.ok) setNotice(res.data.demoCode ? `${a.demoCodePrefix} ${res.data.demoCode}` : `${a.codeSentPrefix} ${res.data.sentTo}.`);
    else setError(res.error);
  };

  const submitForgot = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    setNotice(null);
    const res = await requestPasswordReset(email);
    setBusy(false);
    // Always a success notice — we never reveal whether the email is registered.
    if (res.ok) setNotice(a.resetSent);
    else setError(res.error);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 p-4" onClick={onClose}>
      <div className="w-full max-w-md rounded-2xl bg-paper p-7 shadow-xl" onClick={(ev) => ev.stopPropagation()}>
        <div className="mb-4 flex items-center gap-2.5">
          <AbtakerSeal size={28} />
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-rust">
            {step === "verify" ? a.verifyEyebrow : step === "forgot" ? a.resetEyebrow : mode === "signup" ? a.join : a.welcome}
          </span>
        </div>

        {step === "details" && (
          <>
            <h2 className="mb-5 font-serif text-2xl text-ink">{mode === "signup" ? a.createTitle : a.signInTitle}</h2>
            <form onSubmit={submitDetails} className="space-y-4">
              {mode === "signup" && (
                <Field label={a.fullName}>
                  <TextInput value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder={a.namePlaceholder} required />
                </Field>
              )}
              <Field label={a.email}>
                <TextInput type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="you@company.com" />
              </Field>
              {mode === "signup" && (
                <Field label={a.phone}>
                  <TextInput type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} required placeholder={a.phonePlaceholder} />
                </Field>
              )}
              <Field label={a.password}>
                <TextInput type="password" autoComplete={mode === "signup" ? "new-password" : "current-password"} value={password} onChange={(e) => setPassword(e.target.value)} required placeholder="••••••••" />
              </Field>

              {error && <p className="text-sm text-clay">{error}</p>}

              <Button type="submit" disabled={busy} className="w-full">
                {busy ? a.oneMoment : mode === "signup" ? a.sendCode : a.signIn}
              </Button>
            </form>

            {mode === "signin" && (
              <button
                className="mt-3 w-full text-center text-sm text-rust hover:text-ink"
                onClick={() => { setStep("forgot"); setError(null); setNotice(null); }}
              >
                {a.forgotLink}
              </button>
            )}

            <button className="mt-4 w-full text-center text-sm text-stone hover:text-ink"
              onClick={() => { setMode(mode === "signup" ? "signin" : "signup"); setError(null); }}>
              {mode === "signup" ? a.haveAccount : a.needAccount}
            </button>
          </>
        )}

        {step === "verify" && (
          <>
            <h2 className="mb-2 font-serif text-2xl text-ink">{a.verifyTitle}</h2>
            <p className="mb-5 text-sm text-mud">{a.verifySub}</p>
            <form onSubmit={submitCode} className="space-y-4">
              <Field label={a.codeLabel}>
                <TextInput inputMode="numeric" value={code} onChange={(e) => setCode(e.target.value)} placeholder={a.codePlaceholder} maxLength={6} required />
              </Field>
              {notice && <p className="rounded-lg bg-teal/10 px-3 py-2 text-sm text-teal">{notice}</p>}
              {error && <p className="text-sm text-clay">{error}</p>}
              <Button type="submit" disabled={busy} className="w-full">{busy ? a.verifying : a.verifyContinue}</Button>
            </form>
            <button className="mt-4 w-full text-center text-sm text-stone hover:text-ink" onClick={resend}>{a.resend}</button>
          </>
        )}

        {step === "forgot" && (
          <>
            <h2 className="mb-2 font-serif text-2xl text-ink">{a.forgotTitle}</h2>
            <p className="mb-5 text-sm text-mud">{a.forgotSub}</p>
            <form onSubmit={submitForgot} className="space-y-4">
              <Field label={a.email}>
                <TextInput type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="you@company.com" />
              </Field>
              {notice && <p className="rounded-lg bg-teal/10 px-3 py-2 text-sm text-teal">{notice}</p>}
              {error && <p className="text-sm text-clay">{error}</p>}
              <Button type="submit" disabled={busy} className="w-full">{busy ? a.sendingReset : a.sendResetLink}</Button>
            </form>
            <button className="mt-4 w-full text-center text-sm text-stone hover:text-ink"
              onClick={() => { setStep("details"); setMode("signin"); setError(null); setNotice(null); }}>
              {a.backToSignIn}
            </button>
          </>
        )}

        {isDemo && step === "details" && (
          <p className="mt-5 rounded-lg bg-ink/5 px-3 py-2 text-center text-[12px] leading-5 text-stone">{a.demoNote}</p>
        )}
      </div>
    </div>
  );
}
