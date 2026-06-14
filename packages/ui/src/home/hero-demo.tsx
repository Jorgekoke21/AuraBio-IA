"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Dumbbell, Leaf, Moon, RotateCcw, Sparkles, Zap } from "lucide-react";
import { homeDemoPlans, type HomeDemoGoal } from "@aurabio/core/data/home-demo";
import { Badge } from "@aurabio/ui/ui/badge";
import { cn } from "@aurabio/ui/utils";

const goalOptions: { goal: HomeDemoGoal; label: string; icon: typeof Zap }[] = [
  { goal: "energia", label: "Más energía", icon: Zap },
  { goal: "sueno", label: "Dormir mejor", icon: Moon },
  { goal: "ganar_musculo", label: "Ganar músculo", icon: Dumbbell },
  { goal: "longevidad", label: "Longevidad", icon: Leaf },
];

const evidenceTone = { A: "green", B: "blue", C: "gold" } as const;

function AffinityBar({ value }: { value: number }) {
  // La barra arranca en 0 y transiciona a su valor al montar; con
  // prefers-reduced-motion la transición se anula y se ve el estado final.
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setWidth(value));
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return (
    <div className="h-2 overflow-hidden rounded-full bg-surface-container">
      <div
        className="h-full rounded-full bg-primary transition-[width] duration-700 ease-out motion-reduce:transition-none"
        style={{ width: `${width}%` }}
      />
    </div>
  );
}

export function HeroDemo() {
  const [selectedGoal, setSelectedGoal] = useState<HomeDemoGoal | null>(null);
  const plan = selectedGoal ? homeDemoPlans[selectedGoal] : null;

  return (
    <div className="rounded-2xl border border-outline-variant/70 bg-clinical-white/95 p-5 shadow-lift backdrop-blur">
      {!plan ? (
        <div className="assessment-enter">
          <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-on-surface-variant">
            <Sparkles className="h-3.5 w-3.5 text-science-blue" aria-hidden />
            Pruébalo en 5 segundos
          </p>
          <h2 className="mt-2 font-display text-xl font-semibold text-primary">¿Cuál es tu objetivo principal?</h2>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {goalOptions.map((option) => (
              <button
                key={option.goal}
                type="button"
                onClick={() => setSelectedGoal(option.goal)}
                className="flex items-center gap-3 rounded-xl border border-outline-variant bg-clinical-white p-3.5 text-left text-sm font-semibold text-primary transition-all hover:-translate-y-0.5 hover:border-primary hover:shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary motion-reduce:hover:translate-y-0"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-fixed/50 text-primary">
                  <option.icon className="h-4 w-4" aria-hidden />
                </span>
                {option.label}
              </button>
            ))}
          </div>
          <p className="mt-4 text-xs leading-5 text-on-surface-variant">
            Sin registro. La vista previa es ilustrativa: el plan real se calcula con 15 preguntas y reglas de seguridad.
          </p>
        </div>
      ) : (
        <div className="assessment-enter">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-on-surface-variant">Vista previa ilustrativa</p>
              <div className="mt-2">
                <Badge tone="blue">Objetivo: {plan.label}</Badge>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSelectedGoal(null)}
              aria-label="Volver a elegir objetivo"
              className="rounded-md p-2 text-on-surface-variant transition-colors hover:bg-surface-muted hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
            >
              <RotateCcw className="h-4 w-4" aria-hidden />
            </button>
          </div>

          <ul className="mt-4 space-y-3">
            {plan.products.map((product) => (
              <li key={product.slug}>
                <div className="flex min-w-0 flex-col items-start gap-2 text-sm sm:flex-row sm:items-center sm:justify-between sm:gap-3">
                  <span className="min-w-0 font-semibold text-primary">{product.name}</span>
                  <span className="flex shrink-0 items-center gap-2">
                    <Badge tone={evidenceTone[product.evidenceLevel]}>Evidencia {product.evidenceLevel}</Badge>
                    <span className="w-9 text-right text-xs font-semibold text-on-surface-variant">{product.affinity}%</span>
                  </span>
                </div>
                <div className="mt-2">
                  <AffinityBar value={product.affinity} />
                </div>
              </li>
            ))}
          </ul>

          <p className="mt-4 text-sm leading-6 text-on-surface-variant">{plan.reasoning}</p>

          <Link
            href="/assessment"
            className={cn(
              "mt-4 inline-flex min-h-11 w-full min-w-0 items-center justify-center gap-2 rounded-full bg-primary px-4 py-3 text-center text-sm font-semibold leading-5 text-white transition-colors hover:bg-primary-container sm:px-5",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary",
            )}
          >
            Completa las 15 preguntas para tu plan real
            <ArrowRight className="cta-arrow h-4 w-4" aria-hidden />
          </Link>
        </div>
      )}
    </div>
  );
}

export function HeroShowcase() {
  return (
    <div className="relative w-full min-w-0">
      <div className="rounded-[22px] bg-white/30 p-1.5 shadow-[0_24px_70px_rgba(0,43,37,0.12)] ring-1 ring-white/70 backdrop-blur-[2px] sm:p-2">
        <HeroDemo />
      </div>
    </div>
  );
}
