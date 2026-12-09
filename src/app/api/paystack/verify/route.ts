import { NextResponse } from "next/server";
import {
  loadPaymentTransaction,
  loadPaymentTransactionById,
  verifyAndFinalizePayment,
} from "@/utils/payments/transactions";
import { getPaymentContext } from "@/utils/payments/profile";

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
    const reference =
      typeof body?.reference === "string" ? body.reference.trim() : "";
    const transactionId =
      typeof body?.transactionId === "string" ? body.transactionId.trim() : "";
    if (!reference && !transactionId) {
      return NextResponse.json(
        { error: "Transaction reference or ID is required" },
        { status: 400 },
      );
    }

    const transaction = reference
      ? await loadPaymentTransaction(
          context.supabase,
          reference,
          context.profile.id,
        )
      : await loadPaymentTransactionById(
          context.supabase,
          transactionId,
          context.profile.id,
        );
    if (!transaction) {
      return NextResponse.json(
        { error: "Transaction not found" },
        { status: 404 },
      );
    }

    const outcome = await verifyAndFinalizePayment(
      context.supabase,
      transaction,
      context.profile.email,
    );
    const statusCode =
      outcome.status === "successful"
        ? 200
        : outcome.status === "failed"
          ? 402
          : outcome.status === "pending" ||
              outcome.status === "authentication_required"
            ? 202
            : 409;

    return NextResponse.json(
      {
        status: outcome.status,
        message: outcome.message,
        transactionId: outcome.transactionId,
        paymentMethodId: outcome.paymentMethodId,
      },
      { status: statusCode },
    );
  } catch (error) {
    console.error("Paystack Verification Error:", error);
    return NextResponse.json(
      { error: "Unable to verify payment at this time" },
      { status: 500 },
    );
  }
}
