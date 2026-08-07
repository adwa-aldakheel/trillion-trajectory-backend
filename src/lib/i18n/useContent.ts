import { useMemo } from "react";
import { useLang } from "@/context/LangContext";
import { getContent, type ContentBundle } from "./content";

// The current-language content bundle (framework, cases, e-book, phrases).
// The returned object also satisfies the engine's EngineCtx shape, so it can
// be passed straight into computeDiagnosis / diagnosisSentence / etc.
export function useContent(): ContentBundle {
  const { lang } = useLang();
  return useMemo(() => getContent(lang), [lang]);
}
