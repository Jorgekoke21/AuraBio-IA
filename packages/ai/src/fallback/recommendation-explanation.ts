import type { RecommendationItem, RiskFlag } from "@aurabio/core/recommendation-engine/types";

type LocalExplanationInput = {
  summary: string;
  riskFlags: RiskFlag[];
  recommendations: RecommendationItem[];
  disclaimer: string;
};

export function generateLocalRecommendationExplanation(input: LocalExplanationInput) {
  return [
    input.summary,
    "La selección prioriza suplementos con evidencia razonable para tu objetivo y descarta opciones con mayor incertidumbre cuando hay señales que requieren prudencia.",
    input.riskFlags.length
      ? `Se han tenido en cuenta estas señales de tus respuestas: ${input.riskFlags.map((flag) => flag.replaceAll("_", " ")).join(", ")}.`
      : "No se han detectado alertas relevantes en tus respuestas.",
    input.disclaimer,
  ].join(" ");
}
