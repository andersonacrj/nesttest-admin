// ./middleware.ts
import { createServerClient } from '@supabase/ssr';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// const PROTECTED = [/^\/dashboard/, /^\/shipments/, /^\/providers/, /^\/alerts/, /^\/users/, /^\/settings/];
const PROTECTED=[/^\/users/];

export async function middleware(req: NextRequest) {
  const res = NextResponse.next();

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        // Lê cookies do request
        get(name: string) {
          return req.cookies.get(name)?.value;
        },
        // Escreve cookies no response (necessário para refresh da sessão)
        set(name: string, value: string, options: any) {
          res.cookies.set({ name, value, ...options });
        },
        remove(name: string, options: any) {
          res.cookies.set({ name, value: '', ...options });
        },
      },
    }
  );

  const { data: { session } } = await supabase.auth.getSession();

  const needsAuth = PROTECTED.some((r) => r.test(req.nextUrl.pathname));
  if (needsAuth && !session) {
    const url = req.nextUrl.clone();
    url.pathname = '/login';
    url.searchParams.set('redirectTo', req.nextUrl.pathname);
    return NextResponse.redirect(url);
  }

  return res;
}

export const config = { matcher: ['/((?!_next|favicon.ico|api/public).*)'] };
