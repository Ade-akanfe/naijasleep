import { NextResponse } from "next/server";
import { getAdminPaymentContext } from "@/utils/payments/profile";

const PROFILE_FIELDS =
  "id,full_name,email,phone,dob,sex,language,is_premium,profile_country,address1,address2,city,state,zip,hippa_pdf,sleep_bang_pdf,sleep_auth_pdf,sleep_epworth_pdf,sleep_history_questionnaire_pdf,consent_pdf,registration_pdf,insurance_card,card_brand,card_last4,card_exp_month,card_exp_year,card_bank,card_reusable";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const context = await getAdminPaymentContext();
    if (!context.ok) {
      return NextResponse.json(
        { error: context.error },
        { status: context.status },
      );
    }

    const { id } = await params;
    const { data: directProfile, error: profileError } = await context.supabase
      .from("profiles")
      .select(PROFILE_FIELDS)
      .eq("id", id)
      .eq("profile_country", "NGN")
      .maybeSingle();

    if (profileError) {
      console.error("Failed to fetch admin profile:", profileError);
      return NextResponse.json(
        { error: "Failed to fetch user profile" },
        { status: 500 },
      );
    }

    let profile = directProfile;
    if (!profile) {
      const {
        data: { user },
        error: authUserError,
      } = await context.supabase.auth.admin.getUserById(id);

      if (authUserError && authUserError.status !== 404) {
        console.error("Failed to resolve profile's auth user:", authUserError);
        return NextResponse.json(
          { error: "Failed to resolve user profile" },
          { status: 500 },
        );
      }

      if (user?.email) {
        const pattern = user.email
          .trim()
          .toLowerCase()
          .replace(/[\\%_]/g, "\\$&");
        const { data: emailProfile, error: emailProfileError } =
          await context.supabase
            .from("profiles")
            .select(PROFILE_FIELDS)
            .ilike("email", pattern)
            .eq("profile_country", "NGN")
            .maybeSingle();

        if (emailProfileError) {
          console.error(
            "Failed to fetch profile by auth email:",
            emailProfileError,
          );
          return NextResponse.json(
            { error: "Failed to fetch user profile" },
            { status: 500 },
          );
        }
        profile = emailProfile;
      }
    }

    if (!profile) {
      return NextResponse.json(
        { error: "User profile not found" },
        { status: 404 },
      );
    }

    return NextResponse.json({ profile });
  } catch (error) {
    console.error("Admin Profile Fetch Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
