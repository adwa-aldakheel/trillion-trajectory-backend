import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { AuthModal } from "@/components/AuthModal";

// Lets any component ask for the auth modal without prop-drilling.
// `openAuth` optionally runs a callback after a successful sign-in — e.g.
// "save the diagnostic once they're signed in".
interface UIContextValue {
  openAuth: (intent?: "signup" | "signin", onSuccess?: () => void) => void;
}

const UIContext = createContext<UIContextValue | null>(null);

export function UIProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [intent, setIntent] = useState<"signup" | "signin">("signup");
  const [onSuccess, setOnSuccess] = useState<(() => void) | undefined>(undefined);

  const openAuth = useCallback((i: "signup" | "signin" = "signup", cb?: () => void) => {
    setIntent(i);
    // store the callback in a wrapper so setState doesn't call it
    setOnSuccess(() => cb);
    setOpen(true);
  }, []);

  const value = useMemo<UIContextValue>(() => ({ openAuth }), [openAuth]);

  return (
    <UIContext.Provider value={value}>
      {children}
      <AuthModal
        open={open}
        intent={intent}
        onClose={() => setOpen(false)}
        onSuccess={() => onSuccess?.()}
      />
    </UIContext.Provider>
  );
}

export function useUI(): UIContextValue {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error("useUI must be used within UIProvider");
  return ctx;
}
