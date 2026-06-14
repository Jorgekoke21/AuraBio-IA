"use client";

import { useEffect, useState } from "react";
import { getCurrentUser, getLatestRecommendationResult } from "@aurabio/db/queries/user";
import type { RecommendationResult } from "@aurabio/core/types";

const resultStorageKey = "aurabio_recommendation_result";

function parseStoredResult(value: string | null): RecommendationResult | null {
  if (!value) return null;

  try {
    return JSON.parse(value) as RecommendationResult;
  } catch {
    return null;
  }
}

export function useLatestResult() {
  const [result, setResult] = useState<RecommendationResult | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function load() {
      let latest: RecommendationResult | null = null;

      try {
        const user = await getCurrentUser();
        if (user) latest = (await getLatestRecommendationResult())?.result ?? null;
      } catch {
        latest = null;
      }

      if (!latest) latest = parseStoredResult(localStorage.getItem(resultStorageKey));

      if (active) {
        setResult(latest);
        setIsLoading(false);
      }
    }

    void load();
    return () => {
      active = false;
    };
  }, []);

  return { result, isLoading };
}
