import { createBrowserClient } from '@supabase/ssr';

// These should be set in .env.local
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

/**
 * Supabase Client
 * 
 * This client is used for:
 * 1. Auth (Phase 2 unification)
 * 2. Public table access (if RLS permits)
 * 3. Realtime subscriptions
 */
export const supabase = createBrowserClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
    storageKey: 'sb-fw9qt3aeo8y9dei62uuyvg5kcsi7m1ez-auth-token', // Hardcoded project ref for now matching Enterprise
  },
  cookieOptions: {
    name: 'sb-fw9qt3aeo8y9dei62uuyvg5kcsi7m1ez-auth-token',
    domain: process.env.NEXT_PUBLIC_COOKIE_DOMAIN, // e.g. .nex-t1.ai
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
  },
});

/**
 * Helper to check if Supabase is configured
 */
export const isSupabaseConfigured = () => {
  return !!supabaseUrl && !!supabaseAnonKey;
};
