"use client";

import React from "react";
import {
  FaLungs,
  FaBed,
  FaBrain,
  FaHeartbeat,
  FaWalking,
  FaTeeth,
  FaUtensils,
  FaUserSecret,
  FaSkull,
  FaMicroscope,
  FaCog,
} from "react-icons/fa";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

export const services = [
  {
    title: "Sleep Apnea",
    slug: "sleep-apnea",
    description:
      "Breathing interruptions during sleep that may cause fatigue and serious health risks.",
    icon: <FaLungs className="text-emerald-700 text-3xl mb-2" />,
  },
  {
    title: "Insomnia",
    slug: "insomnia",
    description:
      "Difficulty falling or staying asleep, affecting mood and health.",
    icon: <FaBed className="text-emerald-700 text-3xl mb-2" />,
  },
  {
    title: "Narcolepsy",
    slug: "narcolepsy",
    description:
      "A neurological disorder causing excessive daytime sleepiness and sudden sleep attacks.",
    icon: <FaBrain className="text-emerald-700 text-3xl mb-2" />,
  },
  {
    title: "Snoring",
    slug: "snoring",
    description:
      "Often a sign of obstructed airflow, sometimes indicating a more serious sleep disorder.",
    icon: <FaHeartbeat className="text-emerald-700 text-3xl mb-2" />,
  },
  {
    title: "Restless Leg Syndrome",
    slug: "restless-leg-syndrome",
    description:
      "An uncontrollable urge to move the legs, typically in the evening or during rest.",
    icon: <FaWalking className="text-emerald-700 text-3xl mb-2" />,
  },
  {
    title: "Hypersomnia",
    slug: "hypersomnia",
    description:
      "Excessive daytime sleepiness despite adequate or prolonged nighttime sleep.",
    icon: <FaBed className="text-emerald-700 text-3xl mb-2" />,
  },
  {
    title: "Bruxism",
    slug: "bruxism",
    description:
      "Involuntary grinding or clenching of the teeth during sleep, which can damage teeth and jaw.",
    icon: <FaTeeth className="text-emerald-700 text-3xl mb-2" />,
  },
  {
    title: "Sleep Eating",
    slug: "sleep-eating",
    description:
      "Eating while asleep without memory of it, often part of a larger sleep disorder.",
    icon: <FaUtensils className="text-emerald-700 text-3xl mb-2" />,
  },
  {
    title: "Somnambulism",
    slug: "somnambulism",
    description:
      "Also known as sleepwalking, involves walking or performing complex behaviors while asleep.",
    icon: <FaUserSecret className="text-emerald-700 text-3xl mb-2" />,
  },
  {
    title: "Night Terrors",
    slug: "night-terrors",
    description:
      "Episodes of screaming, intense fear, and flailing while still asleep, mostly in children.",
    icon: <FaSkull className="text-emerald-700 text-3xl mb-2" />,
  },
  {
    title: "Sleep Study",
    slug: "sleep-study",
    description:
      "A diagnostic test conducted overnight to monitor sleep patterns and detect disorders.",
    icon: <FaMicroscope className="text-emerald-700 text-3xl mb-2" />,
  },
  {
    title: "CPAP",
    slug: "cpap",
    description:
      "Continuous Positive Airway Pressure therapy used to treat obstructive sleep apnea.",
    icon: <FaCog className="text-emerald-700 text-3xl mb-2" />,
  },
];

const ServiceSectionHelper = () => {
  const router = useRouter();

  return (
    <section id="services-list" className="py-20 px-4 bg-emerald-50 w-full flex flex-col items-center scroll-mt-6">
      <div className="w-full lg:w-[90%] max-w-7xl mx-auto text-center px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-emerald-800">
          Our Services
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto mb-12 text-base md:text-lg">
          We diagnose and treat a wide range of sleep disorders using the latest
          technology and compassionate care.
        </p>

        <motion.div
          key="grid"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 place-items-center w-full mb-10"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05, ease: "easeOut" }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="relative group bg-white p-8 rounded-3xl border border-emerald-50/50 transition-all duration-300 w-full max-w-sm cursor-pointer overflow-hidden flex flex-col justify-between"
              onClick={() => router.push(`/services/${service.slug}`)}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl" />
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="mb-5 p-4 rounded-full bg-emerald-50 text-emerald-600  transition-colors duration-300">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-emerald-700 transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed line-clamp-3">
                  {service.description}
                </p>
              </div>
              <div className="relative z-10 mt-6 pt-4 border-t border-slate-100 flex justify-center w-full">
                <span className="text-sm font-semibold text-emerald-600 group-hover:text-emerald-800 flex items-center gap-2">
                  View Details <span className="text-lg group-hover:translate-x-1 transition-transform">→</span>
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ServiceSectionHelper;
