"use client";

import Link from "next/link";
import { useMemo } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  Brain,
  CheckCircle2,
  Cpu,
  RotateCcw,
  ShieldAlert,
  ShoppingBag,
  Sparkles,
  Target,
  UserRound,
} from "lucide-react";
import { goalLabels } from "@aurabio/core/data/assessment";
import { getProfileIndicators, type ProfileIndicator } from "@aurabio/core/profile/indicators";
import type { AssessmentProfile, RecommendationResult } from "@aurabio/core/types";
import { MedicalDisclaimer } from "@aurabio/ui/legal/medical-disclaimer";
import { RecommendationCard } from "@aurabio/ui/recommendations/recommendation-card";
import { Badge } from "@aurabio/ui/ui/badge";
import { Button } from "@aurabio/ui/ui/button";
import { Card } from "@aurabio/ui/ui/card";

type ResultExperienceProps = {
  result: RecommendationResult;
  profile?: AssessmentProfile | null;
  mode: "live" | "saved";
  createdAt?: string;
  isLoggedIn?: boolean | null;
};

function ScoreRing({ value }: { value: number }) {
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (value / 100) * circumference;

  return (
    <div className="relative h-36 w-36 shrink-0" aria-label={`Afinidad global ${value} de 100`}>
      <svg viewBox="0 0 112 112" className="h-full w-full -rotate-90" aria-hidden="true">
        <circle cx="56" cy="56" r={radius} fill="none" stroke="var(--primary-fixed)" strokeOpacity="0.5" strokeWidth="9" />
        <circle
          cx="56"
          cy="56"
          r={radius}
          fill="none"
          stroke="var(--primary)"
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-4xl font-bold text-primary">{value}</span>
        <span className="text-xs font-semibold text-on-surface-variant">de 100</span>
      </div>
    </div>
  );
}

