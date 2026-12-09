import { randomUUID } from "crypto";
import { NextResponse } from "next/server";
import {
  chargePaystackAuthorization,
  isDefinitivePaystackFailure,
} from "@/utils/paystack-api";
import { getAdminPaymentContext } from "@/utils/payments/profile";
import {
  loadPaymentTransaction,
  verifyAndFinalizePayment,
} from "@/utils/payments/transactions";
import { decryptPaystackAuthorization } from "@/utils/paystack-token";

const RECONCILABLE_STATUSES = [
  "initializing",
  "pending",
  "uncertain",
  "authentication_required",
];

function outcomeResponse(
  status: string,
  message: string,
  transactionId: string,
) {
  const statusCode =
    status === "successful"
      ? 200
      : status === "failed"
        ? 402
        : status === "pending" || status === "authentication_required"
          ? 202
          : 409;

  return NextResponse.json(
    { status, message, transactionId },
    { status: statusCode },
  );
}

export async function POST(req: Request) {
  try {
    const context = await getAdminPaymentContext();
    if (!context.ok) {
      return NextResponse.json(
        { error: context.error },
        { status: context.status },
      );
    }

    const body = await req.json();
    const userId = typeof body?.userId === "string" ? body.userId : "";
    const paymentMethodId =
      typeof body?.paymentMethodId === "string" ? body.paymentMethodId : "";
    const bookingId = typeof body?.bookingId === "string" ? body.bookingId : "";
    const idempotencyKey =
      typeof body?.idempotencyKey === "string" ? body.idempotencyKey : "";
    const amount = body?.amount;
    const amountInKobo =
      typeof amount === "number" ? Math.round(amount * 100) : NaN;

    if (
      !userId ||
      !paymentMethodId ||
      !bookingId ||
      !/^[\w.-]{16,128}$/.test(idempotencyKey) ||
      typeof amount !== "number" ||
      !Number.isFinite(amount) ||
      amount <= 0 ||
      !Number.isSafeInteger(amountInKobo) ||
      amountInKobo < 1
    ) {
      return NextResponse.json(
        {
          error:
            "User, card, booking, idempotency key, and valid amount are required",
        },
        { status: 400 },
      );
    }

    const { data: customer, error: customerError } = await context.supabase
      .from("profiles")
      .select("id,email")
      .eq("id", userId)
      .eq("profile_country", "NGN")
      .maybeSingle();
    if (customerError || !customer?.email) {
      return NextResponse.json(
        { error: "Customer profile or email was not found" },
        { status: customerError ? 500 : 404 },
      );
    }

    const { data: booking, error: bookingError } = await context.supabase
      .from("calendar_slots")
      .select("id,booked_by,amount_billed,status,completed,type")
      .eq("id", bookingId)
      .maybeSingle();
    if (bookingError || !booking) {
      return NextResponse.json(
        { error: "Booking was not found" },
        { status: bookingError ? 500 : 404 },
      );
    }
    if (booking.booked_by !== userId) {
      return NextResponse.json(
        { error: "Booking does not belong to this customer" },
        { status: 403 },
      );
    }

    const { data: sameAttempt, error: sameAttemptError } =
      await context.supabase
        .from("payment_transactions")
        .select("id,provider_reference,status")
        .eq("user_id", userId)
        .eq("idempotency_key", idempotencyKey)
        .maybeSingle();
    if (sameAttemptError) {
      console.error("Failed to check billing idempotency:", sameAttemptError);
      return NextResponse.json(
        { error: "Could not check the existing billing attempt" },
        { status: 500 },
      );
    }

    if (sameAttempt) {
      const previous = await loadPaymentTransaction(
        context.supabase,
        sameAttempt.provider_reference,
        userId,
      );
      if (!previous) {
        return NextResponse.json(
          { error: "Billing attempt not found" },
          { status: 404 },
        );
      }
      if (
        previous.kind !== "charge" ||
        previous.booking_id !== bookingId ||
        previous.payment_method_id !== paymentMethodId ||
        Number(previous.amount) !== amountInKobo
      ) {
        return NextResponse.json(
          { error: "Idempotency key was already used for a different charge" },
          { status: 409 },
        );
      }
      if (previous.status === "failed") {
        return outcomeResponse(
          "failed",
          "This billing attempt already failed. Start a new attempt to retry.",
          previous.id,
        );
      }

      const outcome = await verifyAndFinalizePayment(
        context.supabase,
        previous,
        customer.email,
      );
      return outcomeResponse(
        outcome.status,
        outcome.message,
        outcome.transactionId,
      );
    }

    if (booking.status === "cancelled") {
      return NextResponse.json(
        { error: "Cancelled bookings cannot be billed." },
        { status: 409 },
      );
    }
    if (Number(booking.amount_billed || 0) > 0) {
      return NextResponse.json(
        { error: "This booking already has a billed amount recorded." },
        { status: 409 },
      );
    }

    const { data: method, error: methodError } = await context.supabase
      .from("payment_methods")
      .select("id,reusable,status")
      .eq("id", paymentMethodId)
      .eq("user_id", userId)
      .maybeSingle();
    if (methodError || !method) {
      return NextResponse.json(
        { error: "Saved payment method was not found" },
        { status: methodError ? 500 : 404 },
      );
    }
    if (method.status !== "active" || !method.reusable) {
      return NextResponse.json(
        { error: "Payment method is not active and reusable" },
        { status: 400 },
      );
    }

    const { data: secret, error: secretError } = await context.supabase
      .from("payment_method_secrets")
      .select(
        "authorization_code_ciphertext,encryption_nonce,encryption_auth_tag,encryption_version",
      )
      .eq("payment_method_id", method.id)
      .maybeSingle();
    if (secretError || !secret) {
      console.error(
        "Could not load encrypted payment authorization:",
        secretError,
      );
      return NextResponse.json(
        { error: "Saved payment authorization is unavailable" },
        { status: secretError ? 500 : 404 },
      );
    }

    const { data: activeAttempt, error: activeAttemptError } =
      await context.supabase
        .from("payment_transactions")
        .select("id,provider_reference,status")
        .eq("user_id", userId)
        .eq("booking_id", bookingId)
        .in("status", [...RECONCILABLE_STATUSES, "successful"])
        .maybeSingle();
    if (activeAttemptError) {
      console.error(
        "Failed to load previous booking billing attempt:",
        activeAttemptError,
      );
      return NextResponse.json(
        { error: "Could not check the booking's billing status" },
        { status: 500 },
      );
    }
    if (activeAttempt) {
      const previous = await loadPaymentTransaction(
        context.supabase,
        activeAttempt.provider_reference,
        userId,
      );
      if (!previous) {
        return NextResponse.json(
          { error: "Previous billing attempt not found" },
          { status: 404 },
        );
      }
      const outcome = await verifyAndFinalizePayment(
        context.supabase,
        previous,
        customer.email,
      );
      if (outcome.status !== "failed") {
        return outcomeResponse(
          outcome.status,
          outcome.message,
          outcome.transactionId,
        );
      }
    }

    const reference = `ns_${randomUUID().replace(/-/g, "")}`;
    const { data: transaction, error: transactionError } =
      await context.supabase
        .from("payment_transactions")
        .insert({
          user_id: userId,
          payment_method_id: method.id,
          provider: "paystack",
          provider_reference: reference,
          idempotency_key: idempotencyKey,
          booking_id: bookingId,
          kind: "charge",
          amount: amountInKobo,
          currency: "NGN",
          status: "initializing",
          description: `Admin charge for ${booking.type || "appointment"}`,
        })
        .select("id")
        .single();

    if (transactionError || !transaction) {
      if (transactionError?.code === "23505") {
        const { data: conflictingAttempt } = await context.supabase
          .from("payment_transactions")
          .select("provider_reference")
          .eq("user_id", userId)
          .eq("booking_id", bookingId)
          .in("status", [...RECONCILABLE_STATUSES, "successful"])
          .maybeSingle();
        if (conflictingAttempt) {
          return NextResponse.json(
            {
              error:
                "A billing attempt already exists for this booking. Verify it before retrying.",
              reference: conflictingAttempt.provider_reference,
            },
            { status: 409 },
          );
        }
      }
      console.error("Failed to create billing attempt:", transactionError);
      return NextResponse.json(
        { error: "Could not create billing attempt" },
        { status: 500 },
      );
    }

    let authorizationCode: string;
    try {
      authorizationCode = decryptPaystackAuthorization({
        ciphertext: secret.authorization_code_ciphertext,
        nonce: secret.encryption_nonce,
        authTag: secret.encryption_auth_tag,
        version: secret.encryption_version,
      });
    } catch (error) {
      console.error("Could not decrypt saved payment authorization:", error);
      await context.supabase
        .from("payment_transactions")
        .update({
          status: "failed",
          failure_reason: "Saved authorization could not be decrypted",
          updated_at: new Date().toISOString(),
        })
        .eq("id", transaction.id);
      return NextResponse.json(
        { error: "Saved payment authorization is unavailable" },
        { status: 500 },
      );
    }

    let charge;
    try {
      charge = await chargePaystackAuthorization({
        authorization_code: authorizationCode,
        email: customer.email,
        amount: amountInKobo,
        currency: "NGN",
        reference,
        metadata: {
          action: "card_charge",
          transaction_id: transaction.id,
        },
      });
    } catch (error) {
      const isDefiniteFailure = isDefinitivePaystackFailure(error);
      const status = isDefiniteFailure ? "failed" : "uncertain";
      const message =
        error instanceof Error ? error.message : "Paystack charge failed";
      await context.supabase
        .from("payment_transactions")
        .update({
          status,
          failure_reason: message,
          updated_at: new Date().toISOString(),
        })
        .eq("id", transaction.id);
      return outcomeResponse(status, message, transaction.id);
    }

    const providerStatus = charge.data?.status;
    if (
      providerStatus === "send_otp" ||
      providerStatus === "send_phone" ||
      providerStatus === "send_birthday" ||
      providerStatus === "send_address"
    ) {
      await context.supabase
        .from("payment_transactions")
        .update({
          status: "authentication_required",
          failure_reason: charge.message,
          updated_at: new Date().toISOString(),
        })
        .eq("id", transaction.id);
      return outcomeResponse(
        "authentication_required",
        "The customer must complete an additional authentication step.",
        transaction.id,
      );
    }

    if (!charge.status || providerStatus === "failed") {
      const isDefiniteFailure = providerStatus === "failed";
      const status = isDefiniteFailure ? "failed" : "uncertain";
      const message =
        charge.message || "Paystack charge status is not confirmed";
      await context.supabase
        .from("payment_transactions")
        .update({
          status,
          failure_reason: message,
          updated_at: new Date().toISOString(),
        })
        .eq("id", transaction.id);
      return outcomeResponse(status, message, transaction.id);
    }

    const currentTransaction = await loadPaymentTransaction(
      context.supabase,
      reference,
      userId,
    );
    if (!currentTransaction) {
      return NextResponse.json(
        { error: "Billing attempt could not be loaded" },
        { status: 500 },
      );
    }
    const outcome = await verifyAndFinalizePayment(
      context.supabase,
      currentTransaction,
      customer.email,
    );
    return outcomeResponse(
      outcome.status,
      outcome.message,
      outcome.transactionId,
    );
  } catch (error) {
    console.error("Admin Debit Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
