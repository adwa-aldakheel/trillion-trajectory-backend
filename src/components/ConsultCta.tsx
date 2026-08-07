import { Link } from "react-router-dom";
import { useLang } from "@/context/LangContext";

// A reusable "Request a Consultation" band. Dropped at the foot of the main
// pages so the consulting offer has a consistent, recognisable CTA everywhere.
// Every instance routes to the /consult page (the single request destination).
export function ConsultCta({ className = "" }: { className?: string }) {
  const { t } = useLang();
  const cf = t.ui.consult;
  return (
    <div className={`flex flex-wrap items-center justify-between gap-6 rounded-2xl bg-ink px-9 py-8 ${className}`}>
      <div className="max-w-[620px]">
        <div className="mb-1.5 text-xs font-bold uppercase tracking-[0.14em] text-gold">{cf.eyebrow}</div>
        <div className="mb-2 font-serif text-[24px] font-semibold text-paper">{cf.bandTitle}</div>
        <div className="text-[14px] leading-relaxed text-wheat">{cf.bandBody}</div>
      </div>
      <Link
        to="/consult"
        className="whitespace-nowrap rounded-[10px] bg-gold px-6 py-3.5 text-[15px] font-bold text-ink hover:opacity-90"
      >
        {t.navConsult}
      </Link>
    </div>
  );
}
