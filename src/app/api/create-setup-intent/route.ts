import Stripe from "stripe";
import { createSupabaseServerClient } from "@/utils/supabase/server";
import { NextResponse } from "next/server";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const intent = await stripe.setupIntents.create({
    payment_method_types: ["card"],
    metadata: { userId: user.id },
  });

  return NextResponse.json({ clientSecret: intent.client_secret });
}
