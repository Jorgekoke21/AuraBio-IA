"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { useEffect, useState } from "react";
import { getCurrentUser, getRecommendationResultById } from "@aurabio/db/queries/user";
import { createBrowserClient } from "@aurabio/db/supabase/client";
import type { RecommendationResultWithAssessment } from "@aurabio/db/types/database";
import { ResultExperience } from "@aurabio/ui/results/result-experience";
import { Badge } from "@aurabio/ui/ui/badge";
import { Button } from "@aurabio/ui/ui/button";
import { Card } from "@aurabio/ui/ui/card";

export function SavedResultPanel() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [savedResult, setSavedResult] = useState<RecommendationResultWithAssessment | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function load() {
      const supabase = createBrowserClient();
      const user = await getCurrentUser(supabase);
      if (!active) return;

      if (!user) {
        router.replace(`/login?next=${encodeURIComponent(`/dashboard/results/${params.id}`)}`);
        return;
      }

      const result = await getRecommendationResultById(params.id, supabase);
      if (!active) return;

      setSavedResult(result);
      setIsLoading(false);
    }

    void load();
    return () => {
      active = false;
    };
  }, [params.id, router]);

  if (isLoading) {
    return (
      <main className="container-grid flex-1 py-12">
        <Card className="p-8">
          <p className="text-sm font-semibold text-primary">Cargando análisis guardado...</p>
        </Card>
      </main>
    );
  }

  if (!savedResult) {
    return (
      <main className="container-grid flex-1 py-12">
        <Card className="p-8">
          <Badge tone="gold">Resultado no encontrado</Badge>
          <h1 className="mt-4 font-display text-3xl font-semibold text-primary">No podemos abrir este análisis</h1>
          <p className="mt-3 max-w-2xl text-on-surface-variant">
            El resultado no existe o no pertenece a tu cuenta. Solo puedes consultar evaluaciones asociadas a tu usuario.
          </p>
          <Button asChild className="mt-6">
            <Link href="/dashboard">
              <ArrowLeft className="h-4 w-4" aria-hidden />
              Volver a Mi plan
            </Link>
          </Button>
        </Card>
      </main>
    );
  }

  return (
    <ResultExperience
      result={savedResult.result}
      profile={savedResult.assessment?.profile}
      mode="saved"
      createdAt={savedResult.created_at}
      isLoggedIn
    />
  );
}
