import { NextResponse } from "next/server";
import crypto from "crypto";
import { loadPaymentTransaction, verifyAndFinalizePayment } from "@/utils/payments/transactions";
import { createSupabaseServiceRoleClient } from "@/utils/supabase/service-role";

type PaymentEvent = {
  id?: string;
  event?: string;
  data?: { reference?: string };
};

async function setEventStatus(
  supabase: ReturnType<typeof createSupabaseServiceRoleClient>,
  eventId: string,
  status: "processed" | "failed",
) {
  const { error } = await supabase
    .from("payment_events")
    .update({
      processing_status: status,
      processed_at: status === "processed" ? new Date().toISOString() : null,
    })
    .eq("id", eventId);

  if (error) {
    console.error("Failed to update Paystack event status:", error);
    throw new Error("Failed to update payment event");
  }
}

export async function POST(req: Request) {
  const supabase = createSupabaseServiceRoleClient();
  let eventId: string | null = null;

  try {
    const body = await req.text();
    const signature = req.headers.get("x-paystack-signature");
    const secretKey = process.env.PAYSTACK_SECRET_KEY;

    if (!signature) {
      return NextResponse.json({ error: "Missing signature" }, { status: 400 });
    }

    if (!secretKey) {
      console.error("PAYSTACK_SECRET_KEY is missing");
      return NextResponse.json(
        { error: "Payment service is not configured" },
        { status: 500 },
      );
    }

    const expected = crypto
      .createHmac("sha512", secretKey)
      .update(body)
      .digest();
    const received = Buffer.from(signature, "hex");
    if (
      received.length !== expected.length ||
      !crypto.timingSafeEqual(received, expected)
    ) {
      return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
    }

    const event = JSON.parse(body) as PaymentEvent;
    const eventType = event.event;
    const reference = event.data?.reference;
    if (
      !reference ||
      (eventType !== "charge.success" && eventType !== "charge.failed")
    ) {
      return NextResponse.json({ status: "ignored" }, { status: 200 });
    }

    const { data: insertedEvent, error: insertError } = await supabase
      .from("payment_events")
      .insert({
        provider: "paystack",
        event_reference: reference,
        event_type: eventType,
        processing_status: "processing",
      })
      .select("id")
      .maybeSingle();

    if (insertError?.code === "23505") {
      const { data: existingEvent, error: existingError } = await supabase
        .from("payment_events")
        .select("id,processing_status")
        .eq("provider", "paystack")
        .eq("event_reference", reference)
        .eq("event_type", eventType)
        .maybeSingle();

      if (existingError) throw existingError;
      if (existingEvent?.processing_status === "processed") {
        return NextResponse.json({ status: "duplicate_ignored" });
      }

      if (existingEvent) {
        eventId = existingEvent.id;
        const { error: claimError } = await supabase
          .from("payment_events")
          .update({
            processing_status: "processing",
            processed_at: null,
          })
          .eq("id", eventId)
          .eq("processing_status", "failed");
        if (claimError) throw claimError;
      } else {
        throw insertError;
      }
    } else if (insertError || !insertedEvent) {
      throw insertError || new Error("Failed to record Paystack event");
    } else {
      eventId = insertedEvent.id;
    }

    const transaction = await loadPaymentTransaction(supabase, reference);
    if (!transaction) {
      await setEventStatus(supabase, eventId!, "processed");
      return NextResponse.json({ status: "unmatched_event_ignored" });
    }

    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("email")
      .eq("id", transaction.user_id)
      .maybeSingle();
    if (profileError || !profile?.email) {
      throw profileError || new Error("Payment customer email is unavailable");
    }

    const outcome = await verifyAndFinalizePayment(
      supabase,
      transaction,
      profile.email,
    );
    if (
      outcome.status === "uncertain" ||
      outcome.status === "pending" ||
      outcome.status === "authentication_required"
    ) {
      await setEventStatus(supabase, eventId!, "failed");
      return NextResponse.json(
        { status: outcome.status },
        { status: 503 },
      );
    }

    await setEventStatus(supabase, eventId!, "processed");
    return NextResponse.json({ status: outcome.status });
  } catch (error) {
    if (eventId) {
      try {
        await setEventStatus(supabase, eventId, "failed");
      } catch {
        console.error("Unable to mark the Paystack event for retry");
      }
    }
    console.error("Paystack Webhook Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
