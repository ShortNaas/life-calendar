// ─────────────────────────────────────────────────────────────────
//  Copy both values from:
//  Supabase Dashboard → Project Settings → API
//    • "Project URL"      → SUPABASE_URL
//    • "anon / public"    → SUPABASE_ANON_KEY
// ─────────────────────────────────────────────────────────────────

const SUPABASE_URL = "https://loxzjhdchrrroijwibic.supabase.co";
const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxveHpqaGRjaHJycm9pandpYmljIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM5NTk5MzQsImV4cCI6MjA4OTUzNTkzNH0.WYBs4mZhz9ca5hgarrSUTYugaMIAvfvvPwuWshQt50A";

try {
  // window.supabase is the library object injected by the CDN script.
  // window._sb is our client instance, referenced throughout app.js.
  window._sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
} catch (e) {
  console.warn(
    "Supabase not initialized — running in localStorage-only mode.",
    e.message,
  );
  window._sb = null;
}
