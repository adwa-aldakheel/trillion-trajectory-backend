import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useLang } from "@/context/LangContext";
import { useUI } from "@/context/UIContext";
import { AbtakerLogo } from "./Logo";

// Header for the ABtaker design: seal + wordmark logo, text nav links,
// language pill, sign-in / signed-in state, and the indigo "Start
// Diagnostic" button.
export function Nav() {
  const { t, toggle, lang } = useLang();
  const { user, signOut } = useAuth();
  const { openAuth } = useUI();
  const navigate = useNavigate();

  return (
    <header className="no-print sticky top-0 z-40 border-b border-sand bg-paper/[0.94] backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-content items-center justify-between px-5 py-4 sm:px-10">
        <Link to="/" aria-label={t.brand}>
          <AbtakerLogo />
        </Link>

        <div className="flex items-center gap-4 sm:gap-7">
          <Link to="/library" className="hidden text-sm font-medium text-mud hover:text-ink sm:inline">{t.navLibrary}</Link>
          <Link to="/diagnostic" className="hidden text-sm font-medium text-mud hover:text-ink sm:inline">{t.navDiagnostic}</Link>
          <Link to="/ebook" className="hidden text-sm font-medium text-mud hover:text-ink sm:inline">{t.navEbook}</Link>
          <Link to="/consult" className="hidden text-sm font-semibold text-rust hover:text-ink sm:inline">{t.navConsult}</Link>
          {user && <Link to="/dashboard" className="hidden text-sm font-medium text-mud hover:text-ink sm:inline">{t.navDashboard}</Link>}

          <button
            onClick={toggle}
            className="rounded-full border border-sand px-3 py-[5px] text-[13px] font-semibold text-stone hover:bg-ink/5"
            aria-label="Toggle language"
          >
            {lang === "en" ? "AR" : "EN"}
          </button>

          {user ? (
            <div className="flex items-center gap-3">
              <span className="hidden text-sm font-semibold text-teal lg:inline">{user.email}</span>
              <button onClick={() => signOut()} className="text-sm font-medium text-mud hover:text-ink">
                {t.signOut}
              </button>
            </div>
          ) : (
            <button onClick={() => openAuth("signin")} className="text-sm font-medium text-mud hover:text-ink">
              {t.signIn}
            </button>
          )}

          <button
            onClick={() => navigate("/diagnostic")}
            className="rounded-lg bg-rust px-5 py-2.5 text-sm font-semibold text-cream hover:bg-rust/90"
          >
            {t.startCta}
          </button>
        </div>
      </div>
    </header>
  );
}
