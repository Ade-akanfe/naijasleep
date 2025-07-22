"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const pricingPlans = [
  {
    title: "Consultation",
    description:
      "Perfect for everyone, this plan eases you into our programs. Choose this for a gentle introduction to your sleep and wellness journey.",
    price: "$99",
    button: "Get Started",
  },
  {
    title: "Sleep Study",
    description:
      "Polysomnography. Ideal for those with sleep disorders background. Choose this to take your sleep wellness to the next level.",
    price: "$199",
    button: "Get Started",
  },
  {
    title: "Bundle",
    description:
      "Tailored for serious sleep disorders and wellness enthusiasts, this plan optimizes your journey with our expert and precise progress tracking.",
    price: "$249.99",
    button: "Get Started",
  },
];

export default function PricingSection() {
  return (
    <section className="bg-purple-50 py-20 px-6 sm:px-10">
      <div className="max-w-5xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-purple-700 mb-4"
        >
          Simple Pricing
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-lg text-gray-600 max-w-xl mx-auto mb-10"
        >
          Minimal investment, Maximum results. <br />
          At <span className="font-semibold text-purple-700">SWITEXAS</span>, we
          believe in making everything affordable. <br />
          Enjoy high-value experiences at incredibly competitive prices.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: false }}
              whileHover={{ scale: 1.05 }}
              className="bg-white shadow-lg rounded-xl p-8 text-left hover:shadow-2xl transition duration-300"
            >
              <h3 className="text-2xl font-semibold text-purple-700 mb-4">
                {plan.title}
              </h3>
              <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                {plan.description}
              </p>
              <div className="text-3xl font-bold text-gray-800 mb-2">
                {plan.price}
              </div>
              <p className="text-xs text-gray-500 mb-6">one-time fee</p>
              <button className="inline-flex items-center gap-2 px-4 py-2 bg-purple-700 text-white text-sm rounded-md hover:bg-purple-800 transition">
                {plan.button} <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <p className="text-xl font-semibold text-purple-700 mb-4">
            What are you waiting for?
          </p>
          <button className="px-6 py-3 bg-purple-700 text-white rounded-lg text-sm hover:bg-purple-800 transition">
            Book an Appointment with Us Today!
          </button>
        </motion.div>
      </div>
    </section>
  );
}
