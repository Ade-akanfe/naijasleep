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

interface PaymentModalProps {
  open: boolean;
  onClose: () => void;
  selectedPlan: string | null;
}

export function PaymentModal({
  open,
  onClose,
  selectedPlan,
}: PaymentModalProps) {
  const [method, setMethod] = useState<string | null>(null);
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
    if (!method) return;
    setLoading(true);
    let redirecting = false;

    try {
      let endpoint = "";
      if (method === "Paystack") {
        endpoint = "/api/paystack/checkout";
      } else if (method === "PayPal") {
        endpoint = "/api/paypal/checkout";
      } else {
        alert("Manual payment not yet implemented.");
        return;
      }

      if (!userEmail) {
        throw new Error("User email not found. Please log in again.");
      }

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: userEmail,
          ...(method === "Paystack"
            ? { idempotencyKey: crypto.randomUUID() }
            : {}),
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
          <DialogTitle>Link Payment Method</DialogTitle>
        </DialogHeader>
        <div className="space-y-2">
          <Button
            variant={method === "Paystack" ? "default" : "outline"}
            onClick={() => setMethod("Paystack")}
            disabled={loading}
          >
            Paystack (Naira)
          </Button>
          <Button
            variant={method === "PayPal" ? "default" : "outline"}
            onClick={() => setMethod("PayPal")}
            disabled={loading}
          >
            PayPal
          </Button>
          <Button
            variant={method === "Manual" ? "default" : "outline"}
            onClick={() => setMethod("Manual")}
            disabled={loading}
          >
            Manual
          </Button>
        </div>
        <Button
          disabled={!method || loading}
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
