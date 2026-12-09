import { NextResponse } from "next/server";
import { getPaymentContext } from "@/utils/payments/profile";

export async function GET() {
  try {
    const context = await getPaymentContext();
    if (!context.ok) {
      return NextResponse.json(
        { error: context.error },
        { status: context.status },
      );
    }

    const { data: transactions, error } = await context.supabase
      .from("payment_transactions")
      .select(
        "id,kind,amount,currency,status,description,failure_reason,created_at,payment_methods(last4,brand)",
      )
      .eq("user_id", context.profile.id)
      .order("created_at", { ascending: false })
      .limit(100);

    if (error) {
      console.error("Failed to fetch payment history:", error);
      return NextResponse.json(
        { error: "Failed to fetch payment history" },
        { status: 500 },
      );
    }

    return NextResponse.json({ transactions: transactions || [] });
  } catch (error) {
    console.error("Payment History Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
