"use client";

import React, { useRef } from "react";
import { useInView, motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronDown, ChevronUp } from "lucide-react";

type PricingPlan = {
  title: string;
  description: string;
  price: string;
  button: string;
  details: string[];
};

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

  React.useEffect(() => {
    if (isOpen && !inView) {
      onToggle();
    }
  }, [inView, isOpen, onToggle]);

  return (
    <div
      ref={ref}
      tabIndex={0}
      role="region"
      aria-labelledby={`plan-title-${index}`}
      aria-expanded={isOpen}
      className="w-full flex-shrink-0 rounded-[1.75rem] border border-emerald-100 bg-white p-6 shadow-[0_24px_60px_-38px_rgba(16,185,129,0.7)] focus:outline-none focus:ring-2 focus:ring-emerald-500 lg:w-[30%]"
    >
      <div className="mb-4 inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
        Care package
      </div>
      <h3 id={`plan-title-${index}`} className="mb-2 text-xl font-semibold text-emerald-800">
        {plan.title}
      </h3>
      <p className="mb-4 text-sm leading-relaxed text-slate-600">{plan.description}</p>
      <div className="mb-1 text-3xl font-black text-slate-900">{plan.price}</div>
      <p className="mb-5 text-xs uppercase tracking-[0.12em] text-slate-500">one-time fee</p>
      <button
        className="mb-3 flex items-center gap-1 text-sm font-semibold text-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
        aria-controls={`plan-details-${index}`}
        aria-expanded={isOpen}
        onClick={onToggle}
      >
        {isOpen ? "Hide Details" : "View More"}
        {isOpen ? (
          <ChevronUp className="h-4 w-4" aria-hidden="true" />
        ) : (
          <ChevronDown className="h-4 w-4" aria-hidden="true" />
        )}
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.ul
            id={`plan-details-${index}`}
            className="list-inside list-disc space-y-2 text-sm leading-relaxed text-slate-700"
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
        className="mt-5 w-full rounded-full bg-gradient-to-r from-emerald-600 to-green-500 px-4 py-3 text-sm font-semibold text-white transition hover:brightness-105 focus:outline-none focus:ring-2 focus:ring-emerald-500"
        aria-label={`Book ${plan.title}`}
      >
        {plan.button} <ArrowRight className="ml-1 inline h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}

export default PricingCard;
