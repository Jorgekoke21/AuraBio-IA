"use client";

import Link from "next/link";
import { useRef } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { goalLabels } from "@aurabio/core/data/assessment";
import { products } from "@aurabio/core/data/products";
import { Badge } from "@aurabio/ui/ui/badge";
import { Button } from "@aurabio/ui/ui/button";
import { ProductVisual } from "@aurabio/ui/home/product-visual";

export function ProductCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector("li");
    // Ancho de card + gap del flex (gap-5 = 20px) para avanzar de una en una.
    const distance = (card?.clientWidth ?? 300) + 20;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({ left: direction * distance, behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <section className="bg-clinical-white py-16 md:py-20" aria-labelledby="carrusel-titulo">
      <div className="container-grid">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-science-blue">Catálogo</p>
            <h2 id="carrusel-titulo" className="mt-3 font-display text-3xl font-bold text-primary md:text-4xl">
              De la evaluación a tu puerta
            </h2>
            <p className="mt-3 max-w-xl text-on-surface-variant">
              Cada producto muestra su nivel de evidencia y sus límites antes de entrar en tu plan.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Productos anteriores"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-outline-variant bg-clinical-white text-primary transition-colors hover:border-primary hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Productos siguientes"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-outline-variant bg-clinical-white text-primary transition-colors hover:border-primary hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
            >
              <ChevronRight className="h-5 w-5" aria-hidden />
            </button>
          </div>
        </div>

        <div ref={trackRef} className="no-scrollbar -mx-4 mt-10 overflow-x-auto scroll-px-4 px-4 pb-4">
          <ul className="flex snap-x snap-mandatory items-stretch gap-5" aria-label="Catálogo de productos destacados">
            {products.map((product) => (
              <li key={product.id} className="w-[min(85vw,18rem)] shrink-0 snap-start sm:w-80">
                <div className="card-lift group flex h-full flex-col rounded-2xl border border-outline-variant bg-clinical-white p-5 hover:border-primary">
                  <div className="relative flex items-center justify-center overflow-hidden rounded-xl bg-surface-muted py-6">
                    <ProductVisual
                      product={product}
                      className="h-40 w-36 transition-transform duration-300 group-hover:-translate-y-1.5 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0"
                    />
                    {product.aiRecommended ? (
                      <span className="absolute left-3 top-3 rounded-full bg-accent-gold px-3 py-1 text-[11px] font-bold text-primary">
                        Recomendado
                      </span>
                    ) : null}
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    <Badge tone={product.evidenceLevel === "A" ? "green" : product.evidenceLevel === "B" ? "blue" : "gold"}>
                      Evidencia {product.evidenceLevel}
                    </Badge>
                    {product.aiRecommended ? (
                      <Badge tone="blue">
                        <Sparkles className="mr-1 h-3 w-3" aria-hidden />
                        Frecuente en planes
                      </Badge>
                    ) : null}
                  </div>
                  <div className="mt-4 flex items-baseline justify-between gap-3">
                    <h3 className="min-w-0 font-display text-lg font-semibold leading-snug text-primary">{product.name}</h3>
                    <span className="shrink-0 whitespace-nowrap font-display text-lg font-bold text-primary">
                      {product.price}€
                    </span>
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
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-4 text-center sm:hidden">
          <Button asChild variant="secondary" size="sm">
            <Link href="/marketplace">Ver toda la tienda</Link>
          </Button>
        </div>
        <div className="mt-2 hidden justify-end sm:flex">
          <Button asChild variant="secondary" size="sm">
            <Link href="/marketplace">
              Ver toda la tienda
              <ArrowRight className="cta-arrow h-4 w-4" aria-hidden />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
