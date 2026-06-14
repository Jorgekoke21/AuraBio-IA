import type { RecommendationItem, RiskFlag } from "@aurabio/core/recommendation-engine/types";
import { generateLocalRecommendationExplanation } from "./fallback/recommendation-explanation";
import { generateOpenAiRecommendationExplanation } from "./openai/client";

type ExplanationInput = {
  summary: string;
  riskFlags: RiskFlag[];
  recommendations: RecommendationItem[];
  disclaimer: string;
};

type ExplanationOutput = { text: string; source: "openai" | "local" };

export async function generateAiExplanation(input: ExplanationInput): Promise<ExplanationOutput> {
  if (!process.env.OPENAI_API_KEY) {
    return { text: generateLocalRecommendationExplanation(input), source: "local" };
  }

  try {
    return { text: await generateOpenAiRecommendationExplanation(input), source: "openai" };
  } catch {
    return { text: generateLocalRecommendationExplanation(input), source: "local" };
  }
}
