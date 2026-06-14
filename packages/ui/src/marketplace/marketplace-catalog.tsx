"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { goalLabels } from "@aurabio/core/data/assessment";
import { getRecommendedProducts, isProductRecommended } from "@aurabio/core/marketplace/recommendations";
import type { EvidenceLevel, HealthGoal, Product, RecommendationResult } from "@aurabio/core/types";
import { ProductCard } from "@aurabio/ui/marketplace/product-card";
import { Badge } from "@aurabio/ui/ui/badge";
import { Button } from "@aurabio/ui/ui/button";
import { cn } from "@aurabio/ui/utils";

const resultStorageKey = "aurabio_recommendation_result";

type GoalFilter = "todos" | "recomendados" | HealthGoal;
type EvidenceFilter = "todas" | EvidenceLevel;

const goalFilters: Array<{ label: string; value: "todos" | HealthGoal }> = [
  { label: "Todos", value: "todos" },
  { label: "Sueño", value: "sueno" },
  { label: "Estrés", value: "estres" },
  { label: "Energía", value: "energia" },
  { label: "Digestión", value: "digestion" },
  { label: "Longevidad", value: "longevidad" },
  { label: "Fitness", value: "fitness" },
  { label: "Ganar músculo", value: "ganar_musculo" },
  { label: "Bajar grasa", value: "bajar_grasa" },
  { label: "Bienestar", value: "bienestar" },
];

const evidenceFilters: Array<{ label: string; value: EvidenceFilter }> = [
  { label: "Todas", value: "todas" },
  { label: "Evidencia A", value: "A" },
  { label: "Evidencia B", value: "B" },
  { label: "Evidencia C", value: "C" },
];

function parseStoredResult(value: string | null): RecommendationResult | null {
  if (!value) return null;
  try {
    const parsed = JSON.parse(value) as RecommendationResult;
    return Array.isArray(parsed.recommendations) ? parsed : null;
  } catch {
    return null;
  }
}

function FilterChip({
  active,
  onClick,
  children,
  small = false,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  small?: boolean;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "shrink-0 rounded-full border font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary",
        small ? "px-3.5 py-1.5 text-xs" : "px-4 py-2 text-sm",
        active
          ? "border-primary bg-primary text-white"
          : "border-outline-variant bg-clinical-white text-on-surface-variant hover:-translate-y-0.5 hover:border-primary hover:text-primary motion-reduce:hover:translate-y-0",
      )}
    >
      {children}
    </button>
  );
}

