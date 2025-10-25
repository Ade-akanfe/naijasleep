// import Stripe from "stripe";
// import { createSupabaseServerClient } from "@/utils/supabase/server";
// import { NextResponse } from "next/server";

// const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

// export async function POST(req: Request) {
//   const supabase = await createSupabaseServerClient();
//   const {
//     data: { user },
//   } = await supabase.auth.getUser();

//   if (!user) {
//     return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
//   }

//   const { paymentMethodId, name } = await req.json();
//   if (!paymentMethodId) {
//     return NextResponse.json(
//       { error: "Missing paymentMethodId" },
//       { status: 400 }
//     );
//   }

//   // 1️⃣ Get profile to see if customer_id exists
//   const { data: profile, error: profileErr } = await supabase
//     .from("profiles")
//     .select("customer_id, full_name, email")
//     .eq("id", user.id)
//     .single();

//   if (profileErr) {
//     return NextResponse.json({ error: profileErr.message }, { status: 500 });
//   }

//   let customerId = profile.customer_id;

//   // 2️⃣ If no customer_id, create a new Stripe customer
//   if (!customerId) {
//     const customer = await stripe.customers.create({
//       name: profile.full_name,
//       email: profile.email,
//     });

//     customerId = customer.id;

//     const { error: updateProfileErr } = await supabase
//       .from("profiles")
//       .update({ customer_id: customerId })
//       .eq("id", user.id);

//     if (updateProfileErr) {
//       return NextResponse.json(
//         { error: updateProfileErr.message },
//         { status: 500 }
//       );
//     }
//   }

//   // 3️⃣ Attach the PaymentMethod to the customer
//   await stripe.paymentMethods.attach(paymentMethodId, {
//     customer: customerId,
//   });

//   // 4️⃣ Retrieve the card details
//   const pm = await stripe.paymentMethods.retrieve(paymentMethodId);

//   if (
//     pm.type !== "card" ||
//     pm.card?.funding !== "credit" ||
//     pm.card?.funding !== "debit"
//   ) {
//     return NextResponse.json(
//       { error: "Only credit cards are allowed" },
//       { status: 400 }
//     );
//   }

//   const { last4, brand, exp_month, exp_year, funding } = pm.card;

//   // 5️⃣ Save card in Supabase
//   const { error: insertErr } = await supabase.from("cards").insert([
//     {
//       user_id: user.id,
//       payment_method_id: paymentMethodId,
//       card_last4: last4,
//       card_brand: brand,
//       name: name || profile.full_name,
//       exp_year,
//       exp_month,
//       funding,
//     },
//   ]);

//   const { error: premium_error } = await supabase
//     .from("profiles")
//     .update({ is_premium: true })
//     .eq("id", user.id);

//   if (premium_error) {
//     return NextResponse.json({ error: premium_error.message }, { status: 500 });
//   }

//   if (insertErr) {
//     return NextResponse.json({ error: insertErr.message }, { status: 500 });
//   }

//   return NextResponse.json({ message: "Card saved successfully" });
// }

import Stripe from "stripe";
import { createSupabaseServerClient } from "@/utils/supabase/server";
import { NextResponse } from "next/server";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(req: Request) {
  try {
    const supabase = await createSupabaseServerClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { paymentMethodId, name } = await req.json();
    if (!paymentMethodId) {
      return NextResponse.json(
        { error: "Missing paymentMethodId" },
        { status: 400 }
      );
    }

    // 🔹 Step 1: Get user profile
    const { data: profile, error: profileErr } = await supabase
      .from("profiles")
      .select("customer_id, full_name, email")
      .eq("id", user.id)
      .single();

    if (profileErr || !profile) {
      return NextResponse.json(
        { error: profileErr?.message || "Profile not found" },
        { status: 404 }
      );
    }

    let customerId = profile.customer_id;

    // 🔹 Step 2: Create Stripe customer if missing
    if (!customerId) {
      const customer = await stripe.customers.create({
        name: profile.full_name,
        email: profile.email,
      });
      customerId = customer.id;

      const { error: updateErr } = await supabase
        .from("profiles")
        .update({ customer_id: customerId })
        .eq("id", user.id);

      if (updateErr) {
        return NextResponse.json({ error: updateErr.message }, { status: 500 });
      }
    }

    // 🔹 Step 3: Attach the Payment Method
    await stripe.paymentMethods.attach(paymentMethodId, {
      customer: customerId,
    });

    // Set as default payment method
    await stripe.customers.update(customerId, {
      invoice_settings: { default_payment_method: paymentMethodId },
    });

    // 🔹 Step 4: Retrieve card details
    const pm = await stripe.paymentMethods.retrieve(paymentMethodId);

    if (pm.type !== "card") {
      return NextResponse.json(
        { error: "Only card payment methods are supported" },
        { status: 400 }
      );
    }

    // ✅ Fixed funding check logic
    const fundingType = pm.card?.funding;
    if (fundingType !== "credit" && fundingType !== "debit") {
      return NextResponse.json(
        { error: "Only credit or debit cards are allowed" },
        { status: 400 }
      );
    }

    const { last4, brand, exp_month, exp_year } = pm.card!;

    // 🔹 Step 5: Save card in Supabase
    const { error: insertErr } = await supabase.from("cards").insert([
      {
        user_id: user.id,
        payment_method_id: paymentMethodId,
        card_last4: last4,
        card_brand: brand,
        name: name || profile.full_name,
        exp_month,
        exp_year,
        funding: fundingType,
      },
    ]);

    if (insertErr) {
      return NextResponse.json({ error: insertErr.message }, { status: 500 });
    }

    // 🔹 Step 6: Update premium flag
    const { error: premiumErr } = await supabase
      .from("profiles")
      .update({ is_premium: true })
      .eq("id", user.id);

    if (premiumErr) {
      return NextResponse.json({ error: premiumErr.message }, { status: 500 });
    }

    return NextResponse.json({ message: "Card saved successfully" });
  } catch (err: unknown) {
    console.error("Stripe Error:", err);

    let message = "Internal Server Error";
    if (err instanceof Error) message = err.message;

    return NextResponse.json({ error: message }, { status: 500 });
  }
}
