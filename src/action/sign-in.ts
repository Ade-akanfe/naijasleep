"use server";

import { createSupabaseServerClient } from "@/utils/supabase/server";
// import { createClient } from "@/utils/supabase/client";
import { redirect } from "next/navigation";
import { Resend } from "resend";

export async function SignInAccount(formData: FormData, admin?: boolean) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  const supabase = await createSupabaseServerClient();

  const { data: _, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  console.log(error, "Ademola");

  if (error) {
    console.error("Sign-in Error:", error);
    return { message: error.message, success: false };
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  // let's send email using resend

  if (admin) {
    redirect("/admin/dashboard?message=Sign-in successful.");
  } else redirect("/bookings?message=Sign-in successful.");
}
