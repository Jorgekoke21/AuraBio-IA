import type { EvidenceLevel, HealthGoal } from "../types";
import { goalLabels } from "./assessment";
import { products } from "./products";

export type HomeDemoGoal = Extract<HealthGoal, "energia" | "sueno" | "ganar_musculo" | "longevidad">;

export type HomeDemoProduct = {
  slug: string;
  name: string;
  evidenceLevel: EvidenceLevel;
  affinity: number;
};

export type HomeDemoPlan = {
  goal: HomeDemoGoal;
  label: string;
  reasoning: string;
  products: HomeDemoProduct[];
};

type DemoPick = { slug: string; affinity: number };

// Las afinidades son ilustrativas y fijas: la demo de la home no ejecuta el
// motor real. Los slugs se resuelven contra el catálogo para no desincronizarse.
const demoDefinitions: Record<HomeDemoGoal, { reasoning: string; picks: DemoPick[] }> = {
  energia: {
    reasoning:
      "Para energía solemos mirar rendimiento y base nutricional. Tu plan real cruza además sueño, dieta y medicación antes de recomendar nada.",
    picks: [
      { slug: "creatina-monohidrato", affinity: 86 },
      { slug: "vitamina-d3", affinity: 78 },
      { slug: "l-teanina", affinity: 64 },
    ],
  },
  sueno: {
    reasoning:
      "Para dormir mejor priorizamos relajación y rutina de descanso. Tu plan real cruza además estrés, dieta y medicación antes de recomendar nada.",
    picks: [
      { slug: "magnesio-bisglicinato", affinity: 88 },
      { slug: "l-teanina", affinity: 74 },
      { slug: "vitamina-d3", affinity: 56 },
    ],
  },
  ganar_musculo: {
    reasoning:
      "Para ganar músculo pesan recuperación y proteína diaria. Tu plan real cruza además sueño, dieta y medicación antes de recomendar nada.",
    picks: [
      { slug: "creatina-monohidrato", affinity: 90 },
      { slug: "proteina-whey-vegetal", affinity: 84 },
      { slug: "vitamina-d3", affinity: 62 },
    ],
  },
  longevidad: {
    reasoning:
      "Para longevidad miramos base cardiometabólica y hábitos sólidos. Tu plan real cruza además sueño, dieta y medicación antes de recomendar nada.",
    picks: [
      { slug: "omega-3-epa-dha", affinity: 84 },
      { slug: "vitamina-d3", affinity: 76 },
      { slug: "nmn-resveratrol", affinity: 58 },
    ],
  },
};

function resolveDemoProducts(picks: DemoPick[]): HomeDemoProduct[] {
  return picks.flatMap((pick) => {
    const product = products.find((item) => item.slug === pick.slug);
    if (!product) return [];
    return [{ slug: product.slug, name: product.name, evidenceLevel: product.evidenceLevel, affinity: pick.affinity }];
  });
}

export const homeDemoGoals: HomeDemoGoal[] = ["energia", "sueno", "ganar_musculo", "longevidad"];

export const homeDemoPlans: Record<HomeDemoGoal, HomeDemoPlan> = {
  energia: { goal: "energia", label: goalLabels.energia, reasoning: demoDefinitions.energia.reasoning, products: resolveDemoProducts(demoDefinitions.energia.picks) },
  sueno: { goal: "sueno", label: goalLabels.sueno, reasoning: demoDefinitions.sueno.reasoning, products: resolveDemoProducts(demoDefinitions.sueno.picks) },
  ganar_musculo: {
    goal: "ganar_musculo",
    label: goalLabels.ganar_musculo,
    reasoning: demoDefinitions.ganar_musculo.reasoning,
    products: resolveDemoProducts(demoDefinitions.ganar_musculo.picks),
  },
  longevidad: {
    goal: "longevidad",
    label: goalLabels.longevidad,
    reasoning: demoDefinitions.longevidad.reasoning,
    products: resolveDemoProducts(demoDefinitions.longevidad.picks),
  },
};
