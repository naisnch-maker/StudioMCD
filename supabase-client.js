(function initializeSupabaseClient() {
  const config = window.STUDIOMCD_SUPABASE_CONFIG || {};
  try {
    if (!config.url || !config.publishableKey) {
      throw new Error('Completa la URL y la clave publicable de Supabase en supabase-config.js.');
    }
    if (!window.supabase || typeof window.supabase.createClient !== 'function') {
      throw new Error('No se pudo cargar el SDK de Supabase. Comprueba tu conexión a internet e inténtalo de nuevo.');
    }

    window.studioSupabase = window.supabase.createClient(config.url, config.publishableKey, {
      auth: {
        autoRefreshToken: true,
        detectSessionInUrl: true,
        persistSession: true
      }
    });
  } catch (error) {
    window.studioSupabaseError = error;
  }
  window.dispatchEvent(new Event('studio-supabase-ready'));
})();
