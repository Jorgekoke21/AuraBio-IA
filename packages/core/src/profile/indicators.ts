import type { AssessmentProfile } from "../types";

export type ProfileIndicatorKey = "sleep" | "stress" | "energy" | "digestion" | "mood";

export type ProfileIndicator = {
  key: ProfileIndicatorKey;
  label: string;
  value: number;
};

function answer(profile: AssessmentProfile, key: string) {
  return profile.answers.find((item) => item.questionKey === key)?.answerValue;
}

function score(value: string | undefined, values: Record<string, number>, fallback = 55) {
  return value ? (values[value] ?? fallback) : fallback;
}

export function getProfileIndicators(profile: AssessmentProfile): ProfileIndicator[] {
  const sleep = score(answer(profile, "sleep_quality"), { buena: 88, regular: 62, mala: 30 });
  const stress = score(answer(profile, "stress"), { bajo: 88, moderado: 60, alto: 28 });
  const digestion = score(answer(profile, "digestive_symptoms"), { ninguno: 88, leves: 62, fuertes: 25 });
  const mood = score(answer(profile, "mood"), { estable: 86, bajo_ocasional: 58, frecuente: 30 });
  const activity = score(answer(profile, "activity"), { bajo: 45, moderado: 68, alto: 82 });
  const diet = score(answer(profile, "diet"), { equilibrada: 80, plant_based: 72, deficit: 58, ultraprocesados: 35 });
  const hydration = score(answer(profile, "hydration"), { adecuado: 82, mejorable: 55, sudoracion_alta: 62 });
  const energy = Math.round((sleep + activity + diet + hydration) / 4);

  return [
    { key: "sleep", label: "Sueño", value: sleep },
    { key: "stress", label: "Estrés", value: stress },
    { key: "energy", label: "Energía", value: energy },
    { key: "digestion", label: "Digestión", value: digestion },
    { key: "mood", label: "Ánimo", value: mood },
  ];
}
