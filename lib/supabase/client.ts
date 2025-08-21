import { createClient } from '@supabase/supabase-js';
export function getSupabaseClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
  const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
  if (!url || !anon && typeof window !== 'undefined') console.warn('Supabase env missing; auth mocked.');
  return createClient(url, anon);
}
