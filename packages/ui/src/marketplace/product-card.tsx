"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { goalLabels } from "@aurabio/core/data/assessment";
import type { Product } from "@aurabio/core/types";
import { ProductVisual } from "@aurabio/ui/home/product-visual";
import { Badge } from "@aurabio/ui/ui/badge";
import { Card } from "@aurabio/ui/ui/card";

export function ProductCard({
  product,
  recommended = false,
  compact = false,
}: {
  product: Product;
  recommended?: boolean;
  compact?: boolean;
}) {
  if (compact) {
    return (
      <Card className="card-lift flex h-full min-w-0 gap-4 p-4 hover:border-primary">
        <div className="flex w-24 shrink-0 items-center justify-center rounded-xl bg-surface-muted py-3">
          <ProductVisual product={product} className="h-20 w-17" />
        </div>
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="min-w-0 font-display text-base font-semibold leading-snug text-primary">{product.name}</h3>
            <span className="shrink-0 whitespace-nowrap font-display text-base font-bold text-primary">{product.price}€</span>
          </div>
          <div className="mt-2">
            <Badge tone={product.evidenceLevel === "A" ? "green" : product.evidenceLevel === "B" ? "blue" : "gold"}>
              Evidencia {product.evidenceLevel}
            </Badge>
          </div>
          <Link
            href={`/marketplace/${product.slug}`}
            className="mt-auto inline-flex items-center gap-1 pt-3 text-sm font-semibold text-primary underline-offset-4 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
          >
            Ver detalles
            <ArrowRight className="cta-arrow h-4 w-4" aria-hidden />
          </Link>
        </div>
      </Card>
    );
  }

  return (
    <Card className="card-lift group flex h-full min-w-0 flex-col p-5 hover:border-primary">
      <div className="relative flex items-center justify-center overflow-hidden rounded-xl bg-surface-muted py-4">
        <ProductVisual
          product={product}
          className="h-52 w-44 transition-transform duration-300 group-hover:-translate-y-1.5 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0"
        />
        {recommended ? (
          <span className="absolute left-3 top-3 rounded-full bg-accent-gold px-3 py-1 text-[11px] font-bold text-primary">
            Coincide con tu resultado
          </span>
        ) : null}
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        <Badge tone={product.evidenceLevel === "A" ? "green" : product.evidenceLevel === "B" ? "blue" : "gold"}>
          Evidencia {product.evidenceLevel}
        </Badge>
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-3">
        <h3 className="min-w-0 font-display text-lg font-semibold leading-snug text-primary">{product.name}</h3>
        <span className="shrink-0 whitespace-nowrap font-display text-lg font-bold text-primary">{product.price}€</span>
      </div>
      <p className="mt-2 text-sm leading-6 text-on-surface-variant">{product.shortDescription}</p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {product.goals.slice(0, 2).map((goal) => (
          <span
            key={goal}
            className="rounded-full border border-outline-variant px-2.5 py-0.5 text-[11px] font-semibold text-on-surface-variant"
          >
            {goalLabels[goal]}
          </span>
        ))}
      </div>
      <div className="mt-auto pt-6">
        <Link
          href={`/marketplace/${product.slug}`}
          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-primary text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
        >
          Ver detalles
          <ArrowRight className="cta-arrow h-4 w-4" aria-hidden />
        </Link>
      </div>
    </Card>
  );
}
