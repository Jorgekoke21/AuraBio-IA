import Link from "next/link";
import { ArrowRight, Search, ShieldAlert } from "lucide-react";
import { Badge } from "@aurabio/ui/ui/badge";
import { Button } from "@aurabio/ui/ui/button";
import { ProductVisual } from "@aurabio/ui/home/product-visual";
import { goalLabels } from "@aurabio/core/data/assessment";
import { cn } from "@aurabio/ui/utils";
import type { RecommendationItem } from "@aurabio/core/types";

export function RecommendationCard({ item, priority }: { item: RecommendationItem; priority?: number }) {
  const evidenceLabel = {
    A: "Evidencia sólida",
    B: "Evidencia moderada",
    C: "Evidencia preliminar",
  }[item.evidenceLevel];

  return (
    <div className="card-lift rounded-2xl border border-outline-variant bg-clinical-white p-5 hover:border-primary sm:p-6">
      <div className="flex flex-col gap-5 md:flex-row md:gap-6">
        {/* Mockup protagonista sobre panel orgánico, como en marketplace/ficha */}
        <div className="relative flex shrink-0 items-center justify-center overflow-hidden rounded-xl bg-linear-to-br from-primary-fixed/40 via-surface-muted to-clinical-white py-5 md:w-48 md:py-0">
          <svg viewBox="0 0 200 200" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
            <circle cx="170" cy="30" r="70" fill="var(--primary-fixed)" opacity="0.3" />
            <circle cx="25" cy="185" r="50" fill="var(--accent-gold)" opacity="0.14" />
          </svg>
          <ProductVisual product={item.supplement} className="relative h-44 w-37" />
          {priority ? (
            <span
              className={cn(
                "absolute left-3 top-3 rounded-full px-3 py-1 text-[11px] font-bold",
                priority === 1 ? "bg-accent-gold text-primary" : "bg-primary-fixed/80 text-primary",
              )}
            >
              Prioridad {priority}
            </span>
          ) : null}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone={item.evidenceLevel === "A" ? "green" : item.evidenceLevel === "B" ? "blue" : "gold"}>
              {evidenceLabel} · {item.evidenceLevel}
            </Badge>
            <Badge tone="neutral">Afinidad {item.score}/100</Badge>
          </div>
          <h3 className="mt-3 font-display text-xl font-semibold text-primary">{item.supplement.name}</h3>
          <p className="mt-1.5 text-sm leading-6 text-on-surface-variant">{item.supplement.description}</p>

          <div className="mt-4">
            <div className="mb-2 flex items-center justify-between text-xs font-semibold text-on-surface-variant">
              <span>Afinidad con tu perfil</span>
              <span>{item.score}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-surface-container">
              <div className="h-full rounded-full bg-primary" style={{ width: `${item.score}%` }} />
            </div>
          </div>

          <div className="mt-5 space-y-4 border-t border-outline-variant/70 pt-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-on-surface-variant">Por qué encaja</p>
              <p className="mt-1.5 text-sm leading-6 text-on-surface">{item.reason}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-on-surface-variant">Encaja con</p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {item.supplement.goals.slice(0, 3).map((goal) => (
                  <span
                    key={goal}
                    className="rounded-full border border-outline-variant px-2.5 py-0.5 text-[11px] font-semibold text-on-surface-variant"
                  >
                    {goalLabels[goal]}
                  </span>
                ))}
              </div>
            </div>
            {item.warning ? (
              <div className="flex gap-3 rounded-xl bg-accent-gold/15 p-3.5 text-sm leading-6 text-on-surface-variant">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-primary">Seguridad</p>
                  <p className="mt-1">{item.warning}</p>
                </div>
              </div>
            ) : null}
          </div>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button asChild size="sm" className="w-full px-5 sm:w-auto">
              <Link href={`/marketplace/${item.supplement.slug}`}>
                Ver suplemento
                <ArrowRight className="cta-arrow h-4 w-4" aria-hidden />
              </Link>
            </Button>
            <Button asChild size="sm" variant="secondary" className="w-full px-5 sm:w-auto">
              <Link href={`/marketplace/${item.supplement.slug}#evidencia`}>
                <Search className="h-4 w-4" aria-hidden />
                Ver evidencia
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
