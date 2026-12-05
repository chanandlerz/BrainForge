// ==========================================================
// BRAIN FORGE • Supabase Configuration (Free Tier)
// ==========================================================
// 1. Buat project gratis di https://supabase.com
// 2. Jalankan isi file `supabase-schema.sql` di SQL Editor Supabase
// 3. Salin Project URL dan anon public key ke bawah ini:

window.BRAIN_FORGE_SUPABASE_CONFIG = {
  url: "YOUR_SUPABASE_PROJECT_URL",
  anonKey: "YOUR_SUPABASE_ANON_KEY"
};

window.isSupabaseConfigured = function isSupabaseConfigured() {
  const cfg = window.BRAIN_FORGE_SUPABASE_CONFIG;
  return (
    typeof window.supabase !== "undefined" &&
    cfg &&
    cfg.url &&
    cfg.anonKey &&
    !cfg.url.includes("YOUR_SUPABASE") &&
    !cfg.anonKey.includes("YOUR_SUPABASE")
  );
};

window.getSupabaseClient = function getSupabaseClient() {
  if (!window.isSupabaseConfigured()) return null;
  if (!window._bfSupabaseClient) {
    window._bfSupabaseClient = window.supabase.createClient(
      window.BRAIN_FORGE_SUPABASE_CONFIG.url,
      window.BRAIN_FORGE_SUPABASE_CONFIG.anonKey
    );
  }
  return window._bfSupabaseClient;
};
