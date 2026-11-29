window.FORMIFY_SUPABASE_CONFIG = {
  url: "https://vgxjwutyxrbqvnurwxte.supabase.co",
  anonKey: "sb_publishable_1SXcJ9qTFrt74zVrfUyTrQ_lNUSPgiD"
};

window.createFormifySupabaseClient = function () {
  const { url, anonKey } = window.FORMIFY_SUPABASE_CONFIG;
  if (!url || !anonKey) return null;

  if (!window.supabase || typeof window.supabase.createClient !== "function") {
    throw new Error("Supabase JS did not load.");
  }

  return window.supabase.createClient(url, anonKey);
};
