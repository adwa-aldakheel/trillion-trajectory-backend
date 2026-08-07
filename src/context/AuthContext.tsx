import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { backend } from "@/lib/backend";
import type {
  AuthUser, Credentials, Result, Session, VerificationChallenge,
} from "@/lib/backend/contract";

interface AuthContextValue {
  user: AuthUser | null;
  loading: boolean;
  isDemo: boolean;
  signUp: (creds: Credentials) => Promise<Result<VerificationChallenge>>;
  verify: (code: string) => Promise<Result<Session>>;
  resendCode: () => Promise<Result<VerificationChallenge>>;
  signIn: (creds: Credentials) => Promise<Result<Session>>;
  requestPasswordReset: (email: string) => Promise<Result<VerificationChallenge>>;
  updatePassword: (newPassword: string) => Promise<Result<Session>>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    backend.auth.getSession().then((session) => {
      if (!active) return;
      setUser(session?.user ?? null);
      setLoading(false);
    });
    const unsubscribe = backend.auth.onChange((session) => {
      setUser(session?.user ?? null);
    });
    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      loading,
      isDemo: backend.mode === "demo",
      signUp: (creds) => backend.auth.signUp(creds),
      verify: (code) => backend.auth.verify(code),
      resendCode: () => backend.auth.resendCode(),
      signIn: (creds) => backend.auth.signIn(creds),
      requestPasswordReset: (email) => backend.auth.requestPasswordReset(email),
      updatePassword: (newPassword) => backend.auth.updatePassword(newPassword),
      signOut: () => backend.auth.signOut(),
    }),
    [user, loading],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
