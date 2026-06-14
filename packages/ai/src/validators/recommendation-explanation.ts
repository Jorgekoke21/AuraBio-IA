import { z } from "zod";

export const recommendationExplanationSchema = z.object({
  summary: z.string().min(1),
  reasoning: z.string().min(1),
  disclaimer: z.string().min(1),
});

export type RecommendationExplanationResponse = z.infer<typeof recommendationExplanationSchema>;