function ProfileRadar({ indicators }: { indicators: ProfileIndicator[] }) {
  const centerX = 132;
  const centerY = 112;
  const radius = 68;
  const labelDistance = radius + 14;
  const points = indicators.map((indicator, index) => {
    const angle = -Math.PI / 2 + (index * Math.PI * 2) / indicators.length;
    const scale = indicator.value / 100;
    return {
      ...indicator,
      x: centerX + Math.cos(angle) * radius * scale,
      y: centerY + Math.sin(angle) * radius * scale,
      outerX: centerX + Math.cos(angle) * radius,
      outerY: centerY + Math.sin(angle) * radius,
      labelX: centerX + Math.cos(angle) * labelDistance,
      labelY: centerY + Math.sin(angle) * labelDistance,
    };
  });
  const polygon = points.map((point) => `${point.x},${point.y}`).join(" ");
  const outerPolygon = points.map((point) => `${point.outerX},${point.outerY}`).join(" ");

  return (
    <svg viewBox="0 0 264 224" className="mx-auto w-full max-w-80" role="img" aria-label="Indicadores normalizados del perfil">
      <polygon points={outerPolygon} fill="var(--surface-muted)" stroke="var(--outline-variant)" strokeWidth="1" />
      <polygon
        points={points.map((point) => `${centerX + (point.outerX - centerX) * 0.5},${centerY + (point.outerY - centerY) * 0.5}`).join(" ")}
        fill="none"
        stroke="var(--outline-variant)"
        strokeWidth="1"
      />
      {points.map((point) => (
        <line key={point.key} x1={centerX} y1={centerY} x2={point.outerX} y2={point.outerY} stroke="var(--outline-variant)" strokeWidth="1" />
      ))}
      <polygon points={polygon} fill="var(--primary-fixed)" fillOpacity="0.7" stroke="var(--primary)" strokeWidth="2" />
      {points.map((point) => (
        <g key={point.key}>
          <circle cx={point.x} cy={point.y} r="3.5" fill="var(--primary)" />
          <text
            x={point.labelX}
            y={point.labelY}
            textAnchor={Math.abs(point.labelX - centerX) < 8 ? "middle" : point.labelX > centerX ? "start" : "end"}
            dominantBaseline="middle"
            className="fill-on-surface-variant text-[10px] font-semibold"
          >
            {point.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function ResultExperience({ result, profile, mode, createdAt, isLoggedIn = null }: ResultExperienceProps) {
  const isSaved = mode === "saved";
  const profileForIndicators = useMemo<AssessmentProfile>(
    () => profile ?? { mainGoal: result.mainGoal, answers: [] },
    [profile, result.mainGoal],
  );
  const indicators = useMemo(() => getProfileIndicators(profileForIndicators), [profileForIndicators]);
  const hasProfileData = profileForIndicators.answers.length > 0;
  const hasSafetyFlags = result.riskFlags.length > 0;
  const recommendationScore = result.recommendations.length
    ? Math.round(result.recommendations.reduce((total, item) => total + item.score, 0) / result.recommendations.length)
    : 0;
  const localFallbackText = `${result.summary} ${result.disclaimer}`.replace(/\s+/g, " ").trim();
  const hasLegacyInternalNote = result.aiReasoning.includes("la clave de OpenAI no esta configurada");
  const aiReasoning = result.aiReasoning
    .replace(/La explicacion se ha generado con el modo local porque la clave de OpenAI no esta configurada\.?\s*/g, "")
    .replace(/\s+/g, " ")
    .trim();
  const isLocalMode = result.aiSource ? result.aiSource === "local" : aiReasoning === localFallbackText || hasLegacyInternalNote;
  const reasoningPoints = aiReasoning.split(/(?<=[.!?])\s+/).filter(Boolean);
  const formattedDate = createdAt
    ? new Intl.DateTimeFormat("es-ES", { dateStyle: "long" }).format(new Date(createdAt))
    : null;

  const summaryItems = [
    { label: "Objetivo principal", value: goalLabels[result.mainGoal] },
    { label: "Afinidad global", value: `${recommendationScore}/100` },
    { label: "Nivel de seguridad", value: result.riskLevel },
    {
      label: "Recomendaciones",
      value: `${result.recommendations.length} ${result.recommendations.length === 1 ? "producto" : "productos"}`,
    },
  ];

  return (
    <main className="flex-1 pb-16">
      <section className="bg-surface-muted">
        <div className="container-grid py-12 md:py-16">
          <Badge tone="blue">{isSaved ? "Análisis guardado" : "Resultado de tu evaluación"}</Badge>
          <h1 className="mt-4 text-balance font-display text-3xl font-bold tracking-tight text-primary sm:text-4xl md:text-5xl">
            Tu plan orientativo AuraBio
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-on-surface-variant">
            {isSaved
              ? `Resultado guardado${formattedDate ? ` el ${formattedDate}` : ""}. Esta vista no recalcula ni modifica tu análisis.`
              : "Estas recomendaciones se han filtrado por objetivo, evidencia disponible y criterios de seguridad. No sustituyen el consejo médico."}
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {summaryItems.map((item) => (
              <div key={item.label} className="min-w-0 rounded-2xl border border-outline-variant bg-clinical-white p-4 shadow-soft sm:p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-on-surface-variant">{item.label}</p>
                <p className="mt-2 font-display text-lg font-semibold capitalize text-primary">{item.value}</p>
              </div>
            ))}
          </div>

          {hasSafetyFlags ? (
            <div className="mt-6 flex gap-3 rounded-2xl border border-accent-gold/70 bg-accent-gold/15 p-5 text-sm leading-6 text-on-surface-variant">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
              <div>
                <p className="font-semibold text-primary">
                  Consulta con un profesional sanitario antes de iniciar cualquier suplemento.
                </p>
                <p className="mt-1">
                  La evaluación ha detectado factores que requieren prudencia. El plan se mantiene conservador y no sustituye
                  el criterio médico.
                </p>
              </div>
            </div>
          ) : null}
        </div>
      </section>

      <div className="container-grid mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px]">
        <section className="space-y-10">
          <Card className="p-6 sm:p-8">
            <div className="grid items-center gap-6 sm:grid-cols-[auto_1fr] sm:gap-10">
              <ScoreRing value={recommendationScore} />
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-on-surface-variant">Afinidad global</p>
                <h2 className="mt-2 font-display text-2xl font-bold text-primary md:text-3xl">
                  {recommendationScore >= 75
                    ? "Alta coincidencia con tu perfil"
                    : recommendationScore >= 55
                      ? "Coincidencia moderada"
                      : "Base inicial prudente"}
                </h2>
                <p className="mt-3 text-sm leading-7 text-on-surface-variant">
                  Es la puntuación media de las recomendaciones que han superado tus filtros de seguridad. No representa un
                  diagnóstico ni una probabilidad de mejora: orienta por dónde empezar con criterio.
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="flex items-center gap-3 font-display text-xl font-semibold text-primary">
              <AlertTriangle className="h-5 w-5 text-primary" aria-hidden />
              Alertas de seguridad
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {result.riskFlags.length ? (
                result.riskFlags.map((flag) => (
                  <span
                    key={flag}
                    className="inline-flex items-center gap-1.5 rounded-full bg-accent-gold/25 px-3.5 py-1.5 text-xs font-semibold text-primary"
                  >
                    <ShieldAlert className="h-3.5 w-3.5" aria-hidden />
                    {flag.replaceAll("_", " ")}
                  </span>
                ))
              ) : (
                <Badge tone="green">Sin alertas relevantes</Badge>
              )}
            </div>
            {result.riskFlags.length ? (
              <p className="mt-4 text-sm leading-6 text-on-surface-variant">
                Estas señales hacen el plan más conservador. Coméntalas con un profesional sanitario antes de empezar.
              </p>
            ) : null}
          </Card>

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-science-blue">
              {isSaved ? "Plan guardado" : "Tu plan"}
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-primary md:text-3xl">Tus recomendaciones prioritarias</h2>
            <p className="mt-2 text-on-surface-variant">Ordenadas por afinidad con tu perfil tras aplicar los filtros de seguridad.</p>
            <div className="mt-6 space-y-5">
              {result.recommendations.map((item, index) => (
                <RecommendationCard key={item.supplement.id} item={item} priority={index + 1} />
              ))}
            </div>
          </div>

          <Card className={isLocalMode ? "p-6 sm:p-8" : "border-secondary/30 p-6 sm:p-8"}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="flex items-center gap-3 font-display text-2xl font-bold text-primary">
                {isLocalMode ? (
                  <Cpu className="h-6 w-6 text-on-surface-variant" aria-hidden />
                ) : (
                  <Brain className="h-6 w-6 text-science-blue" aria-hidden />
                )}
                Por qué estas recomendaciones
              </h2>
              <Badge tone={isLocalMode ? "neutral" : "blue"}>
                {isSaved ? "Explicación guardada" : isLocalMode ? "Análisis local" : "Asistida por IA"}
              </Badge>
            </div>
            {reasoningPoints.length > 2 ? (
              <ul className="mt-5 max-w-3xl space-y-3">
                {reasoningPoints.map((point) => (
                  <li key={point} className="flex gap-3 text-sm leading-7 text-on-surface-variant">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-fixed ring-1 ring-primary/30" aria-hidden />
                    {point}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 max-w-3xl text-sm leading-7 text-on-surface-variant">{aiReasoning}</p>
            )}
            <p className="mt-5 border-t border-outline-variant pt-4 text-xs leading-5 text-on-surface-variant">
              {result.profileSummary}
            </p>
          </Card>

          <div className="rounded-3xl bg-primary p-6 text-white sm:p-8">
            <h2 className="font-display text-2xl font-bold">Hábitos base</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-white/70">
              Los hábitos son la base: ningún suplemento funciona sin ellos. Empieza por aquí antes de añadir nada.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {result.habits.map((habit) => (
                <li key={habit} className="flex gap-3 rounded-2xl bg-white/5 p-4 text-sm leading-6 text-white/85">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-gold" aria-hidden />
                  {habit}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold text-primary">Seguridad y límites</h2>
            <p className="mt-2 text-sm leading-6 text-on-surface-variant">
              Esto no es un diagnóstico médico. No sustituye la consulta profesional. No cambies medicación ni inicies
              protocolos sin consultar.
            </p>
            <div className="mt-4">
              <MedicalDisclaimer />
            </div>
          </div>

          <div className="rounded-3xl border border-outline-variant bg-clinical-white p-6 shadow-soft sm:p-8">
            <h2 className="font-display text-2xl font-bold text-primary">Siguientes pasos</h2>
            <p className="mt-2 text-sm text-on-surface-variant">
              {isSaved
                ? "Estás consultando el snapshot guardado de esta evaluación."
                : "Tu plan queda guardado en este dispositivo."}
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {isSaved ? (
                <Button asChild size="lg" variant="secondary" className="px-7">
                  <Link href="/dashboard">
                    <ArrowLeft className="h-4 w-4" aria-hidden />
                    Volver a Mi plan
                  </Link>
                </Button>
              ) : null}
              <Button asChild size="lg" className="px-7">
                <Link href="/marketplace">
                  <ShoppingBag className="h-4 w-4" aria-hidden />
                  Ver tienda
                </Link>
              </Button>
              <Button asChild size="lg" variant="secondary" className="px-7">
                <Link href="/assessment">
                  <RotateCcw className="h-4 w-4" aria-hidden />
                  Repetir evaluación
                </Link>
              </Button>
              {!isSaved && isLoggedIn === false ? (
                <Button asChild size="lg" variant="accent" className="px-7">
                  <Link href="/register">
                    <UserRound className="h-4 w-4" aria-hidden />
                    Crear cuenta para guardar mi plan
                  </Link>
                </Button>
              ) : null}
            </div>
          </div>
        </section>

        <aside className="space-y-5">
          <Card className="p-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-on-surface-variant">Mapa de bienestar</p>
            <h2 className="mt-2 font-display text-xl font-semibold text-primary">Indicadores del perfil</h2>
            <ProfileRadar indicators={indicators} />
            {!hasProfileData ? (
              <p className="text-xs leading-5 text-on-surface-variant">
                No hay respuestas disponibles para este resultado; el gráfico usa una base neutral.
              </p>
            ) : null}
          </Card>
          <Card className="p-6">
            <h2 className="flex items-center gap-2.5 font-display text-lg font-semibold text-primary">
              <Target className="h-5 w-5 text-primary" aria-hidden />
              Resumen del perfil
            </h2>
            <p className="mt-3 text-sm leading-7 text-on-surface-variant">{result.summary}</p>
          </Card>
          <Card className="bg-primary-fixed/20 p-6">
            <h2 className="flex items-center gap-2.5 font-display text-lg font-semibold text-primary">
              <Sparkles className="h-5 w-5 text-primary" aria-hidden />
              Cómo usar este plan
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm leading-6 text-on-surface-variant">
              <li>Empieza por los hábitos base.</li>
              <li>Incorpora un producto cada vez, no todos a la vez.</li>
              <li>Si tomas medicación, consulta antes con un profesional.</li>
            </ul>
          </Card>
          <MedicalDisclaimer compact />
        </aside>
      </div>
    </main>
  );
}
