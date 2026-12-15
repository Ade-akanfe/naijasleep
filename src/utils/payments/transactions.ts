import { render } from "@react-email/render";
import { Resend } from "resend";
import BillingConfirmationEmail from "@/emails/billing-email";
import CardAddedEmail from "@/emails/card-added-email";
import { EMAIL_FROM } from "@/utils/email";
import {
  PaystackApiError,
  verifyPaystackTransaction,
  type PaystackTransaction,
} from "@/utils/paystack-api";
import { encryptPaystackAuthorization } from "@/utils/paystack-token";
import { createSupabaseServiceRoleClient } from "@/utils/supabase/service-role";

type ServiceClient = ReturnType<typeof createSupabaseServiceRoleClient>;

type PaymentRecord = {
  id: string;
  user_id: string;
  payment_method_id: string | null;
  provider_reference: string;
  kind: "authorization" | "charge";
  amount: number;
  currency: string;
  status: string;
  description: string;
  booking_id: string | null;
  idempotency_key: string;
};

export type PaymentOutcome = {
  status:
    | "successful"
    | "failed"
    | "pending"
    | "uncertain"
    | "authentication_required";
  message: string;
  transactionId: string;
  paymentMethodId?: string;
};

async function sendDebitConfirmationEmail(
  supabase: ServiceClient,
  transaction: PaymentRecord,
) {
  const resendApiKey = process.env.RESEND_API_KEY;
  if (!resendApiKey) {
    throw new Error("RESEND_API_KEY is not configured");
  }
  const { data: customer, error: customerError } = await supabase
    .from("profiles")
    .select("email,full_name")
    .eq("id", transaction.user_id)
    .maybeSingle();

  if (customerError || !customer?.email) {
    throw customerError || new Error("Payment customer email is unavailable");
  }

  let last4: string | null = null;
  if (transaction.payment_method_id) {
    const { data: paymentMethod, error: paymentMethodError } = await supabase
      .from("payment_methods")
      .select("last4")
      .eq("id", transaction.payment_method_id)
      .eq("user_id", transaction.user_id)
      .maybeSingle();
    if (paymentMethodError) throw paymentMethodError;
    last4 = paymentMethod?.last4 || null;
  }

  const dashboardUrl = "https://www.naijasleep.com/dashboard";
  const html = await render(
    BillingConfirmationEmail({
      fullName: customer.full_name || "there",
      last4,
      amount: transaction.amount,
      currency: transaction.currency,
      slotId: transaction.booking_id,
      dashboardUrl,
    }),
  );
  const { error } = await new Resend(resendApiKey).emails.send({
    from: EMAIL_FROM,
    to: customer.email,
    subject: "Payment Confirmation",
    html,
  });

  if (error) throw error;
}

async function sendCardAddedEmail(
  supabase: ServiceClient,
  transaction: PaymentRecord,
  paymentMethodId: string,
) {
  const resendApiKey = process.env.RESEND_API_KEY;
  if (!resendApiKey) {
    throw new Error("RESEND_API_KEY is not configured");
  }

  const [{ data: customer, error: customerError }, { data: card, error: cardError }] =
    await Promise.all([
      supabase
        .from("profiles")
        .select("email,full_name")
        .eq("id", transaction.user_id)
        .maybeSingle(),
      supabase
        .from("payment_methods")
        .select("brand,card_type,last4")
        .eq("id", paymentMethodId)
        .eq("user_id", transaction.user_id)
        .maybeSingle(),
    ]);

  if (customerError || cardError || !customer?.email || !card?.last4) {
    throw customerError || cardError || new Error("Card confirmation details unavailable");
  }

  const html = await render(
    CardAddedEmail({
      fullName: customer.full_name || "there",
      brand: card.brand || card.card_type,
      last4: card.last4,
      dashboardUrl: "https://www.naijasleep.com/account/cards",
    }),
  );

  const { error } = await new Resend(resendApiKey).emails.send({
    from: EMAIL_FROM,
    to: customer.email,
    subject: "Card Added Successfully - ₦50 Authorization",
    html,
  });
  if (error) throw error;
}

function getMetadata(value: PaystackTransaction["metadata"]) {
  if (typeof value === "string") {
    try {
      return JSON.parse(value) as Record<string, unknown>;
    } catch {
      return null;
    }
  }

  return value && typeof value === "object" ? value : null;
}

