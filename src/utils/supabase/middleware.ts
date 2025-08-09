import { createServerClient } from "@supabase/ssr";
import { NextRequest, NextResponse } from "next/server";
import type { NextFetchEvent } from "next/server";

export async function updateSession(
  request: NextRequest,
  _event: NextFetchEvent
) {
  let supabaseResponse = NextResponse.next();

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options: _ }) => {
            request.cookies.set(name, value);
          });

          supabaseResponse = NextResponse.next();

          cookiesToSet.forEach(({ name, value, options }) => {
            supabaseResponse.cookies.set(name, value, options);
          });
        },
      },
    }
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  let pathname = request.nextUrl.pathname;

  // Normalize path
  if (pathname.length > 1 && pathname.endsWith("/")) {
    pathname = pathname.slice(0, -1);
  }

  const publicRoutes = [
    "/",
    "/auth",
    "/auth/reset-password",
    "/auth/create-account",
    "/contact",
    "/blog",
    "/resources",
    "/recover",
    "/about",
    "/services",
    "/api/cron/expire",
    "/auth/admin/login",
    "/api/send-code",
    "/api/verify-code",
    "/api/cron/clear"
  ];

  if (!user && !publicRoutes.includes(pathname)) {
    const url = request.nextUrl.clone();
    url.pathname = "/auth";
    return NextResponse.redirect(url);
  }

  if (user && ["/auth"].includes(pathname)) {
    const url = request.nextUrl.clone();
    url.pathname = "/bookings";
    return NextResponse.redirect(url);
  }

  return supabaseResponse;
}