export function MarketplaceCatalog({ products }: { products: Product[] }) {
  const [activeFilter, setActiveFilter] = useState<GoalFilter>("todos");
  const [evidenceFilter, setEvidenceFilter] = useState<EvidenceFilter>("todas");
  const [result, setResult] = useState<RecommendationResult | null>(null);
  const [hasLoadedResult, setHasLoadedResult] = useState(false);

  useEffect(() => {
    setResult(parseStoredResult(localStorage.getItem(resultStorageKey)));
    setHasLoadedResult(true);

    const goalParam = new URLSearchParams(window.location.search).get("goal");
    if (goalParam && goalFilters.some((filter) => filter.value === goalParam)) {
      setActiveFilter(goalParam as HealthGoal);
    }
  }, []);

  const recommendedProducts = useMemo(() => getRecommendedProducts(products, result).slice(0, 3), [products, result]);

  const filteredProducts = useMemo(() => {
    let list = products;
    if (activeFilter === "recomendados") {
      list = list.filter((product) => isProductRecommended(product, result));
    } else if (activeFilter !== "todos") {
      list = list.filter((product) => product.goals.includes(activeFilter));
    }
    if (evidenceFilter !== "todas") {
      list = list.filter((product) => product.evidenceLevel === evidenceFilter);
    }
    return list;
  }, [activeFilter, evidenceFilter, products, result]);

  const filterLabel =
    activeFilter === "todos"
      ? ""
      : activeFilter === "recomendados"
        ? " recomendados para ti"
        : ` para ${goalLabels[activeFilter].toLowerCase()}`;

  return (
    <>
      {hasLoadedResult && recommendedProducts.length ? (
        <section className="mt-12" aria-labelledby="marketplace-personalized">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Badge tone="blue">
                <Sparkles className="mr-1 h-3.5 w-3.5" aria-hidden />
                Basado en tu evaluación
              </Badge>
              <h2 id="marketplace-personalized" className="mt-3 font-display text-2xl font-bold text-primary">
                Recomendado según tu evaluación
              </h2>
              <p className="mt-2 max-w-xl text-sm text-on-surface-variant">
                Coincidencias guardadas en este dispositivo. Revisa siempre la seguridad antes de iniciar cualquier suplemento.
              </p>
            </div>
            <Button asChild variant="secondary" size="sm">
              <Link href="/results">Ver mi resultado</Link>
            </Button>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recommendedProducts.map((product) => (
              <ProductCard key={`recommended-${product.id}`} product={product} compact />
            ))}
          </div>
        </section>
      ) : null}

      <section
        className="mt-12 overflow-hidden rounded-3xl bg-primary text-white"
        aria-labelledby="marketplace-ayuda"
      >
        <div className="relative flex min-w-0 flex-col items-start justify-between gap-6 p-5 sm:flex-row sm:items-center sm:p-7 md:p-9">
          <svg viewBox="0 0 400 160" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
            <circle cx="370" cy="20" r="90" fill="var(--primary-fixed)" opacity="0.12" />
            <circle cx="30" cy="160" r="70" fill="var(--accent-gold)" opacity="0.1" />
          </svg>
          <div className="relative">
            <h2 id="marketplace-ayuda" className="font-display text-2xl font-bold md:text-3xl">
              ¿No sabes por dónde empezar?
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-white/70">
              Haz la evaluación y te orientamos según tu objetivo, la evidencia disponible y tus criterios de seguridad.
            </p>
          </div>
          <Button asChild variant="accent" size="lg" className="relative w-full shrink-0 px-5 sm:w-auto sm:px-7">
            <Link href="/assessment">
              Empezar evaluación
              <ArrowRight className="cta-arrow h-4 w-4" aria-hidden />
            </Link>
          </Button>
        </div>
      </section>

      <section className="mt-14 scroll-mt-24" id="catalogo" aria-labelledby="marketplace-catalog">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-science-blue">Catálogo completo</p>
            <h2 id="marketplace-catalog" className="mt-3 font-display text-3xl font-bold text-primary md:text-4xl">
              Explorar catálogo
            </h2>
            <p className="mt-2 text-on-surface-variant">Filtra por objetivo y nivel de evidencia.</p>
          </div>
          <p className="text-sm font-semibold text-on-surface-variant" aria-live="polite">
            {filteredProducts.length} {filteredProducts.length === 1 ? "producto" : "productos"}
            {filterLabel}
          </p>
        </div>

        <div className="no-scrollbar -mx-4 mt-6 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0" aria-label="Filtrar por objetivo">
          <FilterChip active={activeFilter === "todos"} onClick={() => setActiveFilter("todos")}>
            Todos
          </FilterChip>
          {hasLoadedResult && result ? (
            <FilterChip active={activeFilter === "recomendados"} onClick={() => setActiveFilter("recomendados")}>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5" aria-hidden />
                Recomendados para ti
              </span>
            </FilterChip>
          ) : null}
          {goalFilters
            .filter((filter) => filter.value !== "todos")
            .map((filter) => (
              <FilterChip key={filter.value} active={activeFilter === filter.value} onClick={() => setActiveFilter(filter.value)}>
                {filter.label}
              </FilterChip>
            ))}
        </div>

        <div className="no-scrollbar -mx-4 mt-3 flex items-center gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0" aria-label="Filtrar por nivel de evidencia">
          <span className="shrink-0 text-xs font-semibold uppercase tracking-wide text-on-surface-variant">Evidencia</span>
          {evidenceFilters.map((filter) => (
            <FilterChip
              key={filter.value}
              small
              active={evidenceFilter === filter.value}
              onClick={() => setEvidenceFilter(filter.value)}
            >
              {filter.label}
            </FilterChip>
          ))}
        </div>

        {filteredProducts.length ? (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} recommended={isProductRecommended(product, result)} />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-outline-variant bg-surface-muted p-8 text-center">
            <p className="font-display text-lg font-semibold text-primary">Ningún producto coincide con esos filtros</p>
            <p className="mt-2 text-sm text-on-surface-variant">Prueba con otro objetivo u otro nivel de evidencia.</p>
            <Button
              variant="secondary"
              size="sm"
              className="mt-5"
              onClick={() => {
                setActiveFilter("todos");
                setEvidenceFilter("todas");
              }}
            >
              Quitar filtros
            </Button>
          </div>
        )}

        <p className="mt-8 text-center text-xs text-on-surface-variant">
          Catálogo orientativo con evidencia graduada. No sustituye consejo médico.
        </p>
      </section>
    </>
  );
}
