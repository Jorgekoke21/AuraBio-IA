import Link from "next/link";
import { ArrowRight, FlaskConical, HandHeart, ShieldCheck, Stethoscope } from "lucide-react";
import { products } from "@aurabio/core/data/products";
import { AppShell } from "@aurabio/ui/layout/site-header";
import { MarketplaceCatalog } from "@aurabio/ui/marketplace/marketplace-catalog";
import { ProductVisual } from "@aurabio/ui/home/product-visual";
import { Badge } from "@aurabio/ui/ui/badge";
import { Button } from "@aurabio/ui/ui/button";

const trustItems = [
  { icon: FlaskConical, title: "Evidencia graduada", copy: "Cada fórmula declara su nivel A, B o C." },
  { icon: Stethoscope, title: "Sin diagnósticos", copy: "Orientamos; tu salud la lleva tu médico." },
  { icon: ShieldCheck, title: "Seguridad primero", copy: "Medicación y embarazo filtran antes que el marketing." },
  { icon: HandHeart, title: "Apoyo orientativo", copy: "Acompaña hábitos, no sustituye consejo médico." },
];

function MarketplaceHero() {
  const heroProducts = products.slice(0, 3);

  return (
    <section className="relative overflow-hidden bg-surface-muted">
      <div className="container-grid grid grid-cols-[minmax(0,1fr)] items-center gap-10 py-12 md:gap-12 md:py-20 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div className="min-w-0">
          <Badge tone="blue">Suplementación orientativa</Badge>
          <h1 className="mt-5 text-balance font-display text-4xl font-bold leading-[1.08] tracking-tight text-primary md:text-6xl">
            Tienda AuraBio
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-on-surface-variant">
            Explora fórmulas con evidencia graduada, límites declarados y enfoque responsable.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="w-full px-6 sm:w-auto sm:px-8">
              <Link href="/assessment">
                Empezar evaluación <ArrowRight className="cta-arrow h-4 w-4" aria-hidden />
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary" className="w-full px-6 sm:w-auto sm:px-8">
              <Link href="#catalogo">Explorar catálogo</Link>
            </Button>
          </div>
          <p className="mt-6 text-sm text-on-surface-variant">Apoyo orientativo, no consejo médico.</p>
        </div>

        {/* Composición de colección: tres mockups sobre panel orgánico, con mini badges */}
        <div className="relative mx-auto w-full min-w-0 max-w-md lg:max-w-none">
          <div className="relative overflow-hidden rounded-4xl bg-linear-to-br from-primary-fixed/45 via-surface-muted to-clinical-white px-4 pb-10 pt-12 sm:px-10">
            <svg viewBox="0 0 400 400" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
              <circle cx="330" cy="50" r="120" fill="var(--primary-fixed)" opacity="0.35" />
              <circle cx="40" cy="370" r="100" fill="var(--accent-gold)" opacity="0.16" />
              <path d="M-20 260 C120 210 260 250 420 180" fill="none" stroke="var(--primary)" strokeOpacity="0.09" strokeWidth="2" />
            </svg>
            <div className="relative flex items-end justify-center gap-2 sm:gap-4">
              <ProductVisual product={heroProducts[1]} className="w-28 translate-y-3 sm:w-32" />
              <ProductVisual product={heroProducts[0]} className="w-36 sm:w-44" />
              <ProductVisual product={heroProducts[2]} className="w-24 translate-y-5 opacity-90 sm:w-28" />
            </div>
            <span className="absolute left-5 top-5 rounded-full border border-outline-variant/60 bg-clinical-white/95 px-3.5 py-1.5 text-xs font-semibold text-primary shadow-soft">
              Evidencia A·B·C
            </span>
            <span className="absolute right-5 top-12 rounded-full border border-outline-variant/60 bg-clinical-white/95 px-3.5 py-1.5 text-xs font-semibold text-primary shadow-soft">
              Seguridad primero
            </span>
            <span className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3.5 py-1.5 text-xs font-semibold text-accent-gold shadow-soft">
              Sin diagnósticos
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustStrip() {
  return (
    <section className="bg-primary text-white" aria-label="Compromisos de la tienda">
      <div className="container-grid grid grid-cols-2 gap-x-6 gap-y-5 py-7 lg:grid-cols-4">
        {trustItems.map((item) => (
          <div key={item.title} className="flex gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-accent-gold">
              <item.icon className="h-4 w-4" aria-hidden />
            </span>
            <div>
              <p className="text-sm font-semibold">{item.title}</p>
              <p className="mt-0.5 text-xs leading-5 text-white/60">{item.copy}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function MarketplacePage() {
  return (
    <AppShell>
      <main>
        <MarketplaceHero />
        <TrustStrip />
        <div className="container-grid pb-16">
          <MarketplaceCatalog products={products} />
        </div>
      </main>
    </AppShell>
  );
}
