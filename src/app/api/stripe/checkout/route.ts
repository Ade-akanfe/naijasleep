// import Stripe from "stripe";
import { NextResponse } from "next/server";

// const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

// const plans = {
//   Consultation: { price: 9900, name: "Consultation" },
//   "Sleep Study": { price: 19900, name: "Sleep Study" },
//   Bundle: { price: 24999, name: "Bundle" },
// };

// export async function POST(req: Request) {
//   const { plan }: { plan: keyof typeof plans } = await req.json();
//   if (!plan) {
//     return NextResponse.json({ error: "Plan is required" }, { status: 400 });
//   }

//   const selected = plans[plan];
//   if (!selected)
//     return NextResponse.json({ error: "Invalid plan" }, { status: 400 });

//   const session = await stripe.checkout.sessions.create({
//     payment_method_types: ["card"],
//     mode: "payment",
//     line_items: [
//       {
//         price_data: {
//           currency: "usd",
//           unit_amount: selected.price,
//           product_data: {
//             name: selected.name,
//           },
//         },
//         quantity: 1,
//       },
//     ],
//     success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/account/success`,
//     cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/account/subscribe`,
//   });

//   return NextResponse.json({ url: session.url });
// }

export async function GET() {
  return NextResponse.json({ message: "success" });
}
