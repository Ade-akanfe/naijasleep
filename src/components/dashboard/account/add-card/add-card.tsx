"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { createClient } from "@/utils/supabase/client";
import { Loader } from "lucide-react";

export default function AddCardPageComponent() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetchingUser, setFetchingUser] = useState(true);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    const fetchUser = async () => {
      const { data } = await supabase.auth.getUser();
      if (data?.user?.email) {
        setEmail(data.user.email);
      }
      setFetchingUser(false);
    };
    fetchUser();
  }, []);

  const handleSaveCard = async () => {
    setLoading(true);
    let redirecting = false;

    try {
      const res = await fetch("/api/paystack/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          idempotencyKey: crypto.randomUUID(),
        }),
      });

      const data = await res.json();

      if (data.url) {
        window.location.assign(data.url);
        redirecting = true;
      } else {
        throw new Error(data.error || "Failed to initialize card saving");
      }
    } catch (err: unknown) {
      toast.error(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      if (!redirecting) setLoading(false);
    }
  };

  if (fetchingUser) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader className="animate-spin text-emerald-600" size={32} />
      </div>
    );
  }
  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-sm border border-slate-100 space-y-6 text-center">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-slate-900">
            Add Payment Method
          </h2>
          <p className="text-slate-500 text-sm">
            Securely link your card for future payments. A one-time ₦50
            authorization payment is required.
          </p>
        </div>

        <div className="space-y-4 text-left">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
              placeholder="your@email.com"
              required
            />
          </div>
        </div>

        <Button
          onClick={handleSaveCard}
          disabled={loading || !email}
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-6 rounded-xl font-bold text-lg transition-all disabled:opacity-50"
        >
          {loading ? "Opening secure checkout..." : "Save Card Securely"}
        </Button>

        <p className="text-xs text-slate-400">
          Your card details are handled securely by Paystack.
          <br />
          <span className="font-semibold">Powered by Paystack</span>
        </p>
      </div>
    </div>
  );
}
