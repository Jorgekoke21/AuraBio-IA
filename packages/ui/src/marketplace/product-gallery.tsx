"use client";

import { useState } from "react";
import { CheckCircle2, Clock, FlaskConical, Pill, ShieldCheck, Sparkles } from "lucide-react";
import { evidenceLevelDefinitions } from "@aurabio/core/data/evidence";
import { ProductVisual } from "@aurabio/ui/home/product-visual";
import { Badge } from "@aurabio/ui/ui/badge";
import type { Product } from "@aurabio/core/types";

/**
 * Galería de ficha de producto sin imágenes externas: una vista principal
 * grande y miniaturas que alternan entre el mockup del producto y cards
 * informativas (beneficios, rutina, evidencia y seguridad).
 */

type SlideKey = "producto" | "beneficios" | "rutina" | "evidencia" | "seguridad";

const slideMeta: { key: SlideKey; label: string; icon: typeof Pill }[] = [
  { key: "producto", label: "Producto", icon: Pill },
  { key: "beneficios", label: "Beneficios", icon: Sparkles },
  { key: "rutina", label: "Rutina", icon: Clock },
  { key: "evidencia", label: "Evidencia", icon: FlaskConical },
  { key: "seguridad", label: "Seguridad", icon: ShieldCheck },
];

function SlideFrame({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`flex aspect-square w-full flex-col items-center justify-center overflow-hidden rounded-3xl p-8 sm:aspect-4/3 lg:aspect-square ${className}`}
    >
      {children}
    </div>
  );
}

function GallerySlide({ slide, product }: { slide: SlideKey; product: Product }) {
  const definition = evidenceLevelDefinitions[product.evidenceLevel];
  const evidenceTone = product.evidenceLevel === "A" ? "green" : product.evidenceLevel === "B" ? "blue" : "gold";

  switch (slide) {
    case "producto":
      return (
        <SlideFrame className="relative bg-linear-to-br from-primary-fixed/40 via-surface-muted to-clinical-white p-4! sm:p-6!">
          <svg viewBox="0 0 400 400" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
            <circle cx="320" cy="70" r="130" fill="var(--primary-fixed)" opacity="0.35" />
            <circle cx="50" cy="360" r="110" fill="var(--accent-gold)" opacity="0.16" />
            <path d="M-20 300 C120 250 280 290 420 210" fill="none" stroke="var(--primary)" strokeOpacity="0.08" strokeWidth="2" />
          </svg>
          {/* El producto ocupa casi todo el alto del panel: protagonista, no icono. */}
          <ProductVisual product={product} className="relative h-[88%] max-h-112 w-auto" />
        </SlideFrame>
      );
    case "beneficios":
      return (
        <SlideFrame className="items-start justify-between bg-primary text-left text-white">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent-gold">Beneficios orientativos</p>
          <ul className="space-y-4">
            {product.benefits.slice(0, 3).map((benefit) => (
              <li key={benefit} className="flex gap-3 text-sm leading-6 text-white/85 sm:text-base sm:leading-7">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-accent-gold" aria-hidden />
                {benefit}
              </li>
            ))}
          </ul>
          <p className="text-xs text-white/55">Apoyo nutricional orientativo. No sustituye tratamiento médico.</p>
        </SlideFrame>
      );
    case "rutina":
      return (
        <SlideFrame className="items-start justify-between bg-surface-muted text-left">
          <p className="text-xs font-semibold uppercase tracking-widest text-on-surface-variant">Cómo encaja en tu día</p>
          <div>
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-fixed/50 text-primary">
              <Clock className="h-8 w-8" aria-hidden />
            </span>
            <p className="mt-6 font-display text-2xl font-semibold leading-snug text-primary">{product.usageTiming}</p>
            <p className="mt-3 text-sm leading-6 text-on-surface-variant">
              Formato: {product.format}. Pensado para acompañar hábitos, no para sustituirlos.
            </p>
          </div>
          <span aria-hidden />
        </SlideFrame>
      );
    case "evidencia":
      return (
        <SlideFrame className="items-start justify-between bg-clinical-white text-left ring-1 ring-outline-variant ring-inset">
          <Badge tone={evidenceTone}>{definition.badgeLabel}</Badge>
          <div>
            <p className="font-display text-2xl font-semibold text-primary">{definition.title}</p>
            <p className="mt-4 text-sm leading-7 text-on-surface-variant">{definition.description}</p>
          </div>
          <p className="text-xs text-on-surface-variant">Basado en la evidencia disponible, con sus límites declarados.</p>
        </SlideFrame>
      );
    case "seguridad":
      return (
        <SlideFrame className="items-start justify-between bg-accent-gold/20 text-left ring-1 ring-accent-gold/50 ring-inset">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Seguridad primero</p>
          <div>
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-accent-gold/60 text-primary">
              <ShieldCheck className="h-8 w-8" aria-hidden />
            </span>
            <p className="mt-6 font-display text-xl font-semibold leading-snug text-primary">
              {product.warnings[0] ?? "Consulta con un profesional sanitario si tomas medicación o sigues tratamiento."}
            </p>
          </div>
          <p className="text-xs text-on-surface-variant">Filtro orientativo. No sustituye la consulta profesional.</p>
        </SlideFrame>
      );
  }
}

export function ProductGallery({ product }: { product: Product }) {
  const [active, setActive] = useState<SlideKey>("producto");

  return (
    <div className="min-w-0">
      <div className="assessment-enter" key={active}>
        <GallerySlide slide={active} product={product} />
      </div>
      <div className="no-scrollbar -mx-1 mt-4 flex gap-3 overflow-x-auto px-1 pb-1" role="tablist" aria-label="Vistas del producto">
        {slideMeta.map((slide) => (
          <button
            key={slide.key}
            type="button"
            role="tab"
            aria-selected={active === slide.key}
            onClick={() => setActive(slide.key)}
            className={`flex shrink-0 flex-col items-center gap-1.5 rounded-2xl border px-4 py-3 text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
              active === slide.key
                ? "border-primary bg-primary text-white"
                : "border-outline-variant bg-clinical-white text-on-surface-variant hover:-translate-y-0.5 hover:border-primary hover:text-primary motion-reduce:hover:translate-y-0"
            }`}
          >
            <slide.icon className="h-5 w-5" aria-hidden />
            {slide.label}
          </button>
        ))}
      </div>
    </div>
  );
}
