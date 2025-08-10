// middleware.ts
import { NextFetchEvent, NextRequest, NextResponse } from "next/server";
import { updateSession } from "@/utils/supabase/middleware";

// Run auth checks only for these routes
export const config = {
  matcher: [
    "/bookings/:path*",
    "/dashboard/:path*",
    "/account/:path*",
    "/admin/:path*",
  ],
};

export async function middleware(request: NextRequest, _event: NextFetchEvent) {
  return await updateSession(request, _event);
}
