import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    { error: "Only card payments are accepted." },
    { status: 403 },
  );
}
