import Link from "next/link";
import { ArrowRight, Clock, ShieldCheck } from "lucide-react";
import { evidenceLevelDefinitions } from "@aurabio/core/data/evidence";
import { goalLabels } from "@aurabio/core/data/assessment";
import { AddToCartButton } from "@aurabio/ui/marketplace/add-to-cart-button";
import { Badge } from "@aurabio/ui/ui/badge";
import { Button } from "@aurabio/ui/ui/button";
import type { Product } from "@aurabio/core/types";

/**
 * Panel de conversión de la ficha de producto. El carrito actual es una demo,
 * así que el CTA habla de "plan" y no promete una compra real.
 */
export function ProductPurchasePanel({ product }: { product: Product }) {
  const definition = evidenceLevelDefinitions[product.evidenceLevel];
  const evidenceTone = product.evidenceLevel === "A" ? "green" : product.evidenceLevel === "B" ? "blue" : "gold";
  const line = product.goals.map((goal) => goalLabels[goal]).join(" · ");
  const safetyNote = product.warnings[0] ?? "Consulta con un profesional sanitario si tomas medicación o sigues tratamiento.";

  return (
    <div className="min-w-0 rounded-3xl border border-outline-variant bg-clinical-white p-5 shadow-soft sm:p-6 lg:sticky lg:top-24 lg:p-7">
      <p className="text-xs font-semibold uppercase tracking-widest text-on-surface-variant">{line}</p>
      <h1 className="mt-2 font-display text-3xl font-bold leading-tight text-primary md:text-4xl">{product.name}</h1>
      <p className="mt-3 text-sm leading-6 text-on-surface-variant">{product.shortDescription}</p>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <p className="font-display text-3xl font-bold text-primary">{product.price}€</p>
        <Badge tone={evidenceTone}>{definition.badgeLabel}</Badge>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {product.goals.map((goal) => (
          <Badge key={goal} tone="neutral">
            {goalLabels[goal]}
          </Badge>
        ))}
      </div>

      <div className="mt-6 space-y-4 border-t border-outline-variant pt-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-on-surface-variant">Formato</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {/* Solo existe un formato por producto; se muestra como opción seleccionada. */}
            <span className="rounded-full border-2 border-primary bg-primary-fixed/30 px-4 py-1.5 text-sm font-semibold text-primary">
              {product.format}
            </span>
          </div>
        </div>
        <div className="flex gap-3">
          <Clock className="mt-0.5 h-5 w-5 shrink-0 text-science-blue" aria-hidden />
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-on-surface-variant">Toma habitual</p>
            <p className="mt-1 text-sm font-medium text-primary">{product.usageTiming}</p>
          </div>
        </div>
        <div className="flex gap-3 rounded-2xl bg-accent-gold/15 p-4">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-primary">Filtro de seguridad orientativo</p>
            <p className="mt-1 text-sm leading-6 text-on-surface-variant">{safetyNote}</p>
          </div>
        </div>
      </div>

      <div className="mt-6" id="producto-cta">
        <AddToCartButton
          label="Guardar en mi plan"
          addedLabel="Guardado en tu plan"
          note="Guardado como referencia en tu plan de ejemplo."
          size="lg"
        />
        <Button asChild variant="secondary" size="lg" className="mt-3 w-full">
          <Link href="/assessment">
            Empezar evaluación
            <ArrowRight className="cta-arrow h-4 w-4" aria-hidden />
          </Link>
        </Button>
        <p className="mt-4 text-center text-xs leading-5 text-on-surface-variant">
          Información orientativa. No sustituye la consulta profesional.
        </p>
      </div>
    </div>
  );
}
