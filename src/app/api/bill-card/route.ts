import { NextResponse } from "next/server";
import Stripe from "stripe";
import { createSupabaseServerClient } from "@/utils/supabase/server";
import { Resend } from "resend";
import BillingConfirmationEmail from "@/emails/billing-email";
import { render } from "@react-email/render";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
const resend = new Resend(process.env.RESEND_API_KEY!);

export async function POST(req: Request) {
  try {
    const { cardId, slotId, amount } = await req.json();

    if (!cardId || !slotId || !amount) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const supabase = await createSupabaseServerClient();

    // 1️⃣ Get slot details
    const { data: slot, error: slotErr } = await supabase
      .from("calendar_slots")
      .select("id, booked_by, amount_billed, completed")
      .eq("id", slotId)
      .single();

    if (slotErr || !slot) {
      return NextResponse.json({ error: "Slot not found" }, { status: 404 });
    }

    // 2️⃣ Get user + stripe_customer_id
    const { data: user, error: userErr } = await supabase
      .from("profiles")
      .select("email, full_name, customer_id")
      .eq("id", slot.booked_by)
      .single();

    if (userErr || !user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }
    if (!user.customer_id) {
      return NextResponse.json(
        { error: "User has no Stripe customer ID" },
        { status: 400 }
      );
    }

    // 3️⃣ Get saved card from DB
    const { data: cardData, error: cardErr } = await supabase
      .from("cards")
      .select("payment_method_id")
      .eq("id", cardId)
      .single();
    if (cardErr || !cardData) {
      return NextResponse.json({ error: "Card not found" }, { status: 404 });
    }

    // 4️⃣ Attach card to Stripe customer if not already attached
    try {
      await stripe.paymentMethods.attach(cardData.payment_method_id, {
        customer: user.customer_id,
      });
    } catch (err: unknown) {
      if (typeof err === "object" && err !== null && "code" in err) {
        const errorWithCode = err as { code: string };
        if (errorWithCode.code !== "resource_already_exists") {
          throw err;
        }
      } else {
        throw err; // rethrow if it's not the expected shape
      }
    }

    // 5️⃣ Create and confirm payment
    const paymentIntent = await stripe.paymentIntents.create({
      amount: amount * 100, // USD cents
      currency: "usd",
      customer: user.customer_id,
      payment_method: cardData.payment_method_id,
      confirm: true,
      off_session: true,
    });

    // 6️⃣ Get last4 for email
    const pm = await stripe.paymentMethods.retrieve(cardData.payment_method_id);
    const last4 = pm.card?.last4 || "XXXX";

    // 7️⃣ Update slot as billed + completed
    const { error: updateErr } = await supabase
      .from("calendar_slots")
      .update({
        amount_billed: amount * 100 + (+slot.amount_billed || 0),
        completed: true,
      })
      .eq("id", slotId);
    if (updateErr) {
      return NextResponse.json(
        { error: "Failed to update slot" },
        { status: 500 }
      );
    }

    // 8️⃣ Send billing confirmation email
    const billingEmailHtml = await render(
      BillingConfirmationEmail({
        fullName: user.full_name,
        last4,
        amount,
        slotId: slot.id,
        dashboardUrl: "https://naijasleep.com/dashboard",
      })
    );

    await resend.emails.send({
      from: "Sleep and Wellness Institute <no-reply@NaijaSleep.com>",
      to: user.email,
      subject: "Payment Confirmation",
      html: billingEmailHtml,
    });

    return NextResponse.json({
      success: true,
      message: `Billed $${amount} to card ending in ${last4}`,
      paymentIntentId: paymentIntent.id,
    });
  } catch (err: unknown) {
    console.error("Billing error:", err);

    if (err instanceof Error) {
      return NextResponse.json({ error: err.message }, { status: 500 });
    }

    // fallback for non-Error throws (e.g. strings, objects)
    return NextResponse.json(
      { error: "An unexpected error occurred" },
      { status: 500 }
    );
  }
}
