"use client";

import Link from "next/link";
import { Sparkles } from "lucide-react";
import { getProductRecommendationMatch } from "@aurabio/core/marketplace/recommendations";
import { useLatestResult } from "@aurabio/ui/marketplace/use-latest-result";
import type { Product } from "@aurabio/core/types";

export function ProductPlanBanner({ product }: { product: Product }) {
  const { result } = useLatestResult();
  const match = getProductRecommendationMatch(product, result);

  if (!match) return null;

  return (
    <div className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-primary-fixed bg-primary-fixed/40 px-4 py-3 text-sm">
      <p className="flex items-center gap-2 font-semibold text-primary">
        <Sparkles className="h-4 w-4 shrink-0 text-primary" aria-hidden />
        Recomendado en tu plan · afinidad {match.score}% con tu perfil
      </p>
      <Link href="/results" className="font-semibold text-science-blue underline-offset-4 hover:underline">
        Ver mi plan
      </Link>
    </div>
  );
}
