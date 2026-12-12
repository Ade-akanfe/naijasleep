"use server";

import { createSupabaseServerClient } from "@/utils/supabase/server";
import { createSupabaseServiceRoleClient } from "@/utils/supabase/service-role";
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
        full_name: name, // include name in user metadata
        profile_country: "NGN",
      },
      emailRedirectTo: `${
        process.env.NEXT_PUBLIC_APP_URL ?? "https://www.naijasleep.com"
      }/auth`,
    },
  });

  if (error) {
    console.error("Sign-Up Error:", error);
    return { message: error.message, success: false };
  }

  if (data.user) {
    const serviceRole = createSupabaseServiceRoleClient();
    const profileUpdate = await serviceRole
      .from("profiles")
      .update({ profile_country: "NGN" })
      .eq("id", data.user.id)
      .select("id")
      .maybeSingle();

    if (profileUpdate.error) {
      console.error("Failed to set the new profile's country:", profileUpdate.error);
      return {
        message: "Your account was created, but profile setup could not be completed.",
        success: false,
      };
    }

    if (!profileUpdate.data && data.user.email) {
      const emailUpdate = await serviceRole
        .from("profiles")
        .update({ profile_country: "NGN" })
        .eq("email", data.user.email)
        .select("id")
        .maybeSingle();

      if (emailUpdate.error || !emailUpdate.data) {
        console.error(
          "Failed to set the new profile's country:",
          emailUpdate.error || "Profile not found",
        );
        return {
          message: "Your account was created, but profile setup could not be completed.",
          success: false,
        };
      }
    } else if (!profileUpdate.data) {
      return {
        message: "Your account was created, but profile setup could not be completed.",
        success: false,
      };
    }
  }

  // You can now use emailHtml to send the email using Resend or any other service

  redirect("/auth?message=Account created successfully. Kindly check your mail");
}
