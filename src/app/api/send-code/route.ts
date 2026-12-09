import { NextResponse } from "next/server";
import { Resend } from "resend";

import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  const { email } = await req.json();

  if (!email || typeof email !== "string") {
    return NextResponse.json({ message: "Invalid email" }, { status: 400 });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return NextResponse.json(
      { message: "Invalid email format" },
      { status: 400 }
    );
  }

  // 1. Check if email exists in profiles and is admin
  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("id, email, admin")
    .eq("email", email)
    .single();
      

  if (profileError || !profile) {
    return NextResponse.json({ message: "User not found" }, { status: 404 });
  }

  if (!profile.admin) {
    return NextResponse.json(
      { message: "Not authorized as admin" },
      { status: 403 }
    );
  }

  // 2. Generate code and expiry time
  // const code = Math.floor(100000 + Math.random() * 900000).toString();
  // const expires_at = new Date(Date.now() + 60 * 60 * 1000); // +1 hour

  // // 3. Upsert code into `code` table
  // const { error: codeInsertError } = await supabase.from("code").upsert(
  //   {
  //     email,
  //     code,
  //     expires_at,
  //   },
  //   { onConflict: "email" }
  // );

  // if (codeInsertError) {
  //   console.error("Error inserting code:", codeInsertError.message);
  //   return NextResponse.json(
  //     { message: "Could not save code" },
  //     { status: 500 }
  //   );
  // }

  // 4. Send email using Resend
  try {
    // await resend.emails.send({
    //   from: "Admin Login <admin@Center for Sleep and Wellness.com>",
    //   to: email,
    //   subject: "Your Admin Login Code",
    //   html: `<p>Your login code is: <strong>${code}</strong></p><p>This code will expire in 1 hour.</p>`,
    // });

    return NextResponse.json({ message: "Please enter password" });
  } catch (err) {
    console.error("Resend error:", err);
    return NextResponse.json(
      { message: "Failed to send email" },
      { status: 500 }
    );
  }
}

