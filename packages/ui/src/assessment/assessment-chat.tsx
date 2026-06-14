"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import {
  Activity,
  ArrowRight,
  CalendarDays,
  Check,
  CheckCircle2,
  Droplets,
  FlaskConical,
  HeartPulse,
  Leaf,
  Loader2,
  MoonStar,
  Pill,
  ShieldAlert,
  ShieldCheck,
  Smile,
  Sparkles,
  Stethoscope,
  Target,
  UserRound,
  Utensils,
  Waves,
  WheatOff,
  type LucideIcon,
} from "lucide-react";
import {
  assessmentQuestions,
  type AssessmentQuestionIcon,
} from "@aurabio/core/data/assessment";
import { createAssessmentProfile } from "@aurabio/core/assessment/profile";
import { generateRecommendation } from "@aurabio/core/recommendation-engine/generate-recommendation";
import { detectRiskFlags } from "@aurabio/core/recommendation-engine/safety-rules";
import { getCurrentUser, saveAssessment, saveRecommendationResult } from "@aurabio/db/queries/user";
import { Button } from "@aurabio/ui/ui/button";
import { cn } from "@aurabio/ui/utils";
import type { AssessmentAnswer, RecommendationResult, RiskFlag } from "@aurabio/core/types";

type FormValue = { detail: string };

const assessmentStorageKey = "aurabio_assessment";
const resultStorageKey = "aurabio_recommendation_result";
const answerTransitionMs = 850;

const progressPhases = [
  { label: "Perfil", start: 0 },
  { label: "Objetivo", start: 2 },
  { label: "Hábitos", start: 3 },
  { label: "Seguridad", start: 8 },
  { label: "Contexto", start: 12 },
];

/** Microcopy conversacional por fase: orienta sin prometer diagnóstico. */
const phaseMicrocopy = [
  "Vamos paso a paso",
  "Esto nos ayuda a ajustar la recomendación",
  "Puedes responder de forma aproximada",
  "Primero seguridad, luego recomendación",
  "Último tramo: contexto que afina tu plan",
];

const quickTextAnswers: Record<string, string[]> = {
  dietary_restrictions: ["Ninguna", "Vegetariana/vegana", "Intolerancia o alergia"],
  prior_supplements: ["No uso suplementos", "Uso ocasional", "Uso diario"],
  medication: ["No tomo medicación", "Tomo medicación"],
  medical_treatments: ["No sigo tratamientos", "Sigo tratamiento médico"],
};

const emptyAnswerFallbacks: Record<string, string> = {
  dietary_restrictions: "ninguna",
  prior_supplements: "ninguno",
  medication: "ninguno",
  medical_treatments: "ninguno",
};

const questionIcons: Record<AssessmentQuestionIcon, LucideIcon> = {
  activity: Activity,
  age: CalendarDays,
  diet: Utensils,
  digestion: HeartPulse,
  goal: Target,
  hydration: Droplets,
  medication: Pill,
  mood: Smile,
  sleep: MoonStar,
  stress: Waves,
  supplements: FlaskConical,
  treatments: Stethoscope,
  restrictions: WheatOff,
  sex: UserRound,
};

const safetyMessages: Partial<Record<RiskFlag, string>> = {
  medicacion_actual: "Has indicado medicación actual. Antes de combinarla con suplementos, consulta con un profesional sanitario.",
  tratamientos_medicos: "Hay un tratamiento médico activo. Tu resultado será conservador y requiere validación profesional.",
  embarazo_lactancia: "En embarazo, lactancia o fertilidad no debes iniciar suplementos sin supervisión sanitaria.",
  hormonal_sensible: "Este contexto hormonal requiere especial prudencia y valoración profesional si los síntomas persisten.",
  digestivo_intenso: "Los síntomas digestivos intensos o persistentes deben valorarse con un profesional sanitario.",
};

/** Pasos visuales de la pantalla de carga final; no muestran puntuaciones. */
const loadingSteps = [
  { icon: ShieldCheck, label: "Revisando seguridad" },
  { icon: Target, label: "Ordenando prioridades" },
  { icon: Sparkles, label: "Preparando recomendaciones" },
];

const delay = (milliseconds: number) => new Promise((resolve) => window.setTimeout(resolve, milliseconds));

