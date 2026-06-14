"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Activity, ArrowRight, ClipboardList, History, ShieldAlert, ShoppingBag } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { goalLabels } from "@aurabio/core/data/assessment";
import { getCurrentUser, getLatestRecommendationResult, getRecommendationHistory } from "@aurabio/db/queries/user";
import { createBrowserClient } from "@aurabio/db/supabase/client";
import type { RecommendationResultRow } from "@aurabio/db/types/database";
import { Badge } from "@aurabio/ui/ui/badge";
import { Button } from "@aurabio/ui/ui/button";
import { Card } from "@aurabio/ui/ui/card";

function formatDate(value: string) {
  return new Intl.DateTimeFormat("es-ES", { dateStyle: "medium" }).format(new Date(value));
}

export function DashboardPanel() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [latest, setLatest] = useState<RecommendationResultRow | null>(null);
  const [history, setHistory] = useState<RecommendationResultRow[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function load() {
      const supabase = createBrowserClient();
      const user = await getCurrentUser(supabase);
      if (!active) return;

      if (!user) {
        router.replace("/login?next=/dashboard");
        return;
      }

      const [latestResult, resultHistory] = await Promise.all([
        getLatestRecommendationResult(supabase),
        getRecommendationHistory(supabase),
      ]);
      if (!active) return;

      setEmail(user.email ?? "");
      setLatest(latestResult);
      setHistory(resultHistory);
      setIsLoading(false);
    }

    void load();
    return () => {
      active = false;
    };
  }, [router]);

  const formattedDate = useMemo(() => (latest ? formatDate(latest.created_at) : "Sin datos"), [latest]);

  if (isLoading) {
    return (
      <Card className="p-8">
        <p className="text-sm font-semibold text-primary">Cargando Mi plan AuraBio...</p>
      </Card>
    );
  }

  return (
    <>
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <Badge tone="green">Área privada</Badge>
          <h1 className="mt-4 text-balance font-display text-3xl font-semibold text-primary sm:text-4xl">Mi plan AuraBio</h1>
          <p className="mt-3 text-on-surface-variant">Sesión iniciada como {email}.</p>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-on-surface-variant">
            Consulta tus evaluaciones guardadas y revisa cada análisis cuando lo necesites.
          </p>
        </div>
        <Button asChild>
          <Link href="/assessment">Nueva evaluación</Link>
        </Button>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {[
          { icon: ClipboardList, label: "Última evaluación", value: latest ? "Completada" : "Sin datos" },
          { icon: Activity, label: "Objetivo principal", value: latest ? goalLabels[latest.result.mainGoal] : "Sin datos" },
          { icon: ShieldAlert, label: "Nivel de riesgo", value: latest?.risk_level ?? "Sin datos" },
          { icon: History, label: "Fecha", value: formattedDate },
        ].map((item) => (
          <Card key={item.label} className="p-6">
            <item.icon className="h-6 w-6 text-science-blue" aria-hidden />
            <p className="mt-5 text-sm text-on-surface-variant">{item.label}</p>
            <p className="mt-2 font-display text-2xl font-semibold capitalize text-primary">{item.value}</p>
          </Card>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_360px]">
        <Card className="p-6">
          <h2 className="font-display text-2xl font-semibold text-primary">Historial de resultados</h2>
          <div className="mt-5 space-y-3">
            {history.length ? (
              history.map((item) => (
                <Link
                  key={item.id}
                  href={`/dashboard/results/${item.id}`}
                  className="group flex items-center justify-between gap-4 rounded-xl border border-outline-variant bg-surface-muted p-4 transition-colors hover:border-primary hover:bg-primary-fixed/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                >
                  <div>
                    <p className="font-semibold text-primary">
                      {goalLabels[item.result.mainGoal]} · riesgo {item.risk_level}
                    </p>
                    <p className="mt-1 text-sm text-on-surface-variant">{formatDate(item.created_at)}</p>
                  </div>
                  <span className="flex shrink-0 items-center gap-2 text-sm font-semibold text-primary">
                    <span className="hidden sm:inline">Ver análisis</span>
                    <ArrowRight className="cta-arrow h-4 w-4" aria-hidden />
                  </span>
                </Link>
              ))
            ) : (
              <div className="rounded-xl border border-dashed border-outline-variant bg-surface-muted p-6">
                <p className="font-semibold text-primary">Todavía no hay resultados guardados</p>
                <p className="mt-2 text-sm leading-6 text-on-surface-variant">
                  Completa tu primera evaluación orientativa para crear tu plan.
                </p>
                <Button asChild className="mt-5">
                  <Link href="/assessment">Empezar evaluación</Link>
                </Button>
              </div>
            )}
          </div>
        </Card>

        <Card className="p-6">
          <ShoppingBag className="h-7 w-7 text-science-blue" aria-hidden />
          <h2 className="mt-4 font-display text-2xl font-semibold text-primary">Explora la tienda</h2>
          <p className="mt-3 text-sm leading-6 text-on-surface-variant">
            Consulta productos y su evidencia. Revisa siempre las advertencias de seguridad de tu plan.
          </p>
          <Button asChild className="mt-5 w-full">
            <Link href="/marketplace">Ver tienda</Link>
          </Button>
        </Card>
      </div>
    </>
  );
}
