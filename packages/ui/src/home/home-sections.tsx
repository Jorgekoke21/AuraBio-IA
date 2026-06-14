import Link from "next/link";
import {
  Apple,
  ArrowRight,
  Bike,
  Brain,
  ClipboardCheck,
  Dumbbell,
  Flame,
  Heart,
  Leaf,
  MessageCircle,
  Moon,
  MoonStar,
  ShieldCheck,
  Sun,
  Sunrise,
  X,
  Zap,
} from "lucide-react";
import { riskFlagCatalog } from "@aurabio/core/recommendation-engine/safety-rules";
import { goalLabels } from "@aurabio/core/data/assessment";
import { routineMoments, type RoutineMomentKey } from "@aurabio/core/data/home-routine";
import type { HealthGoal } from "@aurabio/core/types";
import { Button } from "@aurabio/ui/ui/button";

const stats = [
  { value: "15", label: "Preguntas clave", copy: "Lo justo para entenderte, en unos 3 minutos." },
  { value: "A·B·C", label: "Evidencia graduada", copy: "Cada producto declara cuánta ciencia lo respalda." },
  { value: String(riskFlagCatalog.length), label: "Reglas de seguridad", copy: "Medicación y embarazo filtran antes que el marketing." },
  { value: "0", label: "Diagnósticos", copy: "Orientamos tu plan; tu salud la lleva tu médico." },
];

const marqueeItems = [
  "Evidencia graduada",
  "Sin diagnósticos",
  "Seguridad primero",
  "Formulación con criterio",
  "Personalizado por IA",
  "Transparencia total",
];

