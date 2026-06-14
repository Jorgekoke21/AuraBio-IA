import { goalLabels } from "../data/assessment";
import type { AssessmentProfile, RecommendationResult } from "./types";
import { getMainGoal, reasonFor, scoreSupplement } from "./scoring";
import { detectRiskFlags, getRiskLevel, isSupplementAllowed, warningFor } from "./safety-rules";
import { supplementDatabase } from "./supplement-database";

const disclaimer =
  "Esta información no es un diagnóstico médico ni sustituye la consulta con un profesional sanitario. No cambies medicación ni inicies protocolos si tienes condiciones médicas sin consultar.";

type ExplanationInput = Pick<RecommendationResult, "summary" | "riskFlags" | "recommendations" | "disclaimer">;

type ExplanationOutput = string | { text: string; source: "openai" | "local" };

type RecommendationOptions = {
  generateExplanation?: (input: ExplanationInput) => Promise<ExplanationOutput>;
};

export async function generateRecommendation(profile: AssessmentProfile, options: RecommendationOptions = {}): Promise<RecommendationResult> {
  const answers = profile.answers;
  const mainGoal = profile.mainGoal ?? getMainGoal(answers);
  const riskFlags = detectRiskFlags(answers);
  const riskLevel = getRiskLevel(riskFlags);
  const recommendations = supplementDatabase
    .filter((supplement) => isSupplementAllowed(supplement, riskFlags))
    .map((supplement) => ({
      supplement,
      score: scoreSupplement(supplement, answers),
      reason: reasonFor(supplement, answers),
      warning: warningFor(supplement, riskFlags),
      evidenceLevel: supplement.evidenceLevel,
    }))
    .filter((item) => item.score >= 50)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);

  const summary = `Tu perfil apunta a ${goalLabels[mainGoal].toLowerCase()} con riesgo ${riskLevel}. Las recomendaciones se filtran por seguridad antes de redactar la explicación.`;
  const explanation = options.generateExplanation
    ? await options.generateExplanation({ summary, riskFlags, recommendations, disclaimer })
    : `${summary} ${disclaimer}`;
  const aiReasoning = typeof explanation === "string" ? explanation : explanation.text;
  const aiSource = typeof explanation === "string" ? ("local" as const) : explanation.source;

  return {
    summary,
    profileSummary: `${profile.age ? `${profile.age} años` : "Edad no indicada"} · ${profile.sex ?? "sexo no indicado"} · ${goalLabels[mainGoal]}`,
    mainGoal,
    riskLevel,
    riskFlags,
    recommendations,
    habits: [
      "Priorizar 7-9 horas de sueño y un horario estable.",
      "Mantener proteína e hidratación suficientes antes de suplementar.",
      "Revisar analíticas relevantes con un profesional sanitario si hay síntomas o medicación.",
    ],
    aiReasoning,
    aiSource,
    disclaimer,
  };
}
