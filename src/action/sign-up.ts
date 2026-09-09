"use server";

import { createSupabaseServerClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";

export async function createAccount(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const name = formData.get("name") as string;

  const supabase = await createSupabaseServerClient();

  const { data: _, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: name, // include name in user metadata
      },
      emailRedirectTo:"https://www.naijasleep.com/auth"
    },
  });

  if (error) {
    console.error("Sign-Up Error:", error);
    return { message: error.message, success: false };
  }

  // You can now use emailHtml to send the email using Resend or any other service

  redirect("/auth?message=Account created successfully. Kindly check your mail");
}
