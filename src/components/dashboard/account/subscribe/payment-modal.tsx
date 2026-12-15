"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { createClient } from "@/utils/supabase/client";
import { CreditCard } from "lucide-react";

interface PaymentModalProps {
  open: boolean;
  onClose: () => void;
}

export function PaymentModal({
  open,
  onClose,
}: PaymentModalProps) {
  const [loading, setLoading] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const supabase = createClient();

  useEffect(() => {
    const fetchUser = async () => {
      const { data } = await supabase.auth.getUser();
      setUserEmail(data?.user?.email || null);
    };

    fetchUser();
  }, []);

  const handleCheckout = async () => {
    setLoading(true);
    let redirecting = false;

    try {
      if (!userEmail) {
        throw new Error("User email not found. Please log in again.");
      }

      const res = await fetch("/api/paystack/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: userEmail,
          idempotencyKey: crypto.randomUUID(),
        }),
      });

      const data = await res.json();

      if (data.url) {
        window.location.assign(data.url);
        redirecting = true;
      } else {
        throw new Error(data.error || "Something went wrong. Try again.");
      }
    } catch (err) {
      console.error("Checkout Error:", err);
      alert(err instanceof Error ? err.message : "Payment failed. Please try again.");
    } finally {
      if (!redirecting) setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="space-y-4">
        <DialogHeader>
          <DialogTitle>Link a Card</DialogTitle>
        </DialogHeader>
        <div className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-emerald-700 shadow-sm">
            <CreditCard className="h-5 w-5" />
          </span>
          <div>
            <p className="font-bold text-slate-900">Debit or credit card</p>
            <p className="text-xs text-slate-500">Card payment only</p>
          </div>
        </div>
        <Button
          disabled={loading}
          onClick={handleCheckout}
          className="w-full bg-emerald-600 hover:bg-emerald-700"
        >
          {loading ? "Processing..." : "Link Card"}
        </Button>
        <p className="text-center text-xs text-slate-400">Powered by Paystack</p>
      </DialogContent>
    </Dialog>
  );
}
