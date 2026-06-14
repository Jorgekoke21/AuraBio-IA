import type { AssessmentAnswer, RiskFlag, Supplement } from "./types";

// Catálogo completo de flags que puede emitir el motor; cualquier superficie
// que comunique "N reglas de seguridad" debe derivar N de aquí, no hardcodearlo.
export const riskFlagCatalog: RiskFlag[] = [
  "medicacion_actual",
  "tratamientos_medicos",
  "digestivo_intenso",
  "hormonal_sensible",
  "embarazo_lactancia",
  "consulta_recomendada",
];

const negativeAnswers = ["no", "ninguna", "ninguno", "no tomo medicacion", "no uso suplementos", "no sigo tratamientos", "sin consideraciones"];

const hasContent = (value?: string) => {
  if (!value) return false;
  const normalized = value.trim().toLowerCase();
  return Boolean(normalized.length > 0 && !negativeAnswers.includes(normalized) && !normalized.startsWith("no "));
};

export function detectRiskFlags(answers: AssessmentAnswer[]): RiskFlag[] {
  const byKey = new Map(answers.map((answer) => [answer.questionKey, answer.answerValue]));
  const flags = new Set<RiskFlag>();

  if (hasContent(byKey.get("medication"))) flags.add("medicacion_actual");
  if (hasContent(byKey.get("medical_treatments"))) flags.add("tratamientos_medicos");
  if (byKey.get("digestive_symptoms") === "fuertes") flags.add("digestivo_intenso");
  if (byKey.get("hormonal_health") === "sensible") flags.add("hormonal_sensible");
  if (byKey.get("hormonal_health") === "embarazo_lactancia") flags.add("embarazo_lactancia");
  if (flags.size > 0) flags.add("consulta_recomendada");

  return [...flags];
}

export function getRiskLevel(flags: RiskFlag[]): "bajo" | "moderado" | "alto" {
  if (flags.includes("embarazo_lactancia") || flags.includes("tratamientos_medicos")) return "alto";
  if (flags.length > 0) return "moderado";
  return "bajo";
}

export function isSupplementSlugAllowed(slug: string, flags: RiskFlag[]) {
  if (flags.includes("embarazo_lactancia")) {
    return !["ashwagandha", "melatonina", "nmn-resveratrol"].includes(slug);
  }
  if (flags.includes("hormonal_sensible") && slug === "ashwagandha") return false;
  if (flags.includes("digestivo_intenso") && slug === "probioticos") return false;
  return true;
}

export function isSupplementAllowed(supplement: Supplement, flags: RiskFlag[]) {
  return isSupplementSlugAllowed(supplement.slug, flags);
}

export function warningFor(supplement: Supplement, flags: RiskFlag[]) {
  if (!supplement.requiresMedicalWarning && flags.length === 0) return undefined;
  if (flags.includes("medicacion_actual")) return `Consulta con un profesional sanitario antes de combinar ${supplement.name} con medicación.`;
  if (flags.includes("tratamientos_medicos")) return "Hay tratamientos médicos activos: valida cualquier suplemento con tu equipo sanitario.";
  if (supplement.requiresMedicalWarning) return "Revisa contraindicaciones y consulta si tienes condiciones médicas, embarazo, lactancia o medicación.";
  return undefined;
}
