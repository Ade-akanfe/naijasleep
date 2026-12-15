export interface PaystackEnvelope<T> {
  status: boolean;
  message: string;
  data: T;
}

export interface PaystackAuthorization {
  authorization_code?: string;
  authorization_signature?: string;
  signature?: string;
  card_type?: string;
  last4?: string;
  exp_month?: string | number;
  exp_year?: string | number;
  bank?: string;
  brand?: string;
  reusable?: boolean;
}

export interface PaystackTransaction {
  status?: string;
  reference?: string;
  amount?: number;
  currency?: string;
  customer?: { email?: string };
  authorization?: PaystackAuthorization;
  metadata?: Record<string, unknown> | string | null;
  gateway_response?: string;
  message?: string;
}

export class PaystackApiError extends Error {
  constructor(
    message: string,
    readonly statusCode: number,
  ) {
    super(message);
    this.name = "PaystackApiError";
  }
}

export function isDefinitivePaystackFailure(error: unknown) {
  if (error instanceof PaystackApiError) {
    return error.statusCode >= 400 && error.statusCode < 500;
  }
  return (
    error instanceof Error &&
    error.message === "PAYSTACK_SECRET_KEY is not configured"
  );
}

async function paystackRequest<T>(
  path: string,
  init: RequestInit,
): Promise<PaystackEnvelope<T>> {
  const secretKey = process.env.PAYSTACK_SECRET_KEY;
  if (!secretKey) {
    throw new Error("PAYSTACK_SECRET_KEY is not configured");
  }

  const response = await fetch(`https://api.paystack.co${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${secretKey}`,
      "Content-Type": "application/json",
      ...init.headers,
    },
    cache: "no-store",
  });

  let payload: PaystackEnvelope<T>;
  try {
    payload = (await response.json()) as PaystackEnvelope<T>;
  } catch {
    throw new PaystackApiError(
      "Paystack returned an invalid response",
      response.status,
    );
  }

  if (!response.ok) {
    throw new PaystackApiError(
      payload.message || "Paystack request failed",
      response.status,
    );
  }

  return payload;
}

export function initializePaystackTransaction(input: {
  email: string;
  amount: number;
  currency: "NGN";
  reference: string;
  callback_url: string;
  metadata: Record<string, string>;
  channels?: string[];
}) {
  return paystackRequest<{
    authorization_url: string;
    access_code: string;
    reference: string;
  }>("/transaction/initialize", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export function verifyPaystackTransaction(reference: string) {
  return paystackRequest<PaystackTransaction>(
    `/transaction/verify/${encodeURIComponent(reference)}`,
    { method: "GET" },
  );
}

export function chargePaystackAuthorization(input: {
  authorization_code: string;
  email: string;
  amount: number;
  currency: "NGN";
  reference: string;
  metadata: Record<string, string>;
}) {
  return paystackRequest<PaystackTransaction>(
    "/transaction/charge_authorization",
    {
      method: "POST",
      body: JSON.stringify(input),
    },
  );
}
