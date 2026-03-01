"use client";

import Bookings from "@/types/booking-type";
import { useState, useEffect } from "react";

interface BillNowProps {
  slot: Bookings;
  onPriceSelect: (slotId: string, price: number) => void;
}

export default function BillNow({ slot, onPriceSelect }: BillNowProps) {
  const pricingPlans = [
    { title: "Consultation", price: 99 },
    { title: "Sleep Study", price: 199 },
    { title: "Wellness Coach", price: 129 },
  ];

  const normalizeType = (type?: string) =>
    type ? type.toLowerCase().replace(/\s+/g, "_") : "";

  const initialPlan = pricingPlans.find(
    (p) => normalizeType(p.title) === normalizeType(slot.type)
  );

  const [selectedPlan, setSelectedPlan] = useState(
    initialPlan ? initialPlan.title : ""
  );
  const [customAmount, setCustomAmount] = useState<number | "">(
    initialPlan ? initialPlan.price : ""
  );

  useEffect(() => {
    let price = 0;
    if (selectedPlan === "Custom") {
      price = Number(customAmount) || 0;
    } else {
      price = pricingPlans.find((p) => p.title === selectedPlan)?.price || 0;
    }
    if (price > 0) {
      onPriceSelect(slot.id!, price);
    }
  }, [selectedPlan, customAmount]);

  if (slot.status === "cancelled") {
    return (
      <span className="text-red-500 font-semibold italic">
        N/A (Cancelled)
      </span>
    );
  }

  if (slot.amount_billed && (slot.amount_billed as number) > 0) {
    return (
      <span className="text-green-600 font-semibold">
        Billed: ${((slot.amount_billed as number) / 100).toFixed(2)}
      </span>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <select
        value={selectedPlan}
        onChange={(e) => setSelectedPlan(e.target.value)}
        className="border rounded-md p-1"
      >
        <option value="">-- Select Price --</option>
        {pricingPlans.map((plan) => (
          <option key={plan.title} value={plan.title}>
            {plan.title} (${plan.price})
          </option>
        ))}
        <option value="Custom">Custom</option>
      </select>

      {selectedPlan === "Custom" && (
        <input
          type="number"
          value={customAmount}
          placeholder="Enter amount"
          onChange={(e) => setCustomAmount(Number(e.target.value))}
          className="border rounded-md p-1 w-full"
        />
      )}
    </div>
  );
}
