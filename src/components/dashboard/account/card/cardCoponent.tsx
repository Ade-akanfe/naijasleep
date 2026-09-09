"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import Link from "next/link";
import { createClient } from "@/utils/supabase/client";
import { Loader } from "lucide-react";
import { FaStripe } from "react-icons/fa"; // Stripe icon

type Card = {
  id: string;
  card_brand: string;
  card_last4: string;
  exp_month: number;
  exp_year: number;
  created_at: string;
  name?: string;
};

export default function CardsPageComponent() {
  const supabase = createClient();
  const [cards, setCards] = useState<Card[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch cards on load
  useEffect(() => {
    const fetchCards = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from("cards")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        toast.error("Failed to fetch cards");
        setLoading(false);
        return;
      }

      setCards(data || []);
      setLoading(false);
    };

    fetchCards();
  }, [supabase]);

  const deleteCard = async (id: string) => {
    const user = await supabase.auth.getUser();
    if (!confirm("Are you sure you want to delete this card?")) return;

    // check if the person does not have a confirmed booking that is not completed
    const { data: avaliableData, error: avaliableErr } = await supabase
      .from("calendar_slots")
      .select("*")
      .eq("booked_by", user.data.user?.id)
      .eq("status", "confirmed")
      .neq("completed", true)
      .single();

    if (avaliableData) {
      toast.warning(
        "You have an active appointment, process can't be completed"
      );
      return;
    }

    const { error } = await supabase.from("cards").delete().eq("id", id);

    const { data: cardVal, error: CardErrVal } = await supabase
      .from("cards")
      .select("*")
      .eq("user_id", user.data.user?.id);

    if (CardErrVal || !cardVal) {
      toast.error("Failed to fetch card details");
      return;
    }

    if (cardVal.length === 0) {
      const { error: updateErr } = await supabase
        .from("profiles")
        .update({ is_premium: false })
        .neq("id", id);

      if (updateErr) {
        toast.error("Failed to update profile");
        return;
      }
    }
    if (error) {
      toast.error("Failed to delete card");
    } else {
      setCards((prev) => prev.filter((c) => c.id !== id));
      toast.success("Card deleted successfully");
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
              className="relative bg-gradient-to-br from-purple-600 to-indigo-700 text-white rounded-xl p-5 shadow-sm transform hover:scale-105 transition-transform duration-200"
            >
              {/* Card Brand */}
              <div className="flex justify-between items-start">
                <span className="uppercase font-bold tracking-wide">
                  {card.name}
                </span>
                <span className="uppercase font-bold tracking-wide">
                  {card.card_brand}
                </span>
              </div>

              {/* Card Number */}
              <p className="mt-6 text-lg tracking-widest">
                **** **** **** {card.card_last4}
              </p>

              {/* Expiry & Delete */}
              <div className="mt-4 flex justify-between items-center text-sm opacity-90">
                <span className="text-[16px] font-semibold">
                  Expires {card.exp_month}/{card.exp_year}
                </span>
                <button
                  onClick={() => deleteCard(card.id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md text-[16px] cursor-pointer font-semibold"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Powered by Stripe */}
      <div className="flex items-center justify-center gap-2 text-gray-500 text-sm mt-8">
        <span>Powered by</span>
        <FaStripe className="text-emerald-600 text-lg" size={40} />
      </div>
    </div>
  );
}
