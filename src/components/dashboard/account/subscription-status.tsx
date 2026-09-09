"use client";

import { createClient } from "@/utils/supabase/client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import Image from "next/image";
import { ActiveUser } from "../dashboard/StatsGrid";
import { FaStripe } from "react-icons/fa";

export default function PaymentMethodStatus({ user }: { user: ActiveUser }) {
  const [hasCard, setHasCard] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();
  const router = useRouter();

  useEffect(() => {
    const fetchPaymentMethod = async () => {
      const { data, error } = await supabase
        .from("profiles")
        .select("is_premium")
        .eq("id", user.id)
        .single();

      if (!error) {
        setHasCard(data?.is_premium ?? false);
      } else {
        console.error("Payment method fetch failed", error);
        setHasCard(false);
      }

      setLoading(false);
    };

    fetchPaymentMethod();
  }, [user]);

  const handleAddCard = async () => {
    toast.message("Redirecting to add a payment method...");
    router.push("/account/add-card");
  };

  if (loading) return <p>Checking payment method...</p>;

  return (
    <div className="border rounded-xl p-5 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Payment Method</h2>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">Powered by</span>
          <FaStripe size={40} />
        </div>
      </div>

      <p className="mb-4">
        You currently{" "}
        <span className="font-bold text-emerald-600">
          {hasCard ? "have card saved" : "do not have any card saved"}
        </span>{" "}
        for bookings.
      </p>

      {!hasCard && (
        <button
          onClick={handleAddCard}
          className="bg-emerald-600 text-white px-4 py-2 rounded-xl font-semibold hover:bg-emerald-700 transition-colors cursor-pointer"
        >
          Add Credit Card
        </button>
      )}

      {hasCard && (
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
