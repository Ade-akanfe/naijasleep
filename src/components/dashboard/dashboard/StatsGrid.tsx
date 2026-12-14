"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useEffect, useState } from "react";
import { CreditCard, Loader } from "lucide-react";
import Link from "next/link";
import { User } from "@supabase/supabase-js";

export interface ActiveUser {
  last_sign_in_at?: Date | string;
  id?: string;
  user_metadata?: {
    full_name?: string;
  };
}

export default function StatsGrid({ user }: { user: User }) {
  const [savedCard, setSavedCard] = useState<{
    brand: string;
    last4: string;
    is_default: boolean;
  } | null>(null);
  const [cardError, setCardError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const fetchSavedCard = async () => {
      try {
        const response = await fetch("/api/paystack/card", {
          cache: "no-store",
        });
        const result = await response.json();
        if (!response.ok) {
          throw new Error(result.error || "Failed to fetch saved card");
        }

        const cards = Array.isArray(result.cards) ? result.cards : [];
        const card =
          cards.find((item: { is_default?: boolean }) => item.is_default) ||
          cards[0];
        if (active) {
          setSavedCard(
            card
              ? {
                  brand: card.brand || card.card_type || "Card",
                  last4: card.last4,
                  is_default: card.is_default,
                }
              : null,
          );
          setCardError(null);
        }
      } catch (error) {
        console.error("Failed to fetch dashboard payment method:", error);
        if (active) {
          setCardError("Could not load your saved card.");
          setSavedCard(null);
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    void fetchSavedCard();
    return () => {
      active = false;
    };
  }, [user.id]);

  if (loading)
    return (
      <Card className="h-32 animate-pulse border-slate-200">
        <CardContent className="flex h-full items-center justify-center">
          <Loader className="animate-spin text-emerald-600" size={24} />
        </CardContent>
      </Card>
    );

  return (
    <div className="flex flex-col  gap-4">
      <Card>
        <CardHeader>
          <CardTitle>Card Status:</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-lg font-semibold">
            {cardError ? (
              <span className="text-sm text-red-600">{cardError}</span>
            ) : savedCard ? (
              <span className="flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-emerald-600" />
                {savedCard.brand} •••• {savedCard.last4}
              </span>
            ) : (
              "No saved card"
            )}
          </p>
          <Link
            href={savedCard ? "/account/cards" : "/account/add-card"}
            className="mt-3 inline-block text-sm font-medium text-emerald-700 hover:underline"
          >
            {savedCard ? "Manage saved cards" : "Add a card"}
          </Link>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Last Login</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-lg">
            {user.last_sign_in_at
              ? new Date(user.last_sign_in_at).toLocaleString()
              : "Not available"}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>User ID</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm break-all">
            Center for Sleep and Wellness-{user.id.split("-")[0]}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
