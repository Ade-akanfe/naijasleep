"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { ActiveUser } from "../dashboard/StatsGrid";

export default function PaymentMethodStatus({ user }: { user: ActiveUser }) {
  const [savedCard, setSavedCard] = useState<{
    brand: string;
    last4: string;
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const fetchPaymentMethod = async () => {
      try {
        const response = await fetch("/api/paystack/card", {
          cache: "no-store",
        });
        const result = await response.json();
        if (!response.ok) {
          throw new Error(result.error || "Failed to fetch saved cards");
        }

        const cards = Array.isArray(result.cards) ? result.cards : [];
        const card =
          cards.find((item: { is_default?: boolean }) => item.is_default) ||
          cards[0];
        setSavedCard(
          card
            ? {
                brand: card.brand || card.card_type || "Card",
                last4: card.last4,
              }
            : null,
        );
        setLoadError(false);
      } catch (error) {
        console.error("Payment method fetch failed:", error);
        setSavedCard(null);
        setLoadError(true);
      } finally {
        setLoading(false);
      }
    };

    void fetchPaymentMethod();
  }, [user.id]);

  const handleAddCard = async () => {
    toast.message("Redirecting to add a payment method...");
    router.push("/account/add-card");
  };

  if (loading) {
    return (
      <div className="h-44 animate-pulse rounded-2xl border border-slate-200 bg-slate-100" />
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Payment Method</h2>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">Powered by</span>
          <span className="font-semibold text-emerald-700">Paystack</span>
        </div>
      </div>

      <p className="mb-4">
        {loadError ? (
          <span className="font-bold text-red-600">
            Your saved card could not be loaded. Please refresh this page.
          </span>
        ) : savedCard ? (
          <>
            Saved card:{" "}
            <span className="font-bold text-emerald-700">
              {savedCard.brand} •••• {savedCard.last4}
            </span>
          </>
        ) : (
          "You do not have a saved card for bookings."
        )}
      </p>

      {!savedCard && (
        <button
          onClick={handleAddCard}
          className="bg-emerald-600 text-white px-4 py-2 rounded-xl font-semibold hover:bg-emerald-700 transition-colors cursor-pointer"
        >
          Add Credit Card
        </button>
      )}

      {savedCard && (
        <button
          onClick={() => router.push("/account/cards")}
          className="bg-gray-200 text-gray-800 px-4 py-2 rounded font-semibold cursor-pointer"
        >
          Manage Saved Cards
        </button>
      )}
    </div>
  );
}
