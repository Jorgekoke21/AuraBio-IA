"use client";

import { Clock, Pill, ShieldCheck, Target } from "lucide-react";
import { goalLabels } from "@aurabio/core/data/assessment";
import { isProductAllowedForFlags } from "@aurabio/core/marketplace/recommendations";
import { useLatestResult } from "@aurabio/ui/marketplace/use-latest-result";
import { Card } from "@aurabio/ui/ui/card";
import type { Product } from "@aurabio/core/types";

export function ProductGlancePanel({ product }: { product: Product }) {
  const { result } = useLatestResult();

  const goalNames = product.goals.map((goal) => goalLabels[goal]);
  const matchesUserGoal = Boolean(result?.mainGoal && product.goals.includes(result.mainGoal));
  const fitText = matchesUserGoal && result
    ? `Tu objetivo: ${goalLabels[result.mainGoal]} · ${goalNames.filter((name) => name !== goalLabels[result.mainGoal]).join(" · ")}`
    : goalNames.join(" · ");

  const safetyPassed = result ? isProductAllowedForFlags(product, result.riskFlags) : null;

  const rows = [
    { icon: Pill, label: "Formato", value: product.format },
    { icon: Clock, label: "Toma habitual", value: product.usageTiming },
    { icon: Target, label: "Encaja con", value: fitText },
  ];

  return (
    <Card className="p-6 md:p-8">
      <h2 className="font-display text-xl font-semibold text-primary">Lo importante, de un vistazo</h2>
      <dl className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {rows.map((row) => (
          <div key={row.label} className="flex gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-fixed/40 text-primary">
              <row.icon className="h-5 w-5" aria-hidden />
            </span>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-on-surface-variant">{row.label}</dt>
              <dd className="mt-1 text-sm font-medium leading-6 text-primary">{row.value}</dd>
            </div>
          </div>
        ))}
        <div className="flex gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-gold/30 text-primary">
            <ShieldCheck className={`h-5 w-5 ${safetyPassed ? "text-leaf-green" : "text-primary"}`} aria-hidden />
          </span>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-on-surface-variant">Filtro de seguridad</dt>
            <dd className="mt-1 text-sm font-medium leading-6 text-primary">
              {safetyPassed === null ? (
                "Se personaliza al completar tu evaluación"
              ) : safetyPassed ? (
                <span className="text-leaf-green">Superado para tu perfil</span>
              ) : (
                "Tu perfil requiere consulta profesional antes de usarlo"
              )}
            </dd>
          </div>
        </div>
      </dl>
    </Card>
  );
}