export function StatsStrip() {
  return (
    <section className="bg-primary text-white">
      <div className="overflow-hidden border-b border-primary/15 bg-accent-gold py-2.5 md:py-3" aria-hidden="true">
        <div className="marquee-mask">
          <div className="marquee-track">
            {/* Dos mitades idénticas: la animación desplaza el 50% exacto y el bucle es continuo. */}
            {[0, 1].map((half) => (
              <div
                key={half}
                className="flex shrink-0 items-center gap-8 pr-8 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary/85 md:gap-10 md:pr-10 md:text-xs md:tracking-widest"
              >
                {marqueeItems.map((item) => (
                  <span key={item} className="flex items-center gap-8 whitespace-nowrap md:gap-10">
                    {item}
                    <span className="text-primary/35">·</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="container-grid grid grid-cols-2 md:grid-cols-4">
        {stats.map((stat, index) => (
          <div
            key={stat.label}
            className={
              "px-4 py-8 md:px-6 md:py-12" +
              (index > 0 ? " md:border-l md:border-white/10" : "") +
              (index % 2 === 1 ? " border-l border-white/10" : "")
            }
          >
            <p className="font-display text-4xl font-bold text-accent-gold md:text-5xl">{stat.value}</p>
            <p className="mt-3 font-display text-sm font-semibold uppercase tracking-wide">{stat.label}</p>
            <p className="mt-2 text-sm leading-6 text-white/60">{stat.copy}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

const steps = [
  {
    icon: MessageCircle,
    iconClass: "bg-primary-fixed/60 text-primary",
    title: "Cuéntanos de ti",
    text: "15 preguntas conversacionales sobre tus hábitos, objetivos y contexto. Unos 3 minutos, sin registro previo.",
  },
  {
    icon: ShieldCheck,
    iconClass: "bg-blue-50 text-science-blue",
    title: "Cruzamos seguridad y evidencia",
    text: "Medicación, embarazo y tratamientos descartan opciones antes que el marketing. Solo queda lo que tiene respaldo.",
  },
  {
    icon: ClipboardCheck,
    iconClass: "bg-accent-gold/40 text-primary",
    title: "Recibe un plan claro",
    text: "Con afinidad por producto, evidencia graduada y una explicación honesta de por qué cada cosa está ahí.",
  },
];

export function HowItWorks() {
  return (
    <section className="container-grid scroll-mt-24 py-16 md:py-20">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-science-blue">Cómo funciona</p>
        <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-primary md:text-5xl">
          Primero entendemos. Luego recomendamos.
        </h2>
      </div>
      <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-3 md:gap-8">
        {steps.map((step, index) => (
          <div key={step.title} className="relative border-t border-outline-variant pt-8">
            <span className="absolute -top-4 left-0 bg-background pr-4 font-display text-sm font-bold tracking-widest text-on-surface-variant">
              0{index + 1}
            </span>
            <div className={`flex h-16 w-16 items-center justify-center rounded-2xl ${step.iconClass}`}>
              <step.icon className="h-7 w-7" aria-hidden />
            </div>
            <h3 className="mt-6 font-display text-xl font-semibold text-primary">{step.title}</h3>
            <p className="mt-3 text-sm leading-7 text-on-surface-variant">{step.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

const limits = [
  { title: "No diagnostica", text: "Tus respuestas orientan un plan, nunca etiquetan una condición." },
  { title: "No sustituye a tu médico", text: "Ante medicación, embarazo o tratamiento, la consulta va primero." },
  { title: "No cambia tu medicación", text: "Nunca sugerimos cambiar, reducir ni abandonar una pauta médica." },
  { title: "No promete curas", text: "Hablamos de apoyo y evidencia, no de resultados garantizados." },
];

export function WhatWeDontDo() {
  return (
    <section className="bg-primary py-16 text-white md:py-24">
      <div className="container-grid">
        <div className="mx-auto max-w-2xl text-center">
          <p className="flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-widest text-accent-gold">
            <ShieldCheck className="h-4 w-4" aria-hidden />
            Nuestro compromiso
          </p>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight md:text-4xl">
            Suplementación responsable, sin promesas médicas
          </h2>
          <p className="mt-4 text-white/70">
            Cuatro límites que no cruzamos. No son letra pequeña: son el criterio del producto.
          </p>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {limits.map((limit) => (
            <div key={limit.title} className="rounded-2xl border border-white/10 bg-white/5 p-6 transition-colors hover:border-white/25 hover:bg-white/10">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10">
                <X className="h-4 w-4 text-accent-gold" aria-hidden />
              </span>
              <p className="mt-4 font-display font-semibold">{limit.title}</p>
              <p className="mt-2 text-sm leading-6 text-white/65">{limit.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 text-center text-sm text-white/60">
          <Link href="/terms" className="font-semibold text-accent-gold underline-offset-4 hover:underline">
            Lee el aviso médico completo
          </Link>
        </p>
      </div>
    </section>
  );
}

const goalNavItems: { goal: HealthGoal; icon: typeof Zap; tagline: string }[] = [
  { goal: "sueno", icon: Moon, tagline: "Descanso, relajación y rutina nocturna" },
  { goal: "energia", icon: Zap, tagline: "Soporte diario y foco" },
  { goal: "estres", icon: Brain, tagline: "Equilibrio y recuperación" },
  { goal: "ganar_musculo", icon: Dumbbell, tagline: "Rendimiento y recuperación" },
  { goal: "digestion", icon: Apple, tagline: "Bienestar intestinal" },
  { goal: "longevidad", icon: Leaf, tagline: "Hábitos y soporte celular" },
  { goal: "bajar_grasa", icon: Flame, tagline: "Composición corporal con criterio" },
  { goal: "fitness", icon: Bike, tagline: "Entrenamiento y constancia" },
  { goal: "bienestar", icon: Heart, tagline: "Tu base diaria de bienestar" },
];

export function GoalNavigator() {
  return (
    <section className="container-grid scroll-mt-24 py-16 md:py-20" id="objetivos" aria-labelledby="objetivos-titulo">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-science-blue">Explora por objetivo</p>
          <h2 id="objetivos-titulo" className="mt-3 font-display text-3xl font-bold text-primary md:text-5xl">
            ¿Cuál es tu objetivo?
          </h2>
        </div>
        <p className="max-w-sm text-on-surface-variant">
          Explora la tienda por objetivo, o deja que la evaluación guiada lo cruce todo por ti.
        </p>
      </div>
      <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
        {goalNavItems.map((item) => (
          <Link
            key={item.goal}
            href={`/marketplace?goal=${item.goal}`}
            className="card-lift group flex flex-col gap-4 rounded-2xl border border-outline-variant bg-clinical-white p-5 hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-fixed/40 text-primary transition-colors group-hover:bg-accent-gold/60">
              <item.icon className="h-7 w-7" aria-hidden />
            </span>
            <span>
              <span className="block font-display text-base font-semibold text-primary">{goalLabels[item.goal]}</span>
              <span className="mt-1 block text-xs leading-5 text-on-surface-variant">{item.tagline}</span>
            </span>
          </Link>
        ))}
        <Link
          href="/assessment"
          className="card-lift group flex flex-col justify-between gap-4 rounded-2xl bg-primary p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-gold text-primary">
            <ArrowRight className="cta-arrow h-7 w-7" aria-hidden />
          </span>
          <span>
            <span className="block font-display text-base font-semibold text-white">No lo tengo claro</span>
            <span className="mt-1 block text-xs leading-5 text-white/70">Haz la evaluación guiada y te orientamos paso a paso</span>
          </span>
        </Link>
      </div>
    </section>
  );
}

const momentIcons: Record<RoutineMomentKey, typeof Sun> = {
  manana: Sunrise,
  dia: Sun,
  noche: MoonStar,
};

export function DailyRoutine() {
  return (
    <section className="bg-surface-muted py-16 md:py-24" aria-labelledby="rutina-titulo">
      <div className="container-grid">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-science-blue">Rutina real</p>
          <h2 id="rutina-titulo" className="mt-3 font-display text-3xl font-bold text-primary md:text-4xl">
            Tu día con AuraBio
          </h2>
          <p className="mt-4 text-on-surface-variant">
            Los suplementos acompañan a los hábitos, no los sustituyen. Así encaja un plan en una rutina real.
          </p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {routineMoments.map((moment) => {
            const Icon = momentIcons[moment.key];
            return (
              <div key={moment.key} className="card-lift rounded-2xl border border-outline-variant bg-clinical-white p-7">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-fixed/40 text-primary">
                  <Icon className="h-7 w-7" aria-hidden />
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold text-primary">{moment.title}</h3>
                <p className="mt-3 text-sm leading-6 text-on-surface-variant">{moment.habit}</p>
                <ul className="mt-5 space-y-3 border-t border-outline-variant pt-5">
                  {moment.products.map((product) => (
                    <li key={product.id} className="text-sm">
                      <Link
                        href={`/marketplace/${product.slug}`}
                        className="font-semibold text-primary underline-offset-4 transition-colors hover:text-science-blue hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                      >
                        {product.name}
                      </Link>
                      <p className="mt-0.5 text-xs text-on-surface-variant">{product.usageTiming}</p>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
        <div className="mt-10 text-center">
          <Button asChild size="lg">
            <Link href="/assessment">
              Crear mi rutina personalizada
              <ArrowRight className="cta-arrow h-4 w-4" aria-hidden />
            </Link>
          </Button>
          <p className="mt-5 text-xs text-on-surface-variant">
            Ejemplo orientativo de organización horaria. Tu plan real depende de la evaluación y, si procede, de tu equipo sanitario.
          </p>
        </div>
      </div>
    </section>
  );
}
