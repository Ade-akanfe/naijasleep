"use client";

import React, { useState, useRef } from "react";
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
    price: "$99",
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
    price: "$199",
    button: "Get Started",
    details: [
      "<b>In-Lab Sleep Study (Polysomnography):</b> Conducted overnight at a sleep center or hospital. Monitors brain waves, heart rate, breathing, oxygen levels, eye and leg movements using multiple sensors. Supervised by a sleep technologist. Ideal for complex or severe sleep disorders.",
      "<b>Home Sleep Study (HST):</b> Performed at home using a portable device. Measures breathing patterns, oxygen levels, heart rate, and airflow. Less comprehensive but suitable for moderate to severe obstructive sleep apnea.",
    ],
  },
  {
    title: "Wellness Coaching",
    description:
      "Wellness coaching is a personalized, goal-oriented process that supports individuals in making sustainable lifestyle changes.",
    price: "$129",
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
      className="bg-purple-50 py-16 px-4 overflow-x-auto flex justify-center items-center flex-col"
    >
      <h2 className="w-[70%] text-3xl mb-5 font-bold text-purple-600 text-center">Pricing Plans</h2>
      <div className="flex flex-col lg:flex-row lg:flex-nowrap gap-6 w-full lg:w-[70%] justify-center ">
        {pricingPlans.map((plan, index) => (
          <PricingCard
            key={index}
            index={index}
            plan={plan}
            isOpen={openIndex === index}
            onToggle={() =>
              setOpenIndex(openIndex === index ? null : index)
            }
          />
        ))}
      </div>
    </section>
  );
}
