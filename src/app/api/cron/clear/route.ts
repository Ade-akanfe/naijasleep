import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function GET() {

  const cutoffTime = new Date(Date.now() - 15 * 60 * 1000).toISOString();

  const { data, error } = await supabase
    .from("calendar_slots")
    .update({ status: "canceled" })
    .lt("end_time", cutoffTime)
    .eq("status", "pending")
    .select();

  console.log({ error, updated: data });

  if (error) return NextResponse.json({ error }, { status: 500 });
  return NextResponse.json({
    message: "Old pending bookings canceled",
    updated: data,
  });
}
