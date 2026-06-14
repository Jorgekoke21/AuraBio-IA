"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { createAssessmentProfile } from "@aurabio/core/assessment/profile";
import { generateRecommendation } from "@aurabio/core/recommendation-engine/generate-recommendation";
import type { AssessmentAnswer, AssessmentProfile, RecommendationResult } from "@aurabio/core/types";
import { getCurrentUser, getLatestRecommendationResult } from "@aurabio/db/queries/user";
import { ResultExperience } from "@aurabio/ui/results/result-experience";
import { Badge } from "@aurabio/ui/ui/badge";
import { Button } from "@aurabio/ui/ui/button";
import { Card } from "@aurabio/ui/ui/card";

const assessmentStorageKey = "aurabio_assessment";
const resultStorageKey = "aurabio_recommendation_result";

function parseStoredResult(value: string | null): RecommendationResult | null {
  if (!value) return null;

  try {
    return JSON.parse(value) as RecommendationResult;
  } catch {
    return null;
  }
}

function parseStoredAnswers(value: string | null): AssessmentAnswer[] {
  if (!value) return [];

  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? (parsed as AssessmentAnswer[]) : [];
  } catch {
    return [];
  }
}

export function ResultsDashboard() {
  const [result, setResult] = useState<RecommendationResult | null>(null);
  const [answers, setAnswers] = useState<AssessmentAnswer[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null);

  useEffect(() => {
    async function loadResult() {
      const storedAnswers = parseStoredAnswers(localStorage.getItem(assessmentStorageKey));
      setAnswers(storedAnswers);

      const user = await getCurrentUser();
      setIsLoggedIn(Boolean(user));
      if (user) {
        const latest = await getLatestRecommendationResult();
        if (latest?.result) {
          setResult(latest.result);
          localStorage.setItem(resultStorageKey, JSON.stringify(latest.result));
          setIsLoading(false);
          return;
        }
      }

      const storedResult = parseStoredResult(localStorage.getItem(resultStorageKey));
      if (storedResult) {
        setResult(storedResult);
        setIsLoading(false);
        return;
      }

      if (storedAnswers.length) {
        const fallbackResult = await generateRecommendation(createAssessmentProfile(storedAnswers));
        localStorage.setItem(resultStorageKey, JSON.stringify(fallbackResult));
        setResult(fallbackResult);
      }

      setIsLoading(false);
    }

    void loadResult();
  }, []);

  const profile = useMemo<AssessmentProfile>(
    () => (answers.length ? createAssessmentProfile(answers) : { mainGoal: result?.mainGoal, answers: [] }),
    [answers, result?.mainGoal],
  );

  if (isLoading) {
    return (
      <main className="container-grid py-12">
        <Card className="p-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-on-surface-variant">Preparando resultado</p>
          <h1 className="mt-3 font-display text-3xl font-bold text-primary">Calculando tu recomendación</h1>
          <p className="mt-3 text-on-surface-variant">Estamos aplicando reglas de seguridad y puntuación antes de mostrar el plan.</p>
        </Card>
      </main>
    );
  }

  if (!result) {
    return (
      <main className="container-grid py-12">
        <Card className="p-8">
          <Badge tone="gold">Sin evaluación guardada</Badge>
          <h1 className="mt-4 font-display text-4xl font-bold text-primary">Completa la evaluación para ver tu plan</h1>
          <p className="mt-4 max-w-2xl text-on-surface-variant">
            No hemos encontrado respuestas recientes en este dispositivo. Haz la evaluación para generar un plan orientativo y seguro.
          </p>
          <Button asChild className="mt-6">
            <Link href="/assessment">Empezar evaluación</Link>
          </Button>
        </Card>
      </main>
    );
  }

  return <ResultExperience result={result} profile={profile} mode="live" isLoggedIn={isLoggedIn} />;
}
