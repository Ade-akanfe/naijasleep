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

    const { data: transactions, error } = await context.supabase
      .from("payment_transactions")
      .select(
        "id,kind,amount,currency,status,description,failure_reason,created_at,payment_methods(last4,brand)",
      )
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .limit(100);

    if (error) {
      console.error("Failed to fetch admin payment history:", error);
      return NextResponse.json(
        { error: "Failed to fetch payment history" },
        { status: 500 },
      );
    }

    return NextResponse.json({ transactions: transactions || [] });
  } catch (error) {
    console.error("Admin Payment History Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
