import { NextResponse } from "next/server";
import { getAdminPaymentContext } from "@/utils/payments/profile";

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

    const { id: userId } = await params;
    const { data: targetProfile, error: profileError } = await context.supabase
      .from("profiles")
      .select("id")
      .eq("id", userId)
      .eq("profile_country", "NGN")
      .maybeSingle();
    if (profileError) {
      console.error("Failed to verify target profile country:", profileError);
      return NextResponse.json(
        { error: "Failed to fetch user profile" },
        { status: 500 },
      );
    }
    if (!targetProfile) {
      return NextResponse.json(
        { error: "NGN user profile not found" },
        { status: 404 },
      );
    }

    const { data: methods, error } = await context.supabase
      .from("payment_methods")
      .select(
        "id,provider,last4,brand,card_type,exp_month,exp_year,bank,reusable,is_default,status,created_at",
      )
      .eq("user_id", userId)
      .eq("status", "active")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Failed to fetch admin payment methods:", error);
      return NextResponse.json(
        { error: "Failed to fetch payment methods" },
        { status: 500 },
      );
    }

    return NextResponse.json({ methods: methods || [] });
  } catch (error) {
    console.error("Admin Payment Method Fetch Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
