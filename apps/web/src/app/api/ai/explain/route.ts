import { NextResponse } from "next/server";
import { z } from "zod";
import { generateRecommendation } from "@aurabio/core/recommendation-engine/generate-recommendation";
import { generateAiExplanation } from "@aurabio/ai/recommendation-explanation";

const answerSchema = z.object({
  questionKey: z.string(),
  answerValue: z.string(),
  answerText: z.string().optional(),
});

const requestSchema = z.object({
  age: z.number().optional(),
  sex: z.string().optional(),
  mainGoal: z.string().optional(),
  answers: z.array(answerSchema),
});

export async function POST(request: Request) {
  const json = await request.json();
  const parsed = requestSchema.safeParse(json);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  const result = await generateRecommendation(
    {
      age: parsed.data.age,
      sex: parsed.data.sex,
      mainGoal: parsed.data.mainGoal as never,
      answers: parsed.data.answers,
    },
    { generateExplanation: generateAiExplanation },
  );

  return NextResponse.json(result);
}
