"use server";

import { createSupabaseServerClient } from "@/utils/supabase/server";
// import { createClient } from "@/utils/supabase/client";
import { redirect } from "next/navigation";
import { Resend } from "resend";

export async function SignInAccount(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  const supabase = await createSupabaseServerClient();

  const { data: _, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    console.error("Sign-in Error:", error);
    return { message: error.message, success: false };
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  const { error: mailErr } = await resend.emails.send({
    from: "Sweet Texas <noreply@switexas.com>",
    to: "adeakanfea@gmail.com",
    subject: "Welcome!",
    html: `<p>Hello ${"Ademola"}, welcome aboard!</p>`,
  });
  console.log("Mail Error:", mailErr);

  // let's send email using resend

  redirect("/bookings?message=Sign-in successful.");
}
