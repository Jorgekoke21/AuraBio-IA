import type { HealthGoal } from "../types";

export type AssessmentQuestionIcon =
  | "activity"
  | "age"
  | "diet"
  | "digestion"
  | "goal"
  | "hydration"
  | "medication"
  | "mood"
  | "sleep"
  | "stress"
  | "supplements"
  | "treatments"
  | "restrictions"
  | "sex";

export type AssessmentQuestion = {
  key: string;
  title: string;
  helper: string;
  feedback: string;
  icon: AssessmentQuestionIcon;
  type: "number" | "single" | "text";
  options?: { label: string; value: string; description?: string }[];
};

export const goalLabels: Record<HealthGoal, string> = {
  bajar_grasa: "Bajar grasa",
  ganar_musculo: "Ganar músculo",
  energia: "Mejorar energía",
  sueno: "Mejorar sueño",
  longevidad: "Longevidad",
  bienestar: "Bienestar general",
  fitness: "Fitness",
  digestion: "Digestión",
  estres: "Estrés",
};

export const assessmentQuestions: AssessmentQuestion[] = [
  {
    key: "age",
    title: "Edad",
    helper: "La edad ayuda a ajustar prioridades y advertencias de seguridad.",
    feedback: "Gracias. Esto nos ayuda a ajustar el contexto con prudencia.",
    icon: "age",
    type: "number",
  },
  {
    key: "sex",
    title: "Sexo",
    helper: "Selecciona la opción con la que prefieras orientar la evaluación.",
    feedback: "Perfecto. Usaremos este dato solo para contextualizar tu perfil.",
    icon: "sex",
    type: "single",
    options: [
      { label: "Mujer", value: "mujer" },
      { label: "Hombre", value: "hombre" },
      { label: "Prefiero no decirlo", value: "no_especificado" },
    ],
  },
  {
    key: "main_goal",
    title: "Objetivo principal",
    helper: "Esta respuesta orienta la puntuación de suplementos y hábitos.",
    feedback: "Objetivo guardado. Será la referencia principal de tu plan.",
    icon: "goal",
    type: "single",
    options: [
      { label: "Bajar grasa", value: "bajar_grasa", description: "Apoyo metabólico y adherencia." },
      { label: "Ganar músculo", value: "ganar_musculo", description: "Recuperación y rendimiento." },
      { label: "Mejorar energía", value: "energia", description: "Fatiga percibida y foco." },
      { label: "Mejorar sueño", value: "sueno", description: "Descanso y relajación." },
      { label: "Longevidad", value: "longevidad", description: "Vitalidad y salud celular." },
      { label: "Bienestar general", value: "bienestar", description: "Base nutricional prudente." },
    ],
  },
  {
    key: "activity",
    title: "Nivel de actividad física",
    helper: "Indica tu nivel medio durante una semana normal.",
    feedback: "Gracias. La actividad ayuda a priorizar recuperación, energía e hidratación.",
    icon: "activity",
    type: "single",
    options: [
      { label: "Bajo", value: "bajo" },
      { label: "Moderado", value: "moderado" },
      { label: "Alto", value: "alto" },
    ],
  },
  {
    key: "sleep_quality",
    title: "Calidad del sueño",
    helper: "Valora tu descanso reciente.",
    feedback: "Gracias por contarlo. El descanso pesa mucho en tu plan.",
    icon: "sleep",
    type: "single",
    options: [
      { label: "Buena", value: "buena" },
      { label: "Regular", value: "regular" },
      { label: "Mala", value: "mala" },
    ],
  },
  {
    key: "stress",
    title: "Estrés percibido",
    helper: "El estrés puede cambiar el tipo de soporte recomendado.",
    feedback: "Entendido. Ajustaremos las recomendaciones a tu carga actual.",
    icon: "stress",
    type: "single",
    options: [
      { label: "Bajo", value: "bajo" },
      { label: "Moderado", value: "moderado" },
      { label: "Alto", value: "alto" },
    ],
  },
  {
    key: "diet",
    title: "Alimentación actual",
    helper: "Resume el patrón principal de tu dieta.",
    feedback: "Gracias. Primero tendremos en cuenta la base alimentaria.",
    icon: "diet",
    type: "single",
    options: [
      { label: "Equilibrada", value: "equilibrada" },
      { label: "Alta en ultraprocesados", value: "ultraprocesados" },
      { label: "Vegetariana o vegana", value: "plant_based" },
      { label: "Déficit calórico", value: "deficit" },
    ],
  },
  {
    key: "dietary_restrictions",
    title: "Restricciones alimentarias",
    helper: "Incluye alergias, intolerancias o preferencias relevantes.",
    feedback: "Anotado. Evitaremos propuestas que no encajen con tus restricciones.",
    icon: "restrictions",
    type: "text",
  },
  {
    key: "prior_supplements",
    title: "Uso previo de suplementos",
    helper: "Indica si usas o has usado suplementos recientemente.",
    feedback: "Gracias. Esto aporta contexto sobre tu experiencia previa.",
    icon: "supplements",
    type: "text",
  },
  {
    key: "medication",
    title: "Medicación actual",
    helper: "Si tomas medicación, recomendaremos consultar antes de iniciar cualquier suplemento.",
    feedback: "Gracias por indicarlo. La seguridad tendrá prioridad en el resultado.",
    icon: "medication",
    type: "text",
  },
  {
    key: "digestive_symptoms",
    title: "Síntomas digestivos",
    helper: "Selecciona la intensidad general.",
    feedback: "Entendido. La tolerancia digestiva se tendrá en cuenta.",
    icon: "digestion",
    type: "single",
    options: [
      { label: "Ninguno", value: "ninguno" },
      { label: "Leves", value: "leves" },
      { label: "Fuertes o persistentes", value: "fuertes" },
    ],
  },
  {
    key: "hormonal_health",
    title: "Salud hormonal",
    helper: "Marca si hay embarazo, lactancia, fertilidad o seguimiento endocrino.",
    feedback: "Gracias por compartirlo. Aplicaremos un criterio especialmente prudente.",
    icon: "goal",
    type: "single",
    options: [
      { label: "Sin consideraciones", value: "sin_consideraciones" },
      { label: "Ciclo o síntomas relevantes", value: "sensible" },
      { label: "Embarazo, lactancia o fertilidad", value: "embarazo_lactancia" },
    ],
  },
  {
    key: "hydration",
    title: "Estado de hidratación",
    helper: "Una base de hidratación cambia recomendaciones de electrolitos.",
    feedback: "Anotado. La hidratación forma parte de la base del plan.",
    icon: "hydration",
    type: "single",
    options: [
      { label: "Adecuado", value: "adecuado" },
      { label: "Mejorable", value: "mejorable" },
      { label: "Sudoración alta", value: "sudoracion_alta" },
    ],
  },
  {
    key: "mood",
    title: "Estado de ánimo general",
    helper: "Solo orientativo. No sustituye valoración clínica.",
    feedback: "Gracias por contarlo. Lo trataremos como contexto, nunca como diagnóstico.",
    icon: "mood",
    type: "single",
    options: [
      { label: "Estable", value: "estable" },
      { label: "Bajo ocasional", value: "bajo_ocasional" },
      { label: "Ansiedad o bajón frecuente", value: "frecuente" },
    ],
  },
  {
    key: "medical_treatments",
    title: "Uso actual de otros tratamientos médicos",
    helper: "Si existe tratamiento activo, el plan será conservador y recomendará consulta.",
    feedback: "Gracias. El plan se mantendrá conservador y priorizará la consulta profesional.",
    icon: "treatments",
    type: "text",
  },
];