async function setTransactionStatus(
  supabase: ServiceClient,
  transactionId: string,
  status: PaymentOutcome["status"],
  failureReason?: string,
  paymentMethodId?: string,
): Promise<boolean> {
  const updates: {
    status: PaymentOutcome["status"];
    failure_reason: string | null;
    updated_at: string;
    payment_method_id?: string | null;
  } = {
    status,
    failure_reason: failureReason || null,
    updated_at: new Date().toISOString(),
  };
  if (paymentMethodId !== undefined) {
    updates.payment_method_id = paymentMethodId;
  }

  const transactions = supabase.from("payment_transactions");
  if (status === "successful") {
    const { data, error } = await transactions
      .update(updates)
      .eq("id", transactionId)
      .neq("status", "successful")
      .select("id")
      .maybeSingle();

    if (error) {
      console.error("Failed to update payment transaction:", error);
      throw new Error("Failed to update payment transaction");
    }

    if (!data) {
      const { error: refreshError } = await transactions
        .update(updates)
        .eq("id", transactionId)
        .eq("status", "successful");
      if (refreshError) {
        console.error("Failed to update payment transaction:", refreshError);
        throw new Error("Failed to update payment transaction");
      }
    }

    return Boolean(data);
  }

  const { error } = await transactions
    .update(updates)
    .eq("id", transactionId);
  if (error) {
    console.error("Failed to update payment transaction:", error);
    throw new Error("Failed to update payment transaction");
  }
  return false;
}

async function markBookingBilled(
  supabase: ServiceClient,
  transaction: PaymentRecord,
) {
  if (transaction.kind !== "charge" || !transaction.booking_id) return;

  const { data, error } = await supabase
    .from("calendar_slots")
    .update({
      amount_billed: transaction.amount,
      completed: true,
    })
    .eq("id", transaction.booking_id)
    .eq("booked_by", transaction.user_id)
    .select("id")
    .maybeSingle();

  if (error || !data) {
    console.error("Payment succeeded but booking billing update failed:", {
      transactionId: transaction.id,
      error,
    });
    throw new Error("Payment succeeded but booking billing update failed");
  }
}

function getPendingOutcome(
  transaction: PaymentRecord,
  providerStatus: string | undefined,
): PaymentOutcome {
  if (
    providerStatus === "send_otp" ||
    providerStatus === "send_phone" ||
    providerStatus === "send_birthday" ||
    providerStatus === "send_address"
  ) {
    return {
      status: "authentication_required",
      message: "The customer must complete an additional authentication step.",
      transactionId: transaction.id,
    };
  }

  if (providerStatus === "pending") {
    return {
      status: "pending",
      message: "Payment is still processing.",
      transactionId: transaction.id,
    };
  }

  return {
    status: "uncertain",
    message: "Payment status is not confirmed. Verify before retrying.",
    transactionId: transaction.id,
  };
}

async function saveReusableAuthorization(
  supabase: ServiceClient,
  transaction: PaymentRecord,
  authorization: NonNullable<PaystackTransaction["authorization"]>,
) {
  const authorizationCode = authorization.authorization_code;
  const last4 = authorization.last4;
  const authorizationSignature =
    authorization.authorization_signature || authorization.signature;
  if (
    authorization.reusable !== true ||
    !authorizationCode ||
    !authorizationSignature ||
    !last4 ||
    !/^\d{4}$/.test(last4)
  ) {
    return null;
  }

  const encrypted = encryptPaystackAuthorization(authorizationCode);
  const { data: paymentMethodId, error } = await supabase.rpc(
    "save_paystack_payment_method",
    {
      p_user_id: transaction.user_id,
      p_authorization_signature: authorizationSignature,
      p_card_type: authorization.card_type || null,
      p_last4: last4,
      p_exp_month: authorization.exp_month
        ? Number(authorization.exp_month)
        : null,
      p_exp_year: authorization.exp_year
        ? Number(authorization.exp_year)
        : null,
      p_bank: authorization.bank || null,
      p_brand: authorization.brand || null,
      p_authorization_code_ciphertext: encrypted.ciphertext,
      p_encryption_nonce: encrypted.nonce,
      p_encryption_auth_tag: encrypted.authTag,
      p_encryption_version: encrypted.version,
    },
  );

  if (error || typeof paymentMethodId !== "string") {
    console.error("Failed to securely save Paystack payment method:", error);
    throw new Error("Failed to securely save payment method");
  }

  return paymentMethodId;
}

