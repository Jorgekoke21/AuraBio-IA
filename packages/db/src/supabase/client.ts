import { createClient } from "@supabase/supabase-js";
import type { Database } from "../types/database";

type BrowserClient = ReturnType<typeof createClient<Database>>;

let browserClient: BrowserClient | null = null;

export function createBrowserClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) return null;

  browserClient ??= createClient<Database>(url, anonKey);
  return browserClient;
}

export const createSupabaseBrowserClient = createBrowserClient;
