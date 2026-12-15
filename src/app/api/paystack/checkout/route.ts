import { randomUUID } from "crypto";
import { NextResponse } from "next/server";
import {
  isDefinitivePaystackFailure,
  initializePaystackTransaction,
} from "@/utils/paystack-api";
import { getPaymentContext } from "@/utils/payments/profile";

const CARD_AUTHORIZATION_AMOUNT = 5000;

export async function POST(req: Request) {
  try {
    const context = await getPaymentContext();
    if (!context.ok) {
      return NextResponse.json(
        { error: context.error },
        { status: context.status },
      );
    }

    const body = await req.json();
    const idempotencyKey =
      typeof body?.idempotencyKey === "string" ? body.idempotencyKey : "";
    if (!/^[\w.-]{16,128}$/.test(idempotencyKey)) {
      return NextResponse.json(
        { error: "A valid idempotency key is required" },
        { status: 400 },
      );
    }

    const { data: existing, error: existingError } = await context.supabase
      .from("payment_transactions")
      .select("id,provider_reference,status")
      .eq("user_id", context.profile.id)
      .eq("idempotency_key", idempotencyKey)
      .maybeSingle();

    if (existingError) {
      console.error("Failed to check checkout idempotency:", existingError);
      return NextResponse.json(
        { error: "Could not check the existing checkout" },
        { status: 500 },
      );
    }

    if (existing) {
      return NextResponse.json(
        {
          error: "This card authorization request has already been started",
          reference: existing.provider_reference,
          status: existing.status,
        },
        { status: 409 },
      );
    }

    const reference = `ns_${randomUUID().replace(/-/g, "")}`;
    const { data: transaction, error: transactionError } = await context.supabase
      .from("payment_transactions")
      .insert({
        user_id: context.profile.id,
        provider: "paystack",
        provider_reference: reference,
        idempotency_key: idempotencyKey,
        kind: "authorization",
        amount: CARD_AUTHORIZATION_AMOUNT,
        currency: "NGN",
        status: "initializing",
        description: "Card authorization",
      })
      .select("id")
      .single();

    if (transactionError || !transaction) {
      console.error("Failed to create card authorization attempt:", transactionError);
      return NextResponse.json(
        { error: "Could not start card authorization" },
        { status: 500 },
      );
    }

    let response;
    try {
      response = await initializePaystackTransaction({
        email: context.profile.email,
        amount: CARD_AUTHORIZATION_AMOUNT,
        currency: "NGN",
        reference,
        callback_url: new URL("/account/cards", req.url).toString(),
        channels: ["card"],
        metadata: {
          action: "card_authorization",
          transaction_id: transaction.id,
        },
      });
    } catch (error) {
      const definiteFailure = isDefinitivePaystackFailure(error);
      const { error: updateError } = await context.supabase
        .from("payment_transactions")
        .update({
          status: definiteFailure ? "failed" : "uncertain",
          failure_reason:
            error instanceof Error ? error.message : "Paystack initialization failed",
          updated_at: new Date().toISOString(),
        })
        .eq("id", transaction.id);

      if (updateError) {
        console.error("Failed to record uncertain checkout:", updateError);
      }

      console.error("Paystack initialization failed:", error);
      return NextResponse.json(
        {
          error: definiteFailure
            ? "Paystack could not initialize this checkout."
            : "Checkout status is uncertain. Verify the reference before trying again.",
          reference,
        },
        { status: 502 },
      );
    }

    if (
      !response.status ||
      !response.data?.authorization_url ||
      response.data.reference !== reference
    ) {
      const { error: updateError } = await context.supabase
        .from("payment_transactions")
        .update({
          status: "failed",
          failure_reason: response.message || "Invalid Paystack initialization response",
          updated_at: new Date().toISOString(),
        })
        .eq("id", transaction.id);
      if (updateError) {
        console.error("Failed to record checkout failure:", updateError);
      }

      return NextResponse.json(
        { error: response.message || "Paystack initialization failed" },
        { status: 502 },
      );
    }

    const { error: updateError } = await context.supabase
      .from("payment_transactions")
      .update({
        status: "pending",
        updated_at: new Date().toISOString(),
      })
      .eq("id", transaction.id);

    if (updateError) {
      console.error("Failed to record initialized checkout:", updateError);
      return NextResponse.json(
        {
          error: "Checkout was created but could not be recorded. Verify before retrying.",
          reference,
        },
        { status: 500 },
      );
    }

    return NextResponse.json({
      url: response.data.authorization_url,
      reference,
    });
  } catch (error) {
    console.error("Paystack Checkout Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
