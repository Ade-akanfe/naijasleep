// app/account/subscribe/page.tsx (updated PremiumPage)
"use client";

import PlanCard from "./plan-card";
import { PaymentModal } from "./payment-modal";
import { useState } from "react";

const plans = [
  {
    title: "Consultation",
    description:
      "Perfect for everyone, this plan eases you into our programs. Choose this for a gentle introduction to your sleep and wellness journey.",
    price: "$99",
  },
  {
    title: "Sleep Study",
    description:
      "Polysomnography. Ideal for those with sleep disorders background. Choose this to take your sleep wellness to the next level.",
    price: "$199",
  },
  {
    title: "Bundle",
    description:
      "Tailored for serious sleep disorders and wellness enthusiasts, this plan optimizes your journey with our expert and precise progress tracking.",
    price: "$249.99",
  },
];

export default function PremiumPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const handleSelect = (title: string) => {
    setSelectedPlan(title);
    setModalOpen(true);
  };

  return (
    <div className="px-4 md:px-10 py-10">
      <div className="text-center mb-10">
        <h2 className="text-2xl font-semibold">Premium Plans</h2>
        <p className="text-muted-foreground mt-1">
          Enjoy high-value experiences at incredibly competitive prices.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {plans.map((plan) => (
          <PlanCard
            key={plan.title}
            title={plan.title}
            description={plan.description}
            price={plan.price}
            onSelect={() => handleSelect(plan.title)}
          />
        ))}
      </div>
      <PaymentModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        selectedPlan={selectedPlan}
      />
    </div>
  );
}
