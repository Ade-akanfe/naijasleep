import { NextResponse } from "next/server";
import paypal from "@paypal/checkout-server-sdk";

const clientId = process.env.PAYPAL_CLIENT_ID!;
const clientSecret = process.env.PAYPAL_CLIENT_SECRET!;
const environment = new paypal.core.SandboxEnvironment(clientId, clientSecret);
const client = new paypal.core.PayPalHttpClient(environment);

const plans = {
  Consultation: { price: "99.00", name: "Consultation" },
  "Sleep Study": { price: "199.00", name: "Sleep Study" },
  Bundle: { price: "249.99", name: "Bundle" },
};

export async function POST(req: Request) {
  const { plan }: { plan: keyof typeof plans } = await req.json();
  if (!plan) {
    return NextResponse.json({ error: "Plan is required" }, { status: 400 });
  }
  const selected = plans[plan];
  if (!selected) {
    return NextResponse.json({ error: "Invalid plan" }, { status: 400 });
  }

  const request = new paypal.orders.OrdersCreateRequest();
  request.prefer("return=representation");
  request.requestBody({
    intent: "CAPTURE",
    purchase_units: [
      {
        amount: {
          currency_code: "USD",
          value: selected.price,
        },
        description: selected.name,
      },
    ],
    application_context: {
      brand_name: "Sleep & Wellness Institute",
      landing_page: "LOGIN",
      user_action: "PAY_NOW",
      return_url: `${process.env.NEXT_PUBLIC_BASE_URL}/account/success`,
      cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/account/subscribe`,
    },
  });

  try {
    const order = await client.execute(request);
    const approvalUrl = order.result.links.find(
      (link: { rel: string }) => link.rel === "approve"
    )?.href;

    if (!approvalUrl) {
      return NextResponse.json(
        { error: "No approval URL found" },
        { status: 500 }
      );
    }

    return NextResponse.json({ url: approvalUrl });
  } catch (err: unknown) {
    const errorMessage =
      typeof err === "object" && err !== null && "message" in err
        ? (err as { message: string }).message
        : "PayPal checkout failed";

    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
