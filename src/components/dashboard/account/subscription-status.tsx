"use client";

import { createClient } from "@/utils/supabase/client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { ActiveUser } from "../dashboard/StatsGrid";

export default function SubscriptionStatus({ user }: { user: ActiveUser }) {
  const [isPremium, setIsPremium] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();
  const router = useRouter();

  useEffect(() => {
    const fetchSubscription = async () => {
      const { data, error } = await supabase
        .from("profiles")
        .select("is_premium")
        .eq("id", user.id)
        .single();

      if (!error) {
        setIsPremium(data?.is_premium ?? false);
      } else {
        console.error("Subscription fetch failed", error);
        setIsPremium(false);
      }

      setLoading(false);
    };

    fetchSubscription();
  }, [user]);

  const handleAddCard = async () => {
    toast.message("Redirecting to add card...");
    router.push("/account/add-card");
  };

  if (loading) return <p>Checking subscription status...</p>;

  return (
    <div className="border rounded-xl p-5 shadow-sm">
      <h2 className="text-xl font-semibold mb-4">Subscription</h2>
      <p className="mb-4">
        You are currently on the{" "}
        <span className="font-bold text-purple-600">
          {isPremium ? "Premium Plan" : "Free Tier"}
        </span>
        .
      </p>

      {!isPremium && (
        <button
          onClick={handleAddCard}
          className="bg-purple-600 text-white px-4 py-2 rounded-xl font-semibold  hover:bg-purple-700 transition-colors cursor-pointer" 
        >
          Add Credit Card & Upgrade
        </button>
      )}

      {isPremium && (
        <button
          onClick={() => router.push("/account/cards")}
          className="bg-gray-200 text-gray-800 px-4 py-2 rounded font-semibold cursor-pointer"
        >
          Manage Credit Cards
        </button>
      )}
    </div>
  );
}
