import { NextResponse, type NextRequest } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import {
  SESSION_COOKIE_NAME,
  SESSION_SIG_COOKIE_NAME,
  verifySessionSignature,
} from '@/lib/auth/sessionCookie';

const MUTATING_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);

function isSameOriginRequest(request: NextRequest): boolean {
  const origin = request.headers.get('origin');
  if (!origin) return true; // Non-browser server/CLI requests or same-origin navigation

  const allowedOrigins = new Set<string>([request.nextUrl.origin]);
  const appUrl = process.env.APP_URL || process.env.NEXT_PUBLIC_APP_URL;
  if (appUrl) {
    try {
      allowedOrigins.add(new URL(appUrl).origin);
    } catch {}
  }

  // Allow both apex and www variants for adsetsproflow.com in production
  const host = request.headers.get('host');
  if (host) {
    allowedOrigins.add(`https://${host}`);
    allowedOrigins.add(`http://${host}`);
  }
  allowedOrigins.add('https://adsetsproflow.com');
  allowedOrigins.add('https://www.adsetsproflow.com');

  return allowedOrigins.has(origin);
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Enforce same-origin guard on mutating API calls to block cloned frontends
  if (pathname.startsWith('/api/') && MUTATING_METHODS.has(request.method)) {
    if (!isSameOriginRequest(request)) {
      return NextResponse.json({ error: 'Forbidden cross-origin request' }, { status: 403 });
    }
  }

  const isSuperAdminRoute = pathname.startsWith('/super-admin');
  const isWorkspaceRoute = pathname.startsWith('/c/');

  // Public pages and APIs bypass session gate here (API routes enforce their own auth)
  if (!isSuperAdminRoute && !isWorkspaceRoute) {
    return NextResponse.next({
      request: {
        headers: request.headers,
      },
    });
  }

  // Verify HMAC-signed session cookie
  const sessionCookie = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  const sessionSig = request.cookies.get(SESSION_SIG_COOKIE_NAME)?.value;
  const verifiedSession = await verifySessionSignature(sessionCookie, sessionSig);

  if (verifiedSession?.id) {
    if (isSuperAdminRoute && !verifiedSession.is_super_admin) {
      const url = request.nextUrl.clone();
      url.pathname = verifiedSession.companySlug
        ? `/c/${verifiedSession.companySlug}/dashboard`
        : '/login';
      return NextResponse.redirect(url);
    }
    return NextResponse.next({
      request: {
        headers: request.headers,
      },
    });
  }

  // Fallback: Verify through Supabase SSR if signed session cookie is missing
  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  const supabaseUrl =
    process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://wiswkavvupyuzujnbirq.supabase.co';

  const supabaseKey =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.e30.empty_fallback_key';

  const supabase = createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({
          request,
        });
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options)
        );
      },
    },
  });

  let user: unknown = null;
  try {
    const { data } = await supabase.auth.getUser();
    user = data.user;
  } catch {}

  if (!user) {
    const url = request.nextUrl.clone();
    url.pathname = '/login';
    url.searchParams.set('redirect', pathname);
    return NextResponse.redirect(url);
  }

  return response;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|woff|woff2|ttf|otf)$).*)',
  ],
};
