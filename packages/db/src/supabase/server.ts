import { createClient } from "@supabase/supabase-js";
import type { Database } from "../types/database";

type ServerClientOptions = {
  accessToken?: string;
};

export function createServerClient(options: ServerClientOptions = {}) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) return null;

  return createClient<Database>(url, anonKey, {
    global: options.accessToken ? { headers: { Authorization: `Bearer ${options.accessToken}` } } : undefined,
    auth: { persistSession: false },
  });
}

export const createSupabaseServerClient = createServerClient;
