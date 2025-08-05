// middleware.ts
import { NextFetchEvent, NextRequest, NextResponse } from "next/server";
import { updateSession } from "@/utils/supabase/middleware";

export async function middleware(
  request: NextRequest,
  _event: NextFetchEvent
): Promise<NextResponse> {
  return await updateSession(request, _event);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|callback|.*\\.(?:svg|png|jpg|jpeg|gif|webp|pdf)$|^/$).*)",
  ],
};
