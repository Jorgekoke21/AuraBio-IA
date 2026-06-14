import OpenAI from "openai";
import { recommendationExplanationSystemPrompt } from "../prompts/recommendation-explanation";
import { recommendationExplanationSchema } from "../validators/recommendation-explanation";

type ExplanationInput = {
  summary: string;
  riskFlags: string[];
  recommendations: {
    supplement: { name: string };
    reason: string;
    warning?: string;
    evidenceLevel: string;
  }[];
  disclaimer: string;
};

export async function generateOpenAiRecommendationExplanation(input: ExplanationInput) {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error("OPENAI_API_KEY is not configured");
  }

  const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  const response = await client.responses.create({
    model: "gpt-4.1-mini",
    input: [
      {
        role: "system",
        content: recommendationExplanationSystemPrompt,
      },
      { role: "user", content: JSON.stringify(input) },
    ],
    text: {
      format: {
        type: "json_schema",
        name: "recommendation_explanation",
        strict: true,
        schema: {
          type: "object",
          additionalProperties: false,
          properties: {
            summary: { type: "string" },
            reasoning: { type: "string" },
            disclaimer: { type: "string" },
          },
          required: ["summary", "reasoning", "disclaimer"],
        },
      },
    },
  });

  const parsed = recommendationExplanationSchema.parse(JSON.parse(response.output_text));
  return `${parsed.summary} ${parsed.reasoning} ${parsed.disclaimer}`;
}
