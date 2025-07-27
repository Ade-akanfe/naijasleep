"use server";

import { createSupabaseServerClient } from "@/utils/supabase/server";
// import { createClient } from "@/utils/supabase/client";
import { redirect } from "next/navigation";

export async function createAccount(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const name = formData.get("name") as string;

  const supabase = await createSupabaseServerClient();

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        name, // include name in user metadata
      },
    },
  });

  if (error) {
    console.error("Sign-Up Error:", error);
    return { message: error.message, success: false };
  }

  redirect("/auth?message=Account created successfully. Please sign in.");
}
