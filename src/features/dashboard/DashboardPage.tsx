import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Eyebrow, Card, Button, LinkButton, Tag } from "@/components/ui";
import { ConsultCta } from "@/components/ConsultCta";
import { backend } from "@/lib/backend";
import type { SavedDiagnostic } from "@/lib/backend/contract";
import { useDiagnostic } from "@/context/DiagnosticContext";
import { useLang } from "@/context/LangContext";
import { useContent } from "@/lib/i18n/useContent";
import { computeAltitude, computeDiagnosis } from "@/lib/engine";

export function DashboardPage() {
  const [items, setItems] = useState<SavedDiagnostic[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { loadSaved } = useDiagnostic();
  const { t } = useLang();
  const ds = t.ui.dash;
  const c = useContent();
  const navigate = useNavigate();

  const load = useCallback(async () => {
    const res = await backend.diagnostics.list();
    if (res.ok) setItems(res.data);
    else setError(res.error);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const open = (d: SavedDiagnostic) => {
    loadSaved(d);
    navigate("/results");
  };

  const edit = (d: SavedDiagnostic) => {
    loadSaved(d);
    navigate("/diagnostic");
  };

  const remove = async (d: SavedDiagnostic) => {
    const res = await backend.diagnostics.remove(d.id);
    if (res.ok) void load();
    else setError(res.error);
  };

  return (
    <Container className="py-12">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <Eyebrow>{ds.account}</Eyebrow>
          <h1 className="font-serif text-3xl text-ink">{ds.title}</h1>
        </div>
        <LinkButton to="/diagnostic" variant="primary">{ds.newDiagnostic}</LinkButton>
      </div>

      {error && <p className="mb-4 text-clay">{error}</p>}

      {items === null ? (
        <p className="text-stone">{ds.loading}</p>
      ) : items.length === 0 ? (
        <Card className="text-center">
          <p className="mb-4 text-ink/70">{ds.empty}</p>
          <LinkButton to="/diagnostic" variant="dark">{ds.startFirst}</LinkButton>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {items.map((d) => {
            const altitude = computeAltitude(d.locator, c.levels);
            const diag = computeDiagnosis(d.scores, altitude.level, c);
            return (
              <Card key={d.id} className="p-5">
                <div className="mb-2 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-serif text-lg text-ink">{d.title}</h3>
                    {d.companyName && <p className="text-sm text-stone">{d.companyName}</p>}
                  </div>
                  <Tag color={diag.route.color}>{diag.route.label}</Tag>
                </div>
                <div className="mb-4 flex gap-5 text-sm text-ink/70">
                  <span>{ds.altitude} <strong className="text-ink">L{altitude.level}</strong></span>
                  <span>{ds.index} <strong className="text-ink">{diag.tti.score}</strong></span>
                  <span className="text-stone">{new Date(d.updatedAt).toLocaleDateString()}</span>
                </div>
                <div className="flex gap-2">
                  <Button variant="dark" onClick={() => open(d)}>{ds.view}</Button>
                  <Button variant="outline" onClick={() => edit(d)}>{ds.edit}</Button>
                  <Button variant="ghost" className="ml-auto text-clay" onClick={() => remove(d)}>{ds.delete}</Button>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      <ConsultCta className="mt-10" />
    </Container>
  );
}
