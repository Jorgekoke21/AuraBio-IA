import type { Product } from "../types";
import { products } from "./products";

export type RoutineMomentKey = "manana" | "dia" | "noche";

export type RoutineMoment = {
  key: RoutineMomentKey;
  title: string;
  habit: string;
  products: Product[];
};

type MomentDefinition = {
  key: RoutineMomentKey;
  title: string;
  habit: string;
  slugs: string[];
};

// Agrupación editorial de momentos del día; los productos se resuelven contra
// el catálogo real (su usageTiming es la fuente de la pauta mostrada).
const momentDefinitions: MomentDefinition[] = [
  {
    key: "manana",
    title: "Por la mañana",
    habit: "Luz natural, desayuno completo y la base nutricional del día.",
    slugs: ["vitamina-d3", "nmn-resveratrol"],
  },
  {
    key: "dia",
    title: "Durante el día",
    habit: "Movimiento, proteína suficiente e hidratación constante.",
    slugs: ["creatina-monohidrato", "proteina-whey-vegetal"],
  },
  {
    key: "noche",
    title: "Por la noche",
    habit: "Pantallas fuera, rutina estable y descanso por delante de todo.",
    slugs: ["magnesio-bisglicinato", "l-teanina"],
  },
];

export const routineMoments: RoutineMoment[] = momentDefinitions.map((moment) => ({
  key: moment.key,
  title: moment.title,
  habit: moment.habit,
  products: moment.slugs.flatMap((slug) => {
    const product = products.find((item) => item.slug === slug);
    return product ? [product] : [];
  }),
}));
