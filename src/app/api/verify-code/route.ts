// /app/api/verify-code/route.ts
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(req: Request) {
  const { email, code } = await req.json();

  if (!email || !code) {
    return NextResponse.json(
      { message: "Email and code are required" },
      { status: 400 }
    );
  }

  // 1. Check if user exists and is an admin
  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("id, admin")
    .eq("email", email)
    .single();

  if (profileError || !profile) {
    return NextResponse.json({ message: "User not found" }, { status: 404 });
  }

  if (!profile.admin) {
    return NextResponse.json(
      { message: "Access not allowed" },
      { status: 403 }
    );
  }

  // 2. Fetch the code entry
  const { data: codeEntry, error: codeError } = await supabase
    .from("code")
    .select("code, expires_at")
    .eq("email", email)
    .single();

  if (codeError || !codeEntry) {
    return NextResponse.json(
      { message: "No code found. Please request a new one." },
      { status: 404 }
    );
  }

  // 3. Check if code matches
  if (codeEntry.code !== code) {
    return NextResponse.json({ message: "Invalid code" }, { status: 401 });
  }

  // 4. Check if code is expired
  const now = new Date();
  const expiresAt = new Date(codeEntry.expires_at);

  if (expiresAt < now) {
    return NextResponse.json(
      { message: "Code expired. Please request a new one." },
      { status: 401 }
    );
  }

  // 5. Delete code after verification (optional for security)
  await supabase.from("code").delete().eq("email", email);

  // 6. Return success
  return NextResponse.json({ success: true });
}
