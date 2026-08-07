import { useLocation } from "react-router-dom";
import { Container, Eyebrow } from "@/components/ui";
import { ConsultationForm } from "@/components/ConsultationForm";
import { useLang } from "@/context/LangContext";

// The consulting landing + booking page. CTAs on the results page route here,
// optionally carrying a snapshot of the visitor's diagnostic (altitude / ABI /
// route) so the consultant has context and the form is pre-framed.
interface ConsultNavState {
  diagnosticContext?: string;
  company?: string;
}

export function ConsultPage() {
  const { t } = useLang();
  const cf = t.ui.consult;
  const { state } = useLocation();
  const nav = (state ?? {}) as ConsultNavState;

  const values = [cf.value1, cf.value2, cf.value3];

  return (
    <div>
      {/* Hero */}
      <div className="bg-ink">
        <Container className="py-14 sm:py-16">
          <div className="max-w-3xl">
            <Eyebrow>{cf.eyebrow}</Eyebrow>
            <h1 className="mb-4 font-serif text-3xl leading-tight text-paper sm:text-4xl">{cf.title}</h1>
            <p className="text-lg leading-relaxed text-wheat">{cf.sub}</p>
          </div>
        </Container>
      </div>

      <Container className="py-12">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]">
          {/* What you get */}
          <aside>
            <h2 className="mb-4 font-serif text-xl font-semibold text-ink">{cf.valueTitle}</h2>
            <ul className="space-y-4">
              {values.map((v, i) => (
                <li key={i} className="flex gap-3">
                  <span className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-teal/15 text-xs font-bold text-teal">
                    {i + 1}
                  </span>
                  <span className="text-sm leading-relaxed text-mud">{v}</span>
                </li>
              ))}
            </ul>
          </aside>

          {/* The form */}
          <div className="rounded-2xl border border-sand bg-cream/40 p-6 sm:p-8">
            <h2 className="mb-1.5 font-serif text-xl font-semibold text-ink">{cf.formTitle}</h2>
            <p className="mb-6 text-sm leading-relaxed text-stone">{cf.formSub}</p>
            <ConsultationForm
              source={nav.diagnosticContext ? "results" : "consult"}
              diagnosticContext={nav.diagnosticContext}
              defaultCompany={nav.company}
            />
          </div>
        </div>
      </Container>
    </div>
  );
}
