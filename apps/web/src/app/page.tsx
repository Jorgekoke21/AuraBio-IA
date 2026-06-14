import Image from "next/image";
import Link from "next/link";
import { ArrowRight, FlaskConical } from "lucide-react";
import { AppShell } from "@aurabio/ui/layout/site-header";
import { DailyRoutine, GoalNavigator, HowItWorks, StatsStrip, WhatWeDontDo } from "@aurabio/ui/home/home-sections";
import { ProductCarousel } from "@aurabio/ui/home/product-carousel";
import { MedicalDisclaimer } from "@aurabio/ui/legal/medical-disclaimer";
import { Badge } from "@aurabio/ui/ui/badge";
import { Button } from "@aurabio/ui/ui/button";

export default function Home() {
  return (
    <AppShell>
      <main>
        <section className="home-hero relative isolate overflow-hidden">
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_76%_22%,rgba(186,237,226,0.48),transparent_30%),radial-gradient(circle_at_96%_72%,rgba(255,235,95,0.13),transparent_25%),linear-gradient(112deg,#fff_0%,#fff_38%,#f0faf6_72%,#fff_100%)]"
            aria-hidden="true"
          />

          {/* Imagen desktop/tablet: capa absoluta full-bleed anclada al borde
              derecho del viewport (no al contenedor), para una escena inmersiva. */}
          <div className="hero-scene-desktop pointer-events-none hidden lg:block" aria-hidden="true">
            <Image
              src="/images/hero-aura-desktop.webp"
              alt=""
              fill
              priority
              sizes="66vw"
              className="object-cover object-[center_right]"
            />
          </div>
          {/* Velo blanco desde la izquierda: protege la legibilidad del texto y
              funde la imagen sin borde rectangular. */}
          <div className="hero-text-shield pointer-events-none hidden lg:block" aria-hidden="true" />

          <div className="hero-container relative z-10 grid min-w-0 grid-cols-1 gap-7 py-8 sm:gap-8 sm:py-14 md:py-16 lg:min-h-(--hero-min-h) lg:grid-cols-[minmax(0,560px)_minmax(0,1fr)] lg:items-center lg:gap-10 lg:py-14 xl:grid-cols-[minmax(0,640px)_minmax(0,1fr)] 2xl:grid-cols-[minmax(0,720px)_minmax(0,1fr)]">
            <div className="relative z-30 min-w-0 max-w-[720px]">
              <Badge tone="blue" className="mb-4 sm:mb-6">
                <FlaskConical className="mr-2 h-4 w-4" aria-hidden />
                Criterio basado en evidencia
              </Badge>
              <h1 className="hero-title text-balance font-display font-bold tracking-tight text-primary">
                Suplementos que{" "}
                <span className="relative">
                  <span className="absolute inset-x-0 bottom-1 -z-10 h-3 bg-accent-gold/80 md:h-4" aria-hidden />
                  encajan contigo
                </span>
                , no con todo el mundo
              </h1>
              <p className="mt-4 max-w-[540px] text-base leading-6 text-on-surface-variant sm:mt-6 sm:text-lg sm:leading-8">
                Responde 15 preguntas y recibe un plan orientativo con evidencia, seguridad y recomendaciones personalizadas.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:mt-9 sm:flex-row">
                <Button asChild size="lg" className="h-11 w-full px-6 sm:h-12 sm:w-auto sm:px-8">
                  <Link href="/assessment">
                    Empezar evaluación <ArrowRight className="cta-arrow h-4 w-4" aria-hidden />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="secondary" className="h-11 w-full px-6 sm:h-12 sm:w-auto sm:px-8">
                  <Link href="/marketplace">Ver productos</Link>
                </Button>
              </div>
              <p className="mt-4 text-sm text-on-surface-variant sm:mt-6">Sin registro · Unos 3 minutos · Nunca diagnósticos</p>
            </div>

            {/* Imagen decorativa solo en tablet (768–1023px): banda de altura
                acotada. En móvil (<768px) se oculta y queda solo el fondo mint;
                en lg+ manda la capa absoluta full-bleed. */}
            <div className="hero-scene-mobile pointer-events-none relative hidden md:block lg:hidden" aria-hidden="true">
              <Image
                src="/images/hero-aura-mobile.webp"
                alt=""
                fill
                sizes="100vw"
                className="object-cover object-[center_right]"
              />
            </div>
          </div>
        </section>

        <StatsStrip />

        <GoalNavigator />

        <div id="science" className="scroll-mt-24">
          <HowItWorks />
        </div>

        <ProductCarousel />

        <DailyRoutine />

        <WhatWeDontDo />

        <section className="container-grid scroll-mt-24 py-16" id="disclaimer">
          <MedicalDisclaimer />
        </section>
      </main>
    </AppShell>
  );
}
