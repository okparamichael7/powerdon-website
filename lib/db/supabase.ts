import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Server-only Supabase client. The key is held in a server-only env var
// and NEVER sent to the browser — all DB access goes through server
// components and server actions, which are the only files that import
// this module.
//
// Prefers SUPABASE_SERVICE_ROLE_KEY (bypasses RLS, the recommended way to
// read admin data from a Next.js server). Falls back to SUPABASE_ANON_KEY,
// which is subject to RLS — fine for public inserts (signup) but will see
// no rows for admin tables once RLS is enabled.
//
// If neither key is configured, the client returns null and the data
// layer falls back to the file-based fixtures in lib/affiliate-data.ts.
// That keeps preview deploys working without the user having to provision
// env vars.
let cached: SupabaseClient | null | undefined;

export function getSupabase(): SupabaseClient | null {
  if (cached !== undefined) {
    return cached;
  }
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.SUPABASE_ANON_KEY;
  if (!url || !key) {
    cached = null;
    return null;
  }
  cached = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    db: { schema: "public" },
    global: { headers: { "x-powerdon-origin": "affiliate-server" } },
  });
  return cached;
}

export function isDatabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      (process.env.SUPABASE_SERVICE_ROLE_KEY ||
        process.env.SUPABASE_ANON_KEY),
  );
}