export async function verifyAndFinalizePayment(
  supabase: ServiceClient,
  transaction: PaymentRecord,
  expectedEmail: string,
): Promise<PaymentOutcome> {
  let envelope;
  try {
    envelope = await verifyPaystackTransaction(transaction.provider_reference);
  } catch (error) {
    const reason =
      error instanceof PaystackApiError
        ? error.message
        : "Paystack verification could not be completed";
    await setTransactionStatus(supabase, transaction.id, "uncertain", reason);
    return {
      status: "uncertain",
      message: "Payment status is not confirmed. Verify before retrying.",
      transactionId: transaction.id,
    };
  }

  const verified = envelope.data;
  const metadata = getMetadata(verified?.metadata);
  const expectedAction =
    transaction.kind === "authorization" ? "card_authorization" : "card_charge";
  const providerStatus = verified?.status?.toLowerCase();
  const hasBindingMetadata =
    metadata?.transaction_id !== undefined || metadata?.action !== undefined;
  const metadataMatches =
    !hasBindingMetadata ||
    (metadata?.transaction_id === transaction.id &&
      metadata?.action === expectedAction);

  if (
    !envelope.status ||
    verified?.reference !== transaction.provider_reference ||
    Number(verified?.amount) !== Number(transaction.amount) ||
    verified?.currency?.toUpperCase() !== transaction.currency ||
    verified?.customer?.email?.trim().toLowerCase() !==
      expectedEmail.trim().toLowerCase() ||
    !metadataMatches
  ) {
    await setTransactionStatus(
      supabase,
      transaction.id,
      "uncertain",
      "Paystack verification did not match the initialized transaction",
    );
    return {
      status: "uncertain",
      message: "Payment details could not be verified. Do not retry yet.",
      transactionId: transaction.id,
    };
  }

  if (providerStatus === "failed") {
    await setTransactionStatus(
      supabase,
      transaction.id,
      "failed",
      verified.gateway_response || verified.message || "Payment failed",
    );
    return {
      status: "failed",
      message: verified.gateway_response || "Payment failed",
      transactionId: transaction.id,
    };
  }

  if (providerStatus !== "success") {
    const outcome = getPendingOutcome(transaction, providerStatus);
    await setTransactionStatus(
      supabase,
      transaction.id,
      outcome.status,
      outcome.message,
    );
    return outcome;
  }

  let paymentMethodId: string | null = null;
  let cardSaveFailed = false;
  let cardSaveFailureReason: string | undefined;
  if (transaction.kind === "authorization") {
    try {
      paymentMethodId = await saveReusableAuthorization(
        supabase,
        transaction,
        verified.authorization || {},
      );
    } catch (error) {
      cardSaveFailed = true;
      const encryptionKeyError =
        error instanceof Error &&
        error.message.includes("PAYSTACK_TOKEN_ENCRYPTION_KEY");
      cardSaveFailureReason = encryptionKeyError
        ? "Secure card storage is not configured. Set PAYSTACK_TOKEN_ENCRYPTION_KEY to a valid base64-encoded 32-byte key, then retry."
        : "Payment succeeded, but the card could not be saved securely.";
      console.error("Payment succeeded but card details could not be saved:", {
        transactionId: transaction.id,
        error,
      });
    }
  }

  const cardSaveFailureMessage =
    cardSaveFailureReason ??
    "Payment succeeded, but the card could not be saved securely.";
  const newlySuccessful = await setTransactionStatus(
    supabase,
    transaction.id,
    "successful",
    cardSaveFailed ? cardSaveFailureMessage : undefined,
    paymentMethodId || undefined,
  );
  await markBookingBilled(supabase, transaction);

  if (newlySuccessful && transaction.kind === "charge") {
    try {
      await sendDebitConfirmationEmail(supabase, transaction);
    } catch (error) {
      console.error("Payment succeeded but debit confirmation email failed:", {
        transactionId: transaction.id,
        error,
      });
    }
  }

  if (newlySuccessful && transaction.kind === "authorization" && paymentMethodId) {
    try {
      await sendCardAddedEmail(supabase, transaction, paymentMethodId);
    } catch (error) {
      console.error("Card was saved but card confirmation email failed:", {
        transactionId: transaction.id,
        error,
      });
    }
  }

  return {
    status: "successful",
    message: cardSaveFailed
      ? cardSaveFailureMessage
      : transaction.kind === "authorization" && !paymentMethodId
        ? "Payment succeeded, but Paystack did not return a reusable card authorization."
        : "Payment completed successfully.",
    transactionId: transaction.id,
    ...(paymentMethodId ? { paymentMethodId } : {}),
  };
}

export async function loadPaymentTransaction(
  supabase: ServiceClient,
  providerReference: string,
  userId?: string,
) {
  let query = supabase
    .from("payment_transactions")
    .select("*")
    .eq("provider_reference", providerReference);
  if (userId) query = query.eq("user_id", userId);

  const { data, error } = await query.maybeSingle();
  if (error) {
    console.error("Failed to load payment transaction:", error);
    throw new Error("Failed to load payment transaction");
  }
  return data as PaymentRecord | null;
}

export async function loadPaymentTransactionById(
  supabase: ServiceClient,
  transactionId: string,
  userId: string,
) {
  const { data, error } = await supabase
    .from("payment_transactions")
    .select("*")
    .eq("id", transactionId)
    .eq("user_id", userId)
    .maybeSingle();
  if (error) {
    console.error("Failed to load payment transaction:", error);
    throw new Error("Failed to load payment transaction");
  }
  return data as PaymentRecord | null;
}
