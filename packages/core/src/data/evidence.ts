import type { EvidenceLevel } from "../types";

export type EvidenceLevelDefinition = {
  level: EvidenceLevel;
  badgeLabel: string;
  title: string;
  description: string;
};

export const evidenceLevelDefinitions: Record<EvidenceLevel, EvidenceLevelDefinition> = {
  A: {
    level: "A",
    badgeLabel: "Nivel A · evidencia sólida",
    title: "Qué significa nivel A",
    description:
      "Existen ensayos clínicos en humanos consistentes y revisiones sistemáticas que respaldan los usos descritos. Aun así, la respuesta individual varía y la evidencia no convierte el suplemento en un tratamiento médico.",
  },
  B: {
    level: "B",
    badgeLabel: "Nivel B · evidencia moderada",
    title: "Qué significa nivel B",
    description:
      "Hay estudios en humanos con resultados prometedores pero heterogéneos o con muestras limitadas. El uso debe entenderse como apoyo orientativo, no como una intervención de eficacia garantizada.",
  },
  C: {
    level: "C",
    badgeLabel: "Nivel C · evidencia emergente",
    title: "Qué significa nivel C",
    description:
      "La evidencia en humanos es todavía preliminar o procede principalmente de estudios en animales o in vitro. Es un enfoque exploratorio que requiere especial prudencia y expectativas realistas.",
  },
};
