"use client";

import React, { useState } from "react";
import PricingCard from "./pricing-card";

type PricingPlan = {
  title: string;
  description: string;
  price: string;
  button: string;
  details: string[];
};

const pricingPlans: PricingPlan[] = [
  {
    title: "Consultation",
    description:
      "Comprehensive assessment designed to evaluate an individual's sleep patterns, overall health, and lifestyle factors that affect rest and well-being.",
    price: "",
    button: "Get Started",
    details: [
      "Formulate treatment plan.",
      "Order appropriate tests and procedures.",
    ],
  },
  {
    title: "Sleep Study",
    description:
      "A sleep study (polysomnography) is a diagnostic test used to monitor and evaluate sleep patterns, breathing, and other physiological functions during sleep.",
    price: "",
    button: "Get Started",
    details: [
      "<b>Home Sleep Study (HST):</b> Performed comfortably in your own bed using an FDA-cleared portable diagnostic device. Monitors breathing, oxygen saturation, airflow, and pulse rate.",
      "<b>Full night in-Lab Sleep Study:</b> For patients with complex needs that a HST will not be appropriate.",
      "<b>Virtual Specialist Consultation:</b> Comprehensive review and interpretation of your sleep data by our board-certified physician during a 1-on-1 virtual telehealth visit.",
    ],
  },
  {
    title: "Wellness Coaching",
    description:
      "Wellness coaching is a personalized, goal-oriented process that supports individuals in making sustainable lifestyle changes.",
    price: "",
    button: "Get Started",
    details: [
      "<b>Diet/Nutrition Coaching:</b> Guidance on balanced meals, meal planning, portion control, and support for specific goals like blood sugar control or plant-based eating.",
      "<b>Exercise Coaching:</b> Tailored physical activity plans focused on safety, consistency, and progression. Includes strength, cardio, flexibility, and mobility training.",
      "<b>Supervised Weight Loss:</b> Structured programs combining diet, exercise, and behavioral changes. Regular monitoring (e.g., weight, BMI) with possible collaboration with healthcare providers.",
    ],
  },
];

export default function PricingCards() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      aria-label="Pricing Plans"
      className="flex flex-col items-center justify-center overflow-x-auto bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.10),_rgba(255,255,255,0.96)_40%,_#ecfdf5_100%)] px-4 py-16"
    >
      <div className="mb-4 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">Care packages</p>
        <h2 className="mt-2 text-3xl font-black text-emerald-900 sm:text-4xl">Choose your care pathway</h2>
      </div>
      <div className="flex w-full max-w-6xl flex-col justify-center gap-6 lg:flex-row lg:flex-nowrap">
        {pricingPlans.map((plan, index) => (
          <PricingCard
            key={index}
            index={index}
            plan={plan}
            isOpen={openIndex === index}
            onToggle={() => setOpenIndex(openIndex === index ? null : index)}
          />
        ))}
      </div>
    </section>
  );
}