async function requestRecommendation(answers: AssessmentAnswer[]): Promise<RecommendationResult> {
  const profile = createAssessmentProfile(answers);

  try {
    const response = await fetch("/api/ai/explain", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(profile),
    });

    if (!response.ok) throw new Error("Recommendation API failed");
    return (await response.json()) as RecommendationResult;
  } catch {
    return generateRecommendation(profile);
  }
}

export function AssessmentChat() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<AssessmentAnswer[]>([]);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null);
  const [safetyNotice, setSafetyNotice] = useState<string | null>(null);
  const [closingAnswers, setClosingAnswers] = useState<AssessmentAnswer[] | null>(null);
  const [loadingStep, setLoadingStep] = useState(0);
  const { register, reset, getValues, setValue } = useForm<FormValue>({ defaultValues: { detail: "" } });
  const question = assessmentQuestions[step];
  const QuestionIcon = questionIcons[question.icon];
  const quickAnswers = quickTextAnswers[question.key] ?? [];
  const progress = Math.round(((step + 1) / assessmentQuestions.length) * 100);
  const selectedValue = useMemo(
    () => answers.find((answer) => answer.questionKey === question.key)?.answerValue,
    [answers, question.key],
  );
  useEffect(() => {
    void getCurrentUser().then((user) => setIsLoggedIn(Boolean(user)));
  }, []);

  // Avanza los pasos visuales de la pantalla de carga (solo presentación;
  // el envío real lo gestiona finish() con sus propios tiempos).
  useEffect(() => {
    if (!closingAnswers) return;
    setLoadingStep(0);
    const timers = [
      window.setTimeout(() => setLoadingStep(1), 700),
      window.setTimeout(() => setLoadingStep(2), 1400),
    ];
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [closingAnswers]);

  async function finish(nextAnswers: AssessmentAnswer[]) {
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      localStorage.setItem(assessmentStorageKey, JSON.stringify(nextAnswers));
      const result = await requestRecommendation(nextAnswers);
      localStorage.setItem(resultStorageKey, JSON.stringify(result));

      const user = await getCurrentUser();
      if (user) {
        const profile = createAssessmentProfile(nextAnswers);
        const assessment = await saveAssessment({ answers: nextAnswers, profile });
        if (assessment) {
          await saveRecommendationResult({ assessmentId: assessment.id, result });
        }
      }

      router.push("/results");
    } catch {
      setSubmitError("No hemos podido guardar el resultado. Revisa la conexión e inténtalo de nuevo.");
      setIsSubmitting(false);
    }
  }

  async function commit(value: string) {
    if (isSubmitting || isTransitioning) return;

    const detail = getValues("detail").trim();
    const answerValue = value.trim() || emptyAnswerFallbacks[question.key] || "no_indicado";
    const nextAnswers = [
      ...answers.filter((answer) => answer.questionKey !== question.key),
      { questionKey: question.key, answerValue, answerText: detail || undefined },
    ];
    const previousFlags = detectRiskFlags(answers);
    const nextFlags = detectRiskFlags(nextAnswers);
    const newSafetyFlag = nextFlags.find(
      (flag) => flag !== "consulta_recomendada" && !previousFlags.includes(flag),
    );

    setAnswers(nextAnswers);
    setSafetyNotice(newSafetyFlag ? safetyMessages[newSafetyFlag] ?? null : null);
    setIsTransitioning(true);
    await delay(answerTransitionMs);

    if (step < assessmentQuestions.length - 1) {
      setStep((current) => current + 1);
      reset();
      setSafetyNotice(null);
      setIsTransitioning(false);
      return;
    }

    setClosingAnswers(nextAnswers);
    setIsTransitioning(false);
    await delay(1800);
    await finish(nextAnswers);
  }

  const activePhase = progressPhases.reduce(
    (current, phase, index) => (step >= phase.start ? index : current),
    0,
  );

  return (
    <div className="relative flex min-h-screen flex-col bg-surface-muted">
      {/* formas orgánicas muy suaves de fondo */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none fixed inset-0 h-full w-full"
        aria-hidden="true"
      >
        <circle cx="1320" cy="80" r="260" fill="var(--primary-fixed)" opacity="0.18" />
        <circle cx="80" cy="860" r="220" fill="var(--accent-gold)" opacity="0.08" />
        <path d="M-40 640 C260 560 520 620 760 520" fill="none" stroke="var(--primary)" strokeOpacity="0.05" strokeWidth="2" />
      </svg>

      {/* header minimal de la evaluación + progreso, en un único bloque sticky */}
      <div className="sticky top-0 z-20 border-b border-outline-variant/60 bg-clinical-white/90 backdrop-blur-md">
        <header className="container-grid flex h-14 items-center justify-between gap-4 md:h-16">
          <Link href="/" className="inline-flex items-center gap-2 font-display text-lg font-bold tracking-tight text-primary" aria-label="AuraBio AI, inicio">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-accent-gold">
              <Leaf className="h-3.5 w-3.5" aria-hidden />
            </span>
            AuraBio AI
          </Link>
          <p className="hidden text-sm font-semibold text-on-surface-variant sm:block">Evaluación IA</p>
          <Link
            href="/marketplace"
            className="text-sm font-semibold text-on-surface-variant underline-offset-4 transition-colors hover:text-primary hover:underline"
          >
            Volver a la tienda
          </Link>
        </header>
        <div className="container-grid pb-2.5">
          <div className="mx-auto max-w-3xl">
            <div className="flex items-center justify-between gap-4 text-sm font-semibold">
              <p className="text-on-surface-variant">
                Paso {step + 1} de {assessmentQuestions.length}
              </p>
              <p className="hidden text-xs tracking-wide text-on-surface-variant sm:block" aria-hidden="true">
                {progressPhases.map((phase, index) => (
                  <span key={phase.label}>
                    {index > 0 ? <span className="mx-2 text-outline-variant">·</span> : null}
                    <span className={index === activePhase ? "text-primary" : index < activePhase ? "text-primary/50" : "text-on-surface-variant/50"}>
                      {phase.label}
                    </span>
                  </span>
                ))}
              </p>
              <p className="text-primary">{progress}%</p>
            </div>
            <p className="mt-0.5 text-xs font-semibold text-primary sm:hidden">Fase: {progressPhases[activePhase].label}</p>
            <div
              className="mt-2 grid grid-cols-15 gap-1"
              role="progressbar"
              aria-valuemin={1}
              aria-valuemax={assessmentQuestions.length}
              aria-valuenow={step + 1}
              aria-label={`Progreso: paso ${step + 1} de ${assessmentQuestions.length}`}
            >
              {assessmentQuestions.map((item, index) => (
                <span
                  key={item.key}
                  className={cn(
                    "h-1.5 rounded-full transition-colors duration-300",
                    index <= step ? "bg-primary" : "bg-surface-container",
                  )}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* justify-center equilibra verticalmente las preguntas cortas en desktop
          sin perder el anclaje superior cuando el contenido llena la pantalla */}
      <main className="container-grid relative flex flex-1 flex-col justify-center py-8 md:py-10">
        <div className="mx-auto grid w-full max-w-3xl gap-8 lg:max-w-5xl lg:grid-cols-[minmax(0,1fr)_250px]">
          <div className="lg:mx-auto lg:w-full lg:max-w-3xl">
            {closingAnswers ? (
              <section
                className="assessment-enter rounded-3xl border border-outline-variant bg-clinical-white p-7 text-center shadow-soft sm:p-10"
                aria-live="polite"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary-fixed text-primary">
                  <Sparkles className="h-7 w-7" />
                </div>
                <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-science-blue">Perfil completado</p>
                <h1 className="mt-2 font-display text-3xl font-bold text-primary sm:text-4xl">
                  Estamos preparando tu resultado
                </h1>
                <p className="mx-auto mt-3 max-w-xl text-on-surface-variant">
                  Cruzamos tus respuestas con criterios de seguridad, evidencia y afinidad con tu objetivo.
                </p>
                <ul className="mx-auto mt-8 max-w-sm space-y-3 text-left">
                  {loadingSteps.map((item, index) => {
                    const done = index < loadingStep;
                    const active = index === loadingStep;
                    return (
                      <li
                        key={item.label}
                        className={cn(
                          "flex items-center gap-3 rounded-2xl border p-4 transition-all duration-500 motion-reduce:transition-none",
                          done
                            ? "border-primary-fixed bg-primary-fixed/30"
                            : active
                              ? "border-accent-gold/70 bg-accent-gold/15"
                              : "border-outline-variant/60 bg-surface-muted opacity-60",
                        )}
                      >
                        <span
                          className={cn(
                            "flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors duration-500",
                            done ? "bg-primary text-white" : active ? "bg-accent-gold/60 text-primary" : "bg-surface-container text-on-surface-variant",
                          )}
                        >
                          {done ? (
                            <Check className="h-4 w-4" aria-hidden />
                          ) : active ? (
                            <Loader2 className="h-4 w-4 animate-spin motion-reduce:animate-none" aria-hidden />
                          ) : (
                            <item.icon className="h-4 w-4" aria-hidden />
                          )}
                        </span>
                        <span className={cn("text-sm font-semibold", done || active ? "text-primary" : "text-on-surface-variant")}>
                          {item.label}
                        </span>
                      </li>
                    );
                  })}
                </ul>
                <p className="mt-6 text-xs text-on-surface-variant">
                  Esto no es un diagnóstico médico. Las recomendaciones son orientativas.
                </p>
                {submitError ? (
                  <div className="mt-6">
                    <p className="text-sm font-semibold text-error">{submitError}</p>
                    <Button className="mt-4" onClick={() => finish(closingAnswers)}>
                      Reintentar
                    </Button>
                  </div>
                ) : null}
              </section>
            ) : (
              <section key={question.key} className="assessment-enter space-y-5">
                <div className="rounded-3xl border border-outline-variant bg-clinical-white p-6 shadow-soft sm:p-8">
                  <div className="flex items-start gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary-fixed/50 text-primary sm:h-14 sm:w-14">
                      <QuestionIcon className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-widest text-science-blue">
                        {phaseMicrocopy[activePhase]}
                      </p>
                      <h1 className="mt-2 font-display text-2xl font-bold leading-snug text-primary sm:text-3xl">
                        {question.title}
                      </h1>
                      <p className="mt-3 leading-7 text-on-surface-variant">{question.helper}</p>
                    </div>
                  </div>
                </div>

                {question.options ? (
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {question.options.map((option) => {
                      const isSelected = selectedValue === option.value;
                      return (
                        <button
                          key={option.value}
                          type="button"
                          disabled={isSubmitting || isTransitioning}
                          aria-pressed={isSelected}
                          className={cn(
                            "group min-h-36 rounded-2xl border bg-clinical-white p-5 text-left transition duration-200 hover:-translate-y-0.5 hover:border-primary hover:shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary disabled:cursor-not-allowed disabled:opacity-70 motion-reduce:transform-none",
                            isSelected ? "border-primary bg-primary-fixed/25 ring-2 ring-primary" : "border-outline-variant",
                          )}
                          onClick={() => commit(option.value)}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <span
                              className={cn(
                                "rounded-xl bg-surface-muted p-2.5 text-primary transition-colors",
                                isSelected && "bg-primary text-white",
                              )}
                            >
                              <QuestionIcon className="h-5 w-5" aria-hidden />
                            </span>
                            <span
                              className={cn(
                                "flex h-6 w-6 items-center justify-center rounded-full border transition-colors",
                                isSelected ? "border-primary bg-primary text-white" : "border-outline-variant text-transparent",
                              )}
                            >
                              <Check className="h-4 w-4" aria-hidden />
                            </span>
                          </div>
                          <h2 className="mt-4 font-display text-base font-semibold text-primary">{option.label}</h2>
                          {option.description ? (
                            <p className="mt-1.5 text-sm leading-6 text-on-surface-variant">{option.description}</p>
                          ) : null}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="rounded-3xl border border-outline-variant bg-clinical-white p-6 shadow-soft sm:p-8">
                    {quickAnswers.length ? (
                      <div className="mb-5 flex flex-wrap gap-2">
                        {quickAnswers.map((answer) => (
                          <button
                            key={answer}
                            type="button"
                            disabled={isSubmitting || isTransitioning}
                            className="rounded-full border border-outline-variant px-4 py-2 text-sm font-semibold text-on-surface-variant transition-all hover:-translate-y-0.5 hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary disabled:opacity-60 motion-reduce:hover:translate-y-0"
                            onClick={() => setValue("detail", answer)}
                          >
                            {answer}
                          </button>
                        ))}
                      </div>
                    ) : null}
                    <input
                      className="h-13 w-full rounded-xl border border-outline-variant bg-clinical-white px-4 text-base text-primary placeholder:text-on-surface-variant/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary-fixed"
                      placeholder={question.type === "number" ? "Por ejemplo: 34" : "Escribe tu respuesta, aunque sea aproximada"}
                      type={question.type === "number" ? "number" : "text"}
                      disabled={isSubmitting || isTransitioning}
                      {...register("detail")}
                    />
                    <Button
                      size="lg"
                      className="mt-5 w-full px-8 sm:w-auto"
                      disabled={isSubmitting || isTransitioning}
                      onClick={() => commit(getValues("detail"))}
                    >
                      {isTransitioning ? (
                        <Loader2 className="h-4 w-4 animate-spin motion-reduce:animate-none" aria-hidden />
                      ) : null}
                      {step === assessmentQuestions.length - 1 ? "Preparar resultados" : "Continuar"}
                      {!isTransitioning ? <ArrowRight className="cta-arrow h-4 w-4" aria-hidden /> : null}
                    </Button>
                  </div>
                )}

                {isTransitioning ? (
                  <div className="assessment-enter rounded-2xl border border-primary-fixed bg-primary-fixed/30 p-4" aria-live="polite">
                    <div className="flex gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-leaf-green" aria-hidden />
                      <p className="font-medium text-primary">{question.feedback}</p>
                    </div>
                  </div>
                ) : null}

                {safetyNotice ? (
                  <div className="assessment-enter rounded-2xl border border-accent-gold bg-accent-gold/20 p-4" role="alert">
                    <div className="flex gap-3">
                      <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
                      <div>
                        <p className="font-semibold text-primary">Pausa de seguridad</p>
                        <p className="mt-1 text-sm leading-6 text-on-surface-variant">{safetyNotice}</p>
                      </div>
                    </div>
                  </div>
                ) : null}

                <div className="rounded-2xl bg-primary-fixed/20 p-4 text-sm leading-6 text-on-surface-variant">
                  <div className="flex gap-3">
                    <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
                    <div>
                      <p>
                        Esto no es un diagnóstico médico. AuraBio ofrece orientación basada en tus respuestas. Consulta con un
                        profesional si tomas medicación, estás embarazada o tienes síntomas persistentes.
                      </p>
                      {isLoggedIn === false ? (
                        <p className="mt-1.5">
                          <Link href="/register" className="font-semibold text-primary underline-offset-4 hover:underline">
                            Crea una cuenta
                          </Link>{" "}
                          para guardar tu historial de forma segura.
                        </p>
                      ) : null}
                    </div>
                  </div>
                </div>
              </section>
            )}
          </div>

          {/* card de contexto: secundaria, solo desktop; nunca navegación */}
          <aside className="hidden lg:block">
            <div className="sticky top-32 rounded-2xl border border-outline-variant/70 bg-clinical-white/90 p-5 shadow-soft backdrop-blur">
              <div className="flex items-baseline justify-between gap-3">
                <p className="text-xs font-semibold uppercase tracking-widest text-on-surface-variant">Tu progreso</p>
                <p className="font-display text-2xl font-bold text-primary">{progress}%</p>
              </div>
              <p className="mt-1 text-sm text-on-surface-variant">
                {answers.length} {answers.length === 1 ? "respuesta guardada" : "respuestas guardadas"}
              </p>
              <ul className="mt-4 space-y-2.5 border-t border-outline-variant/70 pt-4 text-sm leading-6 text-on-surface-variant">
                <li className="flex gap-2.5">
                  <ShieldCheck className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden />
                  Primero seguridad, luego recomendación.
                </li>
                <li className="flex gap-2.5">
                  <Stethoscope className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden />
                  Esto no es un diagnóstico médico.
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </main>

      <footer className="relative mt-6 border-t border-outline-variant/50 py-6">
        <div className="container-grid flex flex-col items-center justify-between gap-2 text-center text-xs text-on-surface-variant sm:flex-row sm:text-left">
          <p>© {new Date().getFullYear()} AuraBio AI · Orientación, nunca diagnósticos</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="transition-colors hover:text-primary">
              Privacidad
            </Link>
            <Link href="/terms" className="transition-colors hover:text-primary">
              Aviso médico
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
