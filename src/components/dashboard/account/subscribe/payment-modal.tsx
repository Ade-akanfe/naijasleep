"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useState } from "react";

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

  const handleCheckout = async () => {
    if (!method || !selectedPlan) return;
    setLoading(true);

    try {
      let endpoint = "";
      if (method === "Stripe") {
        endpoint = "/api/stripe/checkout";
      } else if (method === "PayPal") {
        endpoint = "/api/paypal/checkout";
      } else {
        alert("Manual payment not yet implemented.");
        return;
      }

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan: selectedPlan }),
      });

      const data = await res.json();

      if (data.url) {
        window.location.href = data.url;
      } else {
        alert(data.error || "Something went wrong. Try again.");
      }
    } catch (err) {
      console.error("Checkout Error:", err);
      alert("Payment failed. Please try again.");
    } finally {
      setLoading(false);
      onClose();
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="space-y-4">
        <DialogHeader>
          <DialogTitle>Select Payment Method</DialogTitle>
        </DialogHeader>
        <div className="space-y-2">
          <Button
            variant={method === "Stripe" ? "default" : "outline"}
            onClick={() => setMethod("Stripe")}
            disabled={loading}
          >
            Stripe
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
          {loading ? "Processing..." : "Continue"}
        </Button>
      </DialogContent>
    </Dialog>
  );
}
