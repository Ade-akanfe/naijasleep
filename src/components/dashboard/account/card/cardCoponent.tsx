"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import Link from "next/link";
import { createClient } from "@/utils/supabase/client";
import { Loader } from "lucide-react";

type SavedCard = {
  id: string;
  provider: "paystack" | "legacy" | "profile-legacy";
  brand: string;
  last4: string;
  exp_month?: number | string | null;
  exp_year?: number | string | null;
  bank?: string | null;
  is_default?: boolean;
  created_at?: string;
};

type PaymentTransaction = {
  id: string;
  kind: string;
  amount: number;
  currency: string;
  status: string;
  description: string;
  failure_reason: string | null;
  created_at: string;
  payment_methods?: { last4: string; brand: string | null } | null;
};

export default function CardsPageComponent() {
  const supabase = createClient();
  const [cards, setCards] = useState<SavedCard[]>([]);
  const [transactions, setTransactions] = useState<PaymentTransaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [verifyingTransactionId, setVerifyingTransactionId] = useState<
    string | null
  >(null);

  const loadCardsAndTransactions = async () => {
    const [legacyResult, paystackResponse, transactionResponse] =
      await Promise.all([
        supabase
          .from("cards")
          .select("id,card_brand,card_last4,exp_month,exp_year,name,created_at")
          .order("created_at", { ascending: false }),
        fetch("/api/paystack/card", { cache: "no-store" }),
        fetch("/api/paystack/transactions", { cache: "no-store" }),
      ]);

    if (legacyResult.error) {
      console.error("Failed to fetch legacy saved cards:", legacyResult.error);
      toast.error("Failed to fetch saved cards");
    }

    const [paystackData, transactionData] = await Promise.all([
      paystackResponse.json(),
      transactionResponse.json(),
    ]);

    if (!paystackResponse.ok) {
      toast.error(paystackData.error || "Failed to fetch Paystack cards");
    }
    if (!transactionResponse.ok) {
      toast.error(transactionData.error || "Failed to fetch billing history");
    }

    const paystackCards: SavedCard[] = (paystackData.cards || []).map(
      (card: {
        id: string;
        brand: string | null;
        card_type: string | null;
        last4: string;
        exp_month: number | null;
        exp_year: number | null;
        bank: string | null;
        is_default: boolean;
        created_at: string;
      }) => ({
        id: card.id,
        provider: "paystack",
        brand: card.brand || card.card_type || "Card",
        last4: card.last4,
        exp_month: card.exp_month,
        exp_year: card.exp_year,
        bank: card.bank,
        is_default: card.is_default,
        created_at: card.created_at,
      }),
    );
    const legacyCards: SavedCard[] = (legacyResult.data || []).map((card) => ({
      id: card.id,
      provider: "legacy",
      brand: card.card_brand || card.name || "Card",
      last4: card.card_last4,
      exp_month: card.exp_month,
      exp_year: card.exp_year,
      created_at: card.created_at,
    }));

    const allCards = [...paystackCards, ...legacyCards];
    const seenCards = new Set<string>();
    setCards(
      allCards.filter((card) => {
        const key = [
          card.brand.toLowerCase(),
          card.last4,
          card.exp_month || "",
          card.exp_year || "",
        ].join(":");
        if (seenCards.has(key)) return false;
        seenCards.add(key);
        return true;
      }),
    );
    setTransactions(transactionData.transactions || []);
  };

  useEffect(() => {
    let active = true;

    const loadPage = async () => {
      setLoading(true);
      const params = new URLSearchParams(window.location.search);
      const reference = params.get("reference") || params.get("trxref");

      if (reference) {
        try {
          const response = await fetch("/api/paystack/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ reference }),
          });
          const result = await response.json();

          if (result.status === "successful" && result.paymentMethodId) {
            toast.success("Your reusable card was saved securely.");
          } else if (result.status === "successful") {
            toast.warning(result.message);
          } else {
            toast.error(
              result.message || result.error || "Card authorization failed.",
            );
          }
        } catch (error) {
          console.error("Card authorization verification failed:", error);
          toast.error("Could not verify the card authorization.");
        } finally {
          window.history.replaceState({}, "", "/account/cards");
        }
      }

      try {
        await loadCardsAndTransactions();
      } catch (error) {
        console.error("Failed to load payment account:", error);
        toast.error("Failed to load payment account.");
      } finally {
        if (active) setLoading(false);
      }
    };

    void loadPage();
    return () => {
      active = false;
    };
  }, []);

  const deleteCard = async (card: SavedCard) => {
    if (!confirm("Are you sure you want to delete this card?")) return;

    if (card.provider === "profile-legacy") {
      toast.warning(
        "This legacy card can only be managed in the original billing system.",
      );
      return;
    }

    if (card.provider === "paystack") {
      try {
        const response = await fetch("/api/paystack/card", {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ paymentMethodId: card.id }),
        });
        const result = await response.json();
        if (!response.ok) {
          throw new Error(result.error || "Failed to remove card");
        }

        toast.success("Card removed successfully");
        await loadCardsAndTransactions();
      } catch (error) {
        toast.error(
          error instanceof Error ? error.message : "Failed to remove card",
        );
      }
      return;
    }

    const { data: userData } = await supabase.auth.getUser();
    const userId = userData.user?.id;
    if (!userId) {
      toast.error("Please sign in again to remove this card.");
      return;
    }

    const { data: activeBooking, error: bookingError } = await supabase
      .from("calendar_slots")
      .select("id")
      .eq("booked_by", userId)
      .eq("status", "confirmed")
      .neq("completed", true)
      .limit(1)
      .maybeSingle();

    if (bookingError) {
      toast.error("Could not check your active appointments.");
      return;
    }
    if (activeBooking) {
      toast.warning(
        "You have an active appointment, so this card cannot be removed.",
      );
      return;
    }

    const { error } = await supabase.from("cards").delete().eq("id", card.id);
    if (error) {
      toast.error("Failed to delete card");
      return;
    }

    setCards((current) =>
      current.filter((savedCard) => savedCard.id !== card.id),
    );
    toast.success("Card deleted successfully");
  };

  const setDefaultCard = async (paymentMethodId: string) => {
    try {
      const response = await fetch("/api/paystack/card", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ paymentMethodId }),
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || "Failed to set default card");
      }

      setCards((current) =>
        current.map((card) =>
          card.provider === "paystack"
            ? { ...card, is_default: card.id === paymentMethodId }
            : card,
        ),
      );
      toast.success("Default card updated");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to set default card",
      );
    }
  };

  const formatAmount = (amount: number, currency: string) =>
    new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency,
    }).format(amount / 100);

  const verifyTransaction = async (transactionId: string) => {
    setVerifyingTransactionId(transactionId);
    try {
      const response = await fetch("/api/paystack/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transactionId }),
      });
      const result = await response.json();

      if (!response.ok && !result.status) {
        throw new Error(result.error || "Could not verify this payment");
      }

      if (result.status === "successful" && result.paymentMethodId) {
        toast.success("Payment verified and card saved securely.");
      } else if (result.status === "successful") {
        toast.warning(
          result.message || "Payment succeeded, but no card was saved.",
        );
      } else if (result.status === "failed") {
        toast.error(result.message || "The payment failed.");
      } else {
        toast.warning(result.message || "Payment is still processing.");
      }

      await loadCardsAndTransactions();
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Could not verify this payment",
      );
    } finally {
      setVerifyingTransactionId(null);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">My Saved Cards</h1>
        <Link
          href="/account/add-card"
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-md font-semibold"
        >
          + Add Card
        </Link>
      </div>

      {loading ? (
        <p className="w-full flex justify-center items-center">
          <Loader className="animate-spin" />
        </p>
      ) : cards.length === 0 ? (
        <p className="text-gray-500">You have no saved cards.</p>
      ) : (
        <div className="grid gap-6">
          {cards.map((card) => (
            <div
              key={card.id}
              className="relative bg-gradient-to-br from-purple-600 to-indigo-700 text-white rounded-xl p-5 shadow-sm"
            >
              <div className="flex justify-between items-start">
                <span className="uppercase font-bold tracking-wide">
                  {card.brand}
                </span>
                {card.is_default ? (
                  <span className="text-xs font-semibold">Default</span>
                ) : null}
              </div>
              <p className="mt-6 text-lg tracking-widest">
                **** **** **** {card.last4}
              </p>
              <div className="mt-4 flex justify-between items-center text-sm opacity-90">
                <span className="text-[16px] font-semibold">
                  {card.exp_month && card.exp_year
                    ? `Expires ${card.exp_month}/${card.exp_year}`
                    : card.bank || ""}
                </span>
                <div className="flex gap-2">
                  {card.provider === "paystack" && !card.is_default ? (
                    <button
                      onClick={() => setDefaultCard(card.id)}
                      className="bg-white/20 hover:bg-white/30 px-3 py-1 rounded-md font-semibold"
                    >
                      Set Default
                    </button>
                  ) : null}
                  {card.provider !== "profile-legacy" ? (
                    <button
                      onClick={() => deleteCard(card)}
                      className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded-md font-semibold"
                    >
                      Remove
                    </button>
                  ) : null}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <section className="mt-10">
        <h2 className="text-xl font-bold mb-4">Billing History</h2>
        {loading ? (
          <Loader className="animate-spin" />
        ) : transactions.length === 0 ? (
          <p className="text-gray-500">No payment history yet.</p>
        ) : (
          <div className="space-y-3">
            {transactions.map((transaction) => (
              <article
                key={transaction.id}
                className="rounded-lg border border-slate-200 p-4"
              >
                <div className="flex flex-col gap-1 sm:flex-row sm:justify-between">
                  <div>
                    <p className="font-semibold">{transaction.description}</p>
                    <p className="text-sm text-slate-500">
                      {new Date(transaction.created_at).toLocaleString()}
                      {transaction.payment_methods?.last4
                        ? ` · ${transaction.payment_methods.brand || "Card"} ****${transaction.payment_methods.last4}`
                        : ""}
                    </p>
                    {transaction.failure_reason ? (
                      <p className="text-sm text-red-600">
                        {transaction.failure_reason}
                      </p>
                    ) : null}
                    {(transaction.status === "pending" ||
                      transaction.status === "uncertain" ||
                      transaction.status === "authentication_required" ||
                      (transaction.kind === "authorization" &&
                        transaction.status === "successful" &&
                        Boolean(transaction.failure_reason))) && (
                      <button
                        type="button"
                        onClick={() => verifyTransaction(transaction.id)}
                        disabled={verifyingTransactionId === transaction.id}
                        className="mt-2 text-sm font-medium text-emerald-700 underline disabled:opacity-50"
                      >
                        {verifyingTransactionId === transaction.id
                          ? "Verifying..."
                          : transaction.status === "successful"
                            ? "Retry saving card"
                            : "Check payment status"}
                      </button>
                    )}
                  </div>
                  <div className="sm:text-right">
                    <p className="font-semibold">
                      {formatAmount(transaction.amount, transaction.currency)}
                    </p>
                    <p className="text-sm capitalize text-slate-600">
                      {transaction.status.replaceAll("_", " ")}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <div className="flex items-center justify-center gap-2 text-gray-500 text-sm mt-8">
        <span>Powered by</span>
        <span className="font-semibold text-emerald-700">Paystack</span>
      </div>
    </div>
  );
}
