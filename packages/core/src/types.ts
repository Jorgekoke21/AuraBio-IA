export type EvidenceLevel = "A" | "B" | "C";

export type HealthGoal =
  | "bajar_grasa"
  | "ganar_musculo"
  | "energia"
  | "sueno"
  | "longevidad"
  | "bienestar"
  | "fitness"
  | "digestion"
  | "estres";

export type RiskFlag =
  | "medicacion_actual"
  | "tratamientos_medicos"
  | "digestivo_intenso"
  | "hormonal_sensible"
  | "embarazo_lactancia"
  | "consulta_recomendada";

export type AssessmentAnswer = {
  questionKey: string;
  answerValue: string;
  answerText?: string;
};

export type AssessmentProfile = {
  age?: number;
  sex?: string;
  mainGoal?: HealthGoal;
  answers: AssessmentAnswer[];
};

export type Supplement = {
  id: string;
  name: string;
  slug: string;
  description: string;
  evidenceLevel: EvidenceLevel;
  goals: HealthGoal[];
  contraindications: string[];
  interactions: string[];
  defaultDose: string;
  requiresMedicalWarning: boolean;
};

export type RecommendationItem = {
  supplement: Supplement;
  score: number;
  reason: string;
  warning?: string;
  evidenceLevel: EvidenceLevel;
};

export type ExplanationSource = "openai" | "local";

export type RecommendationResult = {
  summary: string;
  profileSummary: string;
  mainGoal: HealthGoal;
  riskLevel: "bajo" | "moderado" | "alto";
  riskFlags: RiskFlag[];
  recommendations: RecommendationItem[];
  habits: string[];
  aiReasoning: string;
  aiSource?: ExplanationSource;
  disclaimer: string;
};

export type ProductEvidenceDetail = {
  supportedFor: string[];
  notClaimed: string[];
};

export type Product = {
  id: string;
  slug: string;
  supplementSlug: string;
  name: string;
  shortDescription: string;
  longDescription: string;
  price: number;
  goals: HealthGoal[];
  evidenceLevel: EvidenceLevel;
  format: string;
  usageTiming: string;
  benefits: string[];
  evidenceDetail: ProductEvidenceDetail;
  warnings: string[];
  contraindications: string[];
  interactions: string[];
  imageUrl?: string;
  aiRecommended?: boolean;
};
