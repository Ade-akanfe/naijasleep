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

    const { data: cards, error } = await context.supabase
      .from("payment_methods")
      .select(
        "id,provider,last4,brand,card_type,exp_month,exp_year,bank,reusable,is_default,status,created_at",
      )
      .eq("user_id", context.profile.id)
      .eq("status", "active")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Failed to fetch saved payment methods:", error);
      return NextResponse.json(
        { error: "Failed to fetch saved payment methods" },
        { status: 500 },
      );
    }

    const { data: legacyProfileCard, error: legacyCardError } =
      await context.supabase
        .from("profiles")
        .select(
          "card_brand,card_last4,card_exp_month,card_exp_year,card_bank,card_reusable",
        )
        .eq("id", context.profile.id)
        .maybeSingle();

    if (legacyCardError) {
      console.error(
        "Failed to fetch legacy profile card metadata:",
        legacyCardError,
      );
    }

    const profileCard =
      legacyProfileCard?.card_last4 &&
      /^\d{4}$/.test(legacyProfileCard.card_last4)
        ? {
            id: `profile-${context.profile.id}`,
            provider: "profile-legacy",
            brand: legacyProfileCard.card_brand || "Card",
            last4: legacyProfileCard.card_last4,
            exp_month: legacyProfileCard.card_exp_month,
            exp_year: legacyProfileCard.card_exp_year,
            bank: legacyProfileCard.card_bank,
            reusable: legacyProfileCard.card_reusable,
            is_default: false,
          }
        : null;

    return NextResponse.json(
      {
        cards: cards || [],
        legacyProfileCard: profileCard,
      },
      { headers: { "Cache-Control": "private, no-store, max-age=0" } },
    );
  } catch (error) {
    console.error("Payment Method Fetch Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}

export async function PATCH(req: Request) {
  try {
    const context = await getPaymentContext();
    if (!context.ok) {
      return NextResponse.json(
        { error: context.error },
        { status: context.status },
      );
    }

    const body = await req.json();
    const paymentMethodId =
      typeof body?.paymentMethodId === "string" ? body.paymentMethodId : "";
    if (!paymentMethodId) {
      return NextResponse.json(
        { error: "Payment method ID is required" },
        { status: 400 },
      );
    }

    const { data: method, error: methodError } = await context.supabase
      .from("payment_methods")
      .select("id")
      .eq("id", paymentMethodId)
      .eq("user_id", context.profile.id)
      .eq("status", "active")
      .maybeSingle();

    if (methodError) {
      console.error("Failed to verify payment method ownership:", methodError);
      return NextResponse.json(
        { error: "Failed to load payment method" },
        { status: 500 },
      );
    }
    if (!method) {
      return NextResponse.json(
        { error: "Payment method not found" },
        { status: 404 },
      );
    }

    const { error } = await context.supabase.rpc(
      "set_paystack_payment_method_default",
      {
        p_user_id: context.profile.id,
        p_payment_method_id: method.id,
      },
    );

    if (error) {
      console.error("Failed to set default payment method:", error);
      return NextResponse.json(
        { error: "Failed to set default card" },
        { status: 500 },
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Payment Method Update Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}

export async function DELETE(req: Request) {
  try {
    const context = await getPaymentContext();
    if (!context.ok) {
      return NextResponse.json(
        { error: context.error },
        { status: context.status },
      );
    }

    const body = await req.json();
    const paymentMethodId =
      typeof body?.paymentMethodId === "string" ? body.paymentMethodId : "";
    if (!paymentMethodId) {
      return NextResponse.json(
        { error: "Payment method ID is required" },
        { status: 400 },
      );
    }

    const { error } = await context.supabase.rpc(
      "remove_paystack_payment_method",
      {
        p_user_id: context.profile.id,
        p_payment_method_id: paymentMethodId,
      },
    );

    if (error) {
      console.error("Failed to remove payment method:", error);
      return NextResponse.json(
        { error: "Failed to remove saved card" },
        { status: 500 },
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Payment Method Delete Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
