import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useLang } from "@/context/LangContext";
import { isAdmin } from "@/lib/admin";
import { Nav } from "./Nav";
import { Container } from "./ui";

function DemoBanner() {
  const { isDemo } = useAuth();
  const { t } = useLang();
  if (!isDemo) return null;
  return (
    <div className="no-print bg-ink text-cream">
      <Container className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 py-2 text-center text-[12.5px]">
        <span className="text-cream/90">{t.ui.common.demoBanner}</span>
      </Container>
    </div>
  );
}

function Footer() {
  const { t } = useLang();
  const { user } = useAuth();
  const cf = t.ui.consult;
  const cm = t.ui.common;
  return (
    <footer className="no-print mt-20 border-t border-sand bg-cream/40">
      <Container className="py-12">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.8fr_1.1fr]">
          {/* Brand */}
          <div>
            <div className="mb-2 font-serif text-lg font-semibold text-ink">{t.brand}</div>
            <p className="text-sm text-stone">{cm.footerTagline}</p>
            <p className="mt-3 text-xs text-stone/70">{cm.footerAffiliation}</p>
          </div>

          {/* Explore */}
          <nav>
            <div className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-stone">{cm.footerNavHeading}</div>
            <ul className="space-y-2 text-sm text-mud">
              <li><Link to="/library" className="hover:text-ink">{t.navLibrary}</Link></li>
              <li><Link to="/diagnostic" className="hover:text-ink">{t.navDiagnostic}</Link></li>
              <li><Link to="/ebook" className="hover:text-ink">{t.navEbook}</Link></li>
              <li><Link to="/consult" className="font-semibold text-rust hover:underline">{cm.footerConsult}</Link></li>
              {isAdmin(user?.email) && (
                <li><Link to="/admin" className="text-stone/70 hover:text-ink">{t.ui.admin.title}</Link></li>
              )}
            </ul>
          </nav>

          {/* Work with us — CTA to the consultation page */}
          <div className="rounded-2xl bg-ink p-6">
            <div className="mb-1 text-xs font-bold uppercase tracking-[0.14em] text-gold">{cm.footerContactHeading}</div>
            <div className="mb-1 font-serif text-lg font-semibold text-paper">{cf.footerTitle}</div>
            <p className="mb-4 text-xs leading-relaxed text-wheat">{cf.footerSub}</p>
            <Link
              to="/consult"
              className="inline-block rounded-lg bg-gold px-5 py-2.5 text-sm font-bold text-ink hover:opacity-90"
            >
              {t.navConsult}
            </Link>
          </div>
        </div>

        <div className="mt-10 border-t border-sand pt-6 text-center text-xs text-stone/70">
          © {new Date().getFullYear()} {t.brand} · {cm.footerTagline}
        </div>
      </Container>
    </footer>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-full flex-col">
      <DemoBanner />
      <Nav />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
