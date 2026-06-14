import Link from "next/link";
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  FlaskConical,
  Moon,
  Pill,
  ShieldAlert,
  XCircle,
} from "lucide-react";
import { evidenceLevelDefinitions } from "@aurabio/core/data/evidence";
import { goalLabels } from "@aurabio/core/data/assessment";
import { products } from "@aurabio/core/data/products";
import { ProductVisual } from "@aurabio/ui/home/product-visual";
import { Badge } from "@aurabio/ui/ui/badge";
import { Card } from "@aurabio/ui/ui/card";
import type { HealthGoal, Product } from "@aurabio/core/types";

export function ProductEvidenceSection({ product }: { product: Product }) {
  const definition = evidenceLevelDefinitions[product.evidenceLevel];
  const tone = product.evidenceLevel === "A" ? "green" : product.evidenceLevel === "B" ? "blue" : "gold";

  return (
    <section
      id="evidencia"
      aria-labelledby="evidencia-titulo"
      tabIndex={-1}
      // Al llegar por ancla o foco, highlight premium (ring mint + sombra suave)
      // en lugar del outline negro por defecto del navegador.
      className="scroll-mt-24 rounded-xl outline-none transition-shadow duration-300 focus:ring-2 focus:ring-primary-fixed focus:shadow-lift target:ring-2 target:ring-primary-fixed target:shadow-lift motion-reduce:transition-none"
    >
      <Card className="p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="evidencia-titulo" className="flex items-center gap-3 font-display text-2xl font-semibold text-primary">
            <FlaskConical className="h-6 w-6 text-science-blue" aria-hidden />
            Evidencia científica
          </h2>
          <Badge tone={tone}>{definition.badgeLabel}</Badge>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-lg bg-surface-muted p-4">
            <h3 className="text-sm font-semibold text-primary">{definition.title}</h3>
            <p className="mt-2 text-sm leading-6 text-on-surface-variant">{definition.description}</p>
          </div>
          <div className="rounded-lg bg-surface-muted p-4">
            <h3 className="text-sm font-semibold text-primary">Respaldado para</h3>
            <ul className="mt-2 space-y-2 text-sm leading-6 text-on-surface-variant">
              {product.evidenceDetail.supportedFor.map((item) => (
                <li key={item} className="flex gap-2">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-leaf-green" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg bg-surface-muted p-4">
            <h3 className="text-sm font-semibold text-primary">Lo que no afirma</h3>
            <ul className="mt-2 space-y-2 text-sm leading-6 text-on-surface-variant">
              {product.evidenceDetail.notClaimed.map((item) => (
                <li key={item} className="flex gap-2">
                  <XCircle className="mt-1 h-4 w-4 shrink-0 text-on-surface-variant" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Card>
    </section>
  );
}

export function ProductBenefitsList({ product }: { product: Product }) {
  return (
    <Card className="p-6">
      <h2 className="font-display text-2xl font-semibold text-primary">Beneficios orientativos</h2>
      <ul className="mt-5 space-y-3">
        {product.benefits.map((benefit) => (
          <li key={benefit} className="flex gap-3 text-sm leading-6 text-on-surface-variant">
            <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-leaf-green" aria-hidden />
            {benefit}
          </li>
        ))}
      </ul>
    </Card>
  );
}

const safetyGroups = [
  { key: "warnings", icon: AlertCircle, label: "Advertencia" },
  { key: "contraindications", icon: ShieldAlert, label: "Contraindicación" },
  { key: "interactions", icon: Pill, label: "Interacción" },
] as const;

export function ProductSafetySection({ product }: { product: Product }) {
  const items = safetyGroups.flatMap((group) =>
    product[group.key].map((text) => ({ icon: group.icon, label: group.label, text })),
  );

  return (
    <Card className="border-accent-gold/60 bg-accent-gold/15 p-6">
      <h2 className="flex items-center gap-3 font-display text-xl font-semibold text-primary">
        <AlertTriangle className="h-5 w-5 text-primary" aria-hidden />
        Seguridad antes de comprar
      </h2>
      <ul className="mt-4 space-y-3">
        {items.length ? (
          items.map((item) => (
            <li key={`${item.label}-${item.text}`} className="flex gap-3 text-sm leading-6 text-on-surface-variant">
              <item.icon className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden />
              <span>
                <span className="font-semibold text-primary">{item.label}: </span>
                {item.text}
              </span>
            </li>
          ))
        ) : (
          <li className="text-sm leading-6 text-on-surface-variant">
            No hay advertencias específicas registradas para este producto en estos datos de ejemplo.
          </li>
        )}
      </ul>
      <p className="mt-5 border-t border-accent-gold/60 pt-4 text-sm leading-6 text-on-surface-variant">
        <strong className="text-primary">Esto no es un diagnóstico médico.</strong> La información de esta página es educativa y
        orientativa: no debe usarse para diagnosticar, tratar o sustituir el criterio de un profesional sanitario. Si tomas
        medicación, sigues un tratamiento médico, estás embarazada o tienes síntomas persistentes, consulta antes de iniciar
        cualquier suplemento.
      </p>
    </Card>
  );
}

const goalRoutineCopy: Record<HealthGoal, string> = {
  sueno: "Como apoyo a una rutina de descanso estable.",
  estres: "Como apoyo a momentos de equilibrio y recuperación.",
  energia: "Como apoyo al día a día y al foco.",
  ganar_musculo: "Como apoyo al entrenamiento y la recuperación.",
  bajar_grasa: "Como apoyo a un plan de composición corporal con criterio.",
  longevidad: "Como apoyo a hábitos de largo plazo.",
  digestion: "Como apoyo al bienestar intestinal.",
  fitness: "Como apoyo a la constancia en el entrenamiento.",
  bienestar: "Como apoyo a tu base diaria de bienestar.",
};

export function ProductRoutineSection({ product }: { product: Product }) {
  const items = [
    { icon: Clock, label: "Momento del día", text: product.usageTiming },
    { icon: Pill, label: "Formato", text: product.format },
    { icon: CheckCircle2, label: "Cómo encaja", text: goalRoutineCopy[product.goals[0]] },
    { icon: Moon, label: "Lo que no sustituye", text: "Los hábitos siguen siendo la base: este producto solo los acompaña." },
  ];

  return (
    <section aria-labelledby="rutina-producto-titulo">
      <p className="text-xs font-semibold uppercase tracking-widest text-science-blue">Rutina real</p>
      <h2 id="rutina-producto-titulo" className="mt-3 font-display text-2xl font-bold text-primary md:text-3xl">
        Cómo encaja en tu rutina
      </h2>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <div key={item.label} className="card-lift rounded-2xl border border-outline-variant bg-clinical-white p-6">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-fixed/40 text-primary">
              <item.icon className="h-6 w-6" aria-hidden />
            </span>
            <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-on-surface-variant">{item.label}</p>
            <p className="mt-2 text-sm leading-6 font-medium text-primary">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function ProductAccordions({ product }: { product: Product }) {
  const definition = evidenceLevelDefinitions[product.evidenceLevel];

  const sections: { title: string; content: React.ReactNode }[] = [
    {
      title: "Descripción",
      content: <p>{product.longDescription}</p>,
    },
    {
      title: "Para quién puede tener sentido",
      content: (
        <ul className="space-y-2">
          {product.evidenceDetail.supportedFor.map((item) => (
            <li key={item} className="flex gap-2">
              <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-leaf-green" aria-hidden />
              {item}
            </li>
          ))}
          <li className="flex gap-2">
            <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-leaf-green" aria-hidden />
            Perfiles con objetivo de {product.goals.map((goal) => goalLabels[goal].toLowerCase()).join(", ")}.
          </li>
        </ul>
      ),
    },
    {
      title: "Cómo tomarlo",
      content: (
        <p>
          {product.format}. {product.usageTiming}. Mantén una pauta estable y revisa la etiqueta del producto; si tienes dudas
          sobre dosis o duración, coméntalo con un profesional sanitario.
        </p>
      ),
    },
    {
      title: "Evidencia y límites",
      content: (
        <div className="space-y-3">
          <p>{definition.description}</p>
          <ul className="space-y-2">
            {product.evidenceDetail.notClaimed.map((item) => (
              <li key={item} className="flex gap-2">
                <XCircle className="mt-1 h-4 w-4 shrink-0 text-on-surface-variant" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </div>
      ),
    },
    {
      title: "Seguridad y advertencias",
      content: (
        <ul className="space-y-2">
          {[...product.warnings, ...product.contraindications, ...product.interactions].map((item) => (
            <li key={item} className="flex gap-2">
              <ShieldAlert className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden />
              {item}
            </li>
          ))}
        </ul>
      ),
    },
    {
      title: "Preguntas frecuentes",
      content: (
        <div className="space-y-4">
          <div>
            <p className="font-semibold text-primary">¿Sustituye a mi medicación o a mi médico?</p>
            <p className="mt-1">No. Es apoyo nutricional orientativo y nunca reemplaza una pauta médica ni una consulta profesional.</p>
          </div>
          <div>
            <p className="font-semibold text-primary">¿Cuándo notaré algo?</p>
            <p className="mt-1">
              La respuesta individual varía y no está garantizada. Lo razonable es valorarlo junto a tus hábitos tras varias
              semanas de uso constante.
            </p>
          </div>
          <div>
            <p className="font-semibold text-primary">¿Puedo combinarlo con otros suplementos o medicación?</p>
            <p className="mt-1">
              Revisa la sección de seguridad de esta ficha y, si tomas medicación o sigues tratamiento, consulta antes con un
              profesional sanitario.
            </p>
          </div>
        </div>
      ),
    },
  ];

  return (
    <section aria-label="Información detallada del producto" className="divide-y divide-outline-variant rounded-2xl border border-outline-variant bg-clinical-white">
      {sections.map((section) => (
        <details key={section.title} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 font-display text-base font-semibold text-primary transition-colors hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary [&::-webkit-details-marker]:hidden">
            {section.title}
            <ChevronDown className="h-5 w-5 shrink-0 text-on-surface-variant transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none" aria-hidden />
          </summary>
          <div className="px-6 pb-6 text-sm leading-7 text-on-surface-variant">{section.content}</div>
        </details>
      ))}
    </section>
  );
}

export function RelatedProducts({ product }: { product: Product }) {
  const related = products
    .filter((item) => item.slug !== product.slug)
    .map((item) => ({
      item,
      shared: item.goals.filter((goal) => product.goals.includes(goal)).length,
    }))
    .sort((a, b) => b.shared - a.shared)
    .slice(0, 3)
    .map(({ item }) => item);

  if (!related.length) return null;

  return (
    <section aria-labelledby="relacionados-titulo">
      <p className="text-xs font-semibold uppercase tracking-widest text-science-blue">Combina bien con</p>
      <h2 id="relacionados-titulo" className="mt-3 font-display text-2xl font-bold text-primary md:text-3xl">
        También puede encajar con tu objetivo
      </h2>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {related.map((item) => (
          <div key={item.id} className="card-lift group flex flex-col rounded-2xl border border-outline-variant bg-clinical-white p-5 hover:border-primary">
            <div className="flex items-center justify-center rounded-xl bg-surface-muted py-5">
              <ProductVisual
                product={item}
                className="h-32 w-28 transition-transform duration-300 group-hover:-translate-y-1 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0"
              />
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <Badge tone={item.evidenceLevel === "A" ? "green" : item.evidenceLevel === "B" ? "blue" : "gold"}>
                Evidencia {item.evidenceLevel}
              </Badge>
              <Badge tone="neutral">{goalLabels[item.goals[0]]}</Badge>
            </div>
            <div className="mt-3 flex items-baseline justify-between gap-3">
              <h3 className="min-w-0 font-display text-base font-semibold leading-snug text-primary">{item.name}</h3>
              <span className="shrink-0 whitespace-nowrap font-display text-base font-bold text-primary">{item.price}€</span>
            </div>
            <div className="mt-auto pt-4">
              <Link
                href={`/marketplace/${item.slug}`}
                className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-full border border-primary text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
              >
                Ver detalles
                <ArrowRight className="cta-arrow h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
