"use client";

import { useRef, useState } from "react";
import { useInView } from "framer-motion";
import { ArrowRight, ChevronDown, ChevronUp } from "lucide-react";

const pricingPlans = [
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
      "\u003cb\u003eIn-Lab Sleep Study (Polysomnography):\u003c/b\u003e Conducted overnight at a sleep center or hospital. Monitors brain waves, heart rate, breathing, oxygen levels, eye and leg movements using multiple sensors. Supervised by a sleep technologist. Ideal for complex or severe sleep disorders.",
      "\u003cb\u003eHome Sleep Study (HST):\u003c/b\u003e Performed at home using a portable device. Measures breathing patterns, oxygen levels, heart rate, and airflow. Less comprehensive but suitable for moderate to severe obstructive sleep apnea.",
    ],
  },
  {
    title: "Wellness Coaching",
    description:
      "Wellness coaching is a personalized, goal-oriented process that supports individuals in making sustainable lifestyle changes.",
    price: "$129",
    button: "Get Started",
    details: [
      "\u003cb\u003eDiet/Nutrition Coaching:\u003c/b\u003e Guidance on balanced meals, meal planning, portion control, and support for specific goals like blood sugar control or plant-based eating.",
      "\u003cb\u003eExercise Coaching:\u003c/b\u003e Tailored physical activity plans focused on safety, consistency, and progression. Includes strength, cardio, flexibility, and mobility training.",
      "\u003cb\u003eSupervised Weight Loss:\u003c/b\u003e Structured programs combining diet, exercise, and behavioral changes. Regular monitoring (e.g., weight, BMI) with possible collaboration with healthcare providers.",
    ],
  },
];

export default function PricingCards() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const refs = pricingPlans.map(() => useRef<HTMLDivElement>(null));

  const inViews = refs.map((ref) => useInView(ref, { once: false }));

  // Collapse all if none are in view
  if (openIndex !== null && !inViews[openIndex]) {
    setOpenIndex(null);
  }

  return (
    <section className="bg-purple-50 py-16 px-4 overflow-x-auto flex justify-center items-center">
      <div className="flex flex-nowrap gap-6 w-[70%]  ">
        {pricingPlans.map((plan, index) => (
          <div
            key={index}
            ref={refs[index]}
            className="bg-white rounded-xl shadow-md w-[30%] p-6 flex-shrink-0"
          >
            <h3 className="text-xl font-semibold text-purple-700 mb-2">
              {plan.title}
            </h3>
            <p className="text-sm text-gray-600 mb-2 leading-snug">
              {plan.description}
            </p>
            <div className="text-2xl font-bold text-gray-900 mb-1">
              {plan.price}
            </div>
            <p className="text-xs text-gray-500 mb-4">one-time fee</p>
            <button
              className="text-purple-600 flex items-center gap-1 text-sm mb-2"
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            >
              {openIndex === index ? "Hide Details" : "View More"}
              {openIndex === index ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>
            {openIndex === index && (
              <ul className="text-sm text-gray-700 list-disc list-inside space-y-1">
                {plan.details.map((point, idx) => (
                  <li
                    key={idx}
                    dangerouslySetInnerHTML={{ __html: point }}
                  ></li>
                ))}
              </ul>
            )}
            <button className="mt-4 w-full bg-purple-700 text-white text-sm py-2 px-4 rounded-md hover:bg-purple-800 transition">
              {plan.button} <ArrowRight className="inline w-4 h-4 ml-1" />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
