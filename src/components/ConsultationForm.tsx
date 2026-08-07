import { useState, type ReactNode } from "react";
import { backend } from "@/lib/backend";
import type { ConsultationInput } from "@/lib/backend/contract";
import { useAuth } from "@/context/AuthContext";
import { useLang } from "@/context/LangContext";

// The rich booking form on the /consult page. Writes through
// backend.consultations.submit, so requests land in the same place (Supabase
// in live mode, this browser in demo mode).

interface Props {
  /** Where this instance lives — stored on the request for the admin. */
  source: string;
  /** Optional snapshot of the visitor's diagnostic to attach for context. */
  diagnosticContext?: string;
  /** Prefill the company field (e.g. from the working diagnostic). */
  defaultCompany?: string;
}

type FieldState = {
  name: string; email: string; phone: string; company: string; role: string;
  website: string; companySize: string; sessionType: string; timeline: string;
  objective: string; brief: string; consent: boolean;
};

const EMPTY: FieldState = {
  name: "", email: "", phone: "", company: "", role: "",
  website: "", companySize: "", sessionType: "", timeline: "",
  objective: "", brief: "", consent: false,
};

const inputCls =
  "w-full rounded-lg border border-sand bg-white px-3.5 py-2.5 text-sm text-ink outline-none focus:border-rust focus:ring-2 focus:ring-rust/20";

export function ConsultationForm({ source, diagnosticContext, defaultCompany }: Props) {
  const { t } = useLang();
  const { user } = useAuth();
  const cf = t.ui.consult;

  const [f, setF] = useState<FieldState>({
    ...EMPTY,
    email: user?.email ?? "",
    name: user?.name ?? "",
    phone: user?.phone ?? "",
    company: defaultCompany ?? "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const set = (k: keyof FieldState, v: string | boolean) => setF((prev) => ({ ...prev, [k]: v }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!f.name.trim() || !f.email.trim() || !f.objective.trim() || !f.brief.trim()) {
      setError(cf.required);
      return;
    }
    setSubmitting(true);
    const input: ConsultationInput = {
      name: f.name, email: f.email, phone: f.phone, company: f.company,
      role: f.role, website: f.website, companySize: f.companySize,
      sessionType: f.sessionType, timeline: f.timeline,
      objective: f.objective, brief: f.brief,
      diagnosticContext, source, language: t.dir === "rtl" ? "ar" : "en",
    };
    const res = await backend.consultations.submit(input);
    setSubmitting(false);
    if (res.ok) {
      setDone(true);
      setF({ ...EMPTY });
    } else {
      setError(res.error || cf.errorGeneric);
    }
  };

  if (done) {
    return (
      <div className="rounded-2xl border border-teal/30 bg-teal/5 p-8 text-center">
        <div className="mb-2 font-serif text-lg font-semibold text-teal">{cf.successTitle}</div>
        <p className="mx-auto max-w-md text-sm leading-relaxed text-mud">{cf.successBody}</p>
        <button type="button" onClick={() => setDone(false)} className="mt-4 text-sm font-semibold text-rust hover:underline">
          {cf.successAgain}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-5">
      {diagnosticContext && (
        <div className="rounded-lg border border-rust/25 bg-oat px-4 py-3 text-sm">
          <span className="font-semibold text-rust">{cf.contextLabel}: </span>
          <span className="text-mud">{diagnosticContext}</span>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label={cf.name} required>
          <input className={inputCls} placeholder={cf.namePh} value={f.name} onChange={(e) => set("name", e.target.value)} />
        </FormField>
        <FormField label={cf.email} required>
          <input className={inputCls} type="email" placeholder={cf.emailPh} value={f.email} onChange={(e) => set("email", e.target.value)} />
        </FormField>
        <FormField label={cf.phone}>
          <input className={inputCls} placeholder={cf.phonePh} value={f.phone} onChange={(e) => set("phone", e.target.value)} />
        </FormField>
        <FormField label={cf.company}>
          <input className={inputCls} placeholder={cf.companyPh} value={f.company} onChange={(e) => set("company", e.target.value)} />
        </FormField>
        <FormField label={cf.role}>
          <input className={inputCls} placeholder={cf.rolePh} value={f.role} onChange={(e) => set("role", e.target.value)} />
        </FormField>
        <FormField label={cf.website}>
          <input className={inputCls} placeholder={cf.websitePh} value={f.website} onChange={(e) => set("website", e.target.value)} />
        </FormField>
        <FormField label={cf.size}>
          <select className={inputCls} value={f.companySize} onChange={(e) => set("companySize", e.target.value)}>
            <option value="">{cf.sizePick}</option>
            <option value={cf.size1}>{cf.size1}</option>
            <option value={cf.size2}>{cf.size2}</option>
            <option value={cf.size3}>{cf.size3}</option>
            <option value={cf.size4}>{cf.size4}</option>
            <option value={cf.size5}>{cf.size5}</option>
          </select>
        </FormField>
        <FormField label={cf.sessionType}>
          <select className={inputCls} value={f.sessionType} onChange={(e) => set("sessionType", e.target.value)}>
            <option value="">{cf.typePick}</option>
            <option value={cf.typeLocator}>{cf.typeLocator}</option>
            <option value={cf.typeRoute}>{cf.typeRoute}</option>
            <option value={cf.typeFull}>{cf.typeFull}</option>
            <option value={cf.typeUnsure}>{cf.typeUnsure}</option>
          </select>
        </FormField>
        <FormField label={cf.timing}>
          <select className={inputCls} value={f.timeline} onChange={(e) => set("timeline", e.target.value)}>
            <option value="">{cf.timingPick}</option>
            <option value={cf.timing1}>{cf.timing1}</option>
            <option value={cf.timing2}>{cf.timing2}</option>
            <option value={cf.timing3}>{cf.timing3}</option>
          </select>
        </FormField>
      </div>

      <FormField label={cf.objective} required>
        <textarea className={`${inputCls} min-h-[96px] resize-y`} placeholder={cf.objectivePh} value={f.objective} onChange={(e) => set("objective", e.target.value)} />
      </FormField>
      <FormField label={cf.brief} required>
        <textarea className={`${inputCls} min-h-[110px] resize-y`} placeholder={cf.briefPh} value={f.brief} onChange={(e) => set("brief", e.target.value)} />
      </FormField>

      <label className="flex items-start gap-2.5 text-sm text-mud">
        <input type="checkbox" className="mt-0.5 h-4 w-4 accent-rust" checked={f.consent} onChange={(e) => set("consent", e.target.checked)} />
        <span>{cf.consent}</span>
      </label>

      {error && <p className="text-sm font-medium text-clay">{error}</p>}

      <button
        type="submit"
        disabled={submitting || !f.consent}
        className="rounded-lg bg-rust px-7 py-3 text-sm font-semibold text-cream transition hover:bg-rust/90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {submitting ? cf.submitting : cf.submit}
      </button>
    </form>
  );
}

function FormField({ label, required, children }: { label: string; required?: boolean; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-ink/80">
        {label}{required && <span className="text-clay"> *</span>}
      </span>
      {children}
    </label>
  );
}
