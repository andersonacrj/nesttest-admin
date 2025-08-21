// ./lib/supabase/server.ts
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';


export function createSupabaseServer() {
  const cookieStore = cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value;
        },
        // Em Server Components os cookies são read-only; o SSR lida bem só com get.
        // Se precisar set/remove, faça isso em Route Handlers (onde é mutável).
        set() {},
        remove() {},
      },
    }
  );
}
