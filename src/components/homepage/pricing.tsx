"use client";

import React, { useState, useRef } from "react";
import { useInView, motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronDown, ChevronUp } from "lucide-react";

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

function PricingCard({
  plan,
  isOpen,
  onToggle,
  index,
}: {
  plan: PricingPlan;
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: false });

  // Optional: close card if it leaves view
  React.useEffect(() => {
    if (isOpen && !inView) {
      onToggle(); // close if out of view
    }
  }, [inView, isOpen, onToggle]);

  return (
    <div
      ref={ref}
      tabIndex={0}
      role="region"
      aria-labelledby={`plan-title-${index}`}
      aria-expanded={isOpen}
      className="bg-white rounded-xl shadow-md w-[30%] p-6 flex-shrink-0 focus:outline-none focus:ring-2 focus:ring-purple-600"
    >
      <h3
        id={`plan-title-${index}`}
        className="text-xl font-semibold text-purple-700 mb-2"
      >
        {plan.title}
      </h3>
      <p className="text-sm text-gray-600 mb-2 leading-snug">{plan.description}</p>
      <div className="text-2xl font-bold text-gray-900 mb-1">{plan.price}</div>
      <p className="text-xs text-gray-500 mb-4">one-time fee</p>
      <button
        className="text-purple-600 flex items-center gap-1 text-sm mb-2 focus:outline-none focus:ring-2 focus:ring-purple-600"
        aria-controls={`plan-details-${index}`}
        aria-expanded={isOpen}
        onClick={onToggle}
      >
        {isOpen ? "Hide Details" : "View More"}
        {isOpen ? (
          <ChevronUp className="w-4 h-4" aria-hidden="true" />
        ) : (
          <ChevronDown className="w-4 h-4" aria-hidden="true" />
        )}
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.ul
            id={`plan-details-${index}`}
            className="text-sm text-gray-700 list-disc list-inside space-y-1"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            role="region"
            aria-live="polite"
          >
            {plan.details.map((point, idx) => (
              <li key={idx} dangerouslySetInnerHTML={{ __html: point }} />
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
      <button
        className="mt-4 w-full bg-purple-700 text-white text-sm py-2 px-4 rounded-md hover:bg-purple-800 transition focus:outline-none focus:ring-2 focus:ring-purple-600"
        aria-label={`Book ${plan.title}`}
      >
        {plan.button} <ArrowRight className="inline w-4 h-4 ml-1" aria-hidden="true" />
      </button>
    </div>
  );
}

export default function PricingCards() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      aria-label="Pricing Plans"
      className="bg-purple-50 py-16 px-4 overflow-x-auto flex justify-center items-center"
    >
      <div className="flex flex-nowrap gap-6 w-[70%]">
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
