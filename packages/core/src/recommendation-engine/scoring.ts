import type { AssessmentAnswer, HealthGoal, Supplement } from "./types";

export function getMainGoal(answers: AssessmentAnswer[]): HealthGoal {
  const rawGoal = answers.find((answer) => answer.questionKey === "main_goal")?.answerValue;
  const allowed: HealthGoal[] = ["bajar_grasa", "ganar_musculo", "energia", "sueno", "longevidad", "bienestar"];
  return allowed.includes(rawGoal as HealthGoal) ? (rawGoal as HealthGoal) : "bienestar";
}

export function scoreSupplement(supplement: Supplement, answers: AssessmentAnswer[]) {
  const mainGoal = getMainGoal(answers);
  const byKey = new Map(answers.map((answer) => [answer.questionKey, answer.answerValue]));
  let score = supplement.goals.includes(mainGoal) ? 55 : 18;

  // Ajustes transparentes del MVP: suben la puntuación cuando una respuesta apoya un objetivo concreto.
  if (byKey.get("sleep_quality") !== "buena" && ["magnesio-bisglicinato", "l-teanina", "melatonina"].includes(supplement.slug)) score += 18;
  if (byKey.get("stress") === "alto" && ["l-teanina", "magnesio-bisglicinato"].includes(supplement.slug)) score += 16;
  if (byKey.get("activity") === "alto" && ["creatina-monohidrato", "proteina-whey-vegetal", "electrolitos"].includes(supplement.slug)) score += 16;
  if (byKey.get("diet") === "plant_based" && ["proteina-whey-vegetal", "complejo-b", "omega-3-epa-dha"].includes(supplement.slug)) score += 12;
  if (byKey.get("hydration") === "sudoracion_alta" && supplement.slug === "electrolitos") score += 18;
  if (supplement.evidenceLevel === "A") score += 8;
  if (supplement.evidenceLevel === "C") score -= 8;

  return Math.max(0, Math.min(100, score));
}

export function reasonFor(supplement: Supplement, answers: AssessmentAnswer[]) {
  const mainGoal = getMainGoal(answers);
  if (supplement.goals.includes(mainGoal)) return `${supplement.name} encaja con tu objetivo principal y pasa el filtro de seguridad inicial.`;
  return `${supplement.name} se incluye como soporte de base por su relación con hábitos, energía o bienestar general.`;
}
