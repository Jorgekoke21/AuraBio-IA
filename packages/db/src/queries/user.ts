import type { SupabaseClient, User } from "@supabase/supabase-js";
import type { AssessmentAnswer, AssessmentProfile, RecommendationResult } from "@aurabio/core/types";
import { createBrowserClient } from "../supabase/client";
import type {
  Database,
  ProfileRow,
  RecommendationResultRow,
  RecommendationResultWithAssessment,
} from "../types/database";

type Client = SupabaseClient<Database>;

function getClient(client?: Client | null) {
  return client ?? createBrowserClient();
}

export async function getCurrentUser(client?: Client | null): Promise<User | null> {
  const supabase = getClient(client);
  if (!supabase) return null;

  const { data, error } = await supabase.auth.getUser();
  if (error) return null;
  return data.user;
}

export async function getProfile(client?: Client | null): Promise<ProfileRow | null> {
  const supabase = getClient(client);
  if (!supabase) return null;

  const user = await getCurrentUser(supabase);
  if (!user) return null;

  const { data, error } = await supabase.from("profiles").select("*").eq("id", user.id).maybeSingle();
  if (error) return null;
  return data;
}

export async function upsertProfile(input: { fullName?: string | null; email?: string }, client?: Client | null): Promise<ProfileRow | null> {
  const supabase = getClient(client);
  if (!supabase) return null;

  const user = await getCurrentUser(supabase);
  if (!user) return null;
  if (!user.email && !input.email) return null;

  const { data, error } = await supabase
    .from("profiles")
    .upsert(
      {
        id: user.id,
        email: input.email ?? user.email ?? "",
        full_name: input.fullName ?? null,
      },
      { onConflict: "id" },
    )
    .select("*")
    .single();

  if (error) throw error;
  return data;
}

export async function saveAssessment(
  input: { answers: AssessmentAnswer[]; profile: AssessmentProfile },
  client?: Client | null,
) {
  const supabase = getClient(client);
  if (!supabase) return null;

  const user = await getCurrentUser(supabase);
  if (!user) return null;

  const { data, error } = await supabase
    .from("assessments")
    .insert({
      user_id: user.id,
      answers: input.answers,
      profile: input.profile,
      completed_at: new Date().toISOString(),
    })
    .select("*")
    .single();

  if (error) throw error;
  return data;
}

export async function saveRecommendationResult(
  input: { assessmentId: string; result: RecommendationResult },
  client?: Client | null,
) {
  const supabase = getClient(client);
  if (!supabase) return null;

  const user = await getCurrentUser(supabase);
  if (!user) return null;

  const { data, error } = await supabase
    .from("recommendation_results")
    .insert({
      user_id: user.id,
      assessment_id: input.assessmentId,
      result: input.result,
      risk_level: input.result.riskLevel,
      safety_flags: input.result.riskFlags,
    })
    .select("*")
    .single();

  if (error) throw error;
  return data;
}

export async function getLatestRecommendationResult(client?: Client | null): Promise<RecommendationResultRow | null> {
  const supabase = getClient(client);
  if (!supabase) return null;

  const user = await getCurrentUser(supabase);
  if (!user) return null;

  const { data, error } = await supabase
    .from("recommendation_results")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) return null;
  return data;
}

export async function getRecommendationHistory(client?: Client | null): Promise<RecommendationResultRow[]> {
  const supabase = getClient(client);
  if (!supabase) return [];

  const user = await getCurrentUser(supabase);
  if (!user) return [];

  const { data, error } = await supabase
    .from("recommendation_results")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(10);

  if (error) return [];
  return data ?? [];
}

export async function getRecommendationResultById(
  id: string,
  client?: Client | null,
): Promise<RecommendationResultWithAssessment | null> {
  const supabase = getClient(client);
  if (!supabase) return null;

  const user = await getCurrentUser(supabase);
  if (!user) return null;

  const { data: result, error: resultError } = await supabase
    .from("recommendation_results")
    .select("*")
    .eq("id", id)
    .eq("user_id", user.id)
    .maybeSingle();

  if (resultError || !result) return null;

  const { data: assessment, error: assessmentError } = await supabase
    .from("assessments")
    .select("*")
    .eq("id", result.assessment_id)
    .eq("user_id", user.id)
    .maybeSingle();

  return {
    ...result,
    assessment: assessmentError ? null : assessment,
  };
}
