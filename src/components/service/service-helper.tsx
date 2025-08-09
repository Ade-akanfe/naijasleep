"use client";

import React, { useEffect, useState } from "react";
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
import { motion, AnimatePresence } from "framer-motion";

// Import Sections
import SleepApneaSection from "./sleepanea";
import SnoringSection from "./snoringSection";
import RestlessLegSection from "./restlessleg";
import NarcolepsySection from "./narcolepsySection";
import HypersomniaSection from "./HypersomniaSection";
import InsomniaSection from "./InsomniaSection";
import BruxismSection from "./BruxismSection";
import SleepEatingSection from "./SleepEatingSection";
import SomnambulismSection from "./SomnambulismSection";
import NightTerrorsSection from "./NightTerrorsSection";
import SleepStudySection from "./SleepStudySection";
import CPAPSection from "./CPAPSection";
import { useRouter, useSearchParams } from "next/navigation";

const services = [
  {
    title: "Sleep Apnea",
    description:
      "Breathing interruptions during sleep that may cause fatigue and serious health risks.",
    icon: <FaLungs className="text-purple-700 text-3xl mb-2" />,
    component: <SleepApneaSection />,
  },
  {
    title: "Insomnia",
    description:
      "Difficulty falling or staying asleep, affecting mood and health.",
    icon: <FaBed className="text-purple-700 text-3xl mb-2" />,
    component: <InsomniaSection />,
  },
  {
    title: "Narcolepsy",
    description:
      "A neurological disorder causing excessive daytime sleepiness and sudden sleep attacks.",
    icon: <FaBrain className="text-purple-700 text-3xl mb-2" />,
    component: <NarcolepsySection />,
  },
  {
    title: "Snoring",
    description:
      "Often a sign of obstructed airflow, sometimes indicating a more serious sleep disorder.",
    icon: <FaHeartbeat className="text-purple-700 text-3xl mb-2" />,
    component: <SnoringSection />,
  },
  {
    title: "Restless Leg Syndrome",
    description:
      "An uncontrollable urge to move the legs, typically in the evening or during rest.",
    icon: <FaWalking className="text-purple-700 text-3xl mb-2" />,
    component: <RestlessLegSection />,
  },
  {
    title: "Hypersomnia",
    description:
      "Excessive daytime sleepiness despite adequate or prolonged nighttime sleep.",
    icon: <FaBed className="text-purple-700 text-3xl mb-2" />,
    component: <HypersomniaSection />,
  },
  {
    title: "Bruxism",
    description:
      "Involuntary grinding or clenching of the teeth during sleep, which can damage teeth and jaw.",
    icon: <FaTeeth className="text-purple-700 text-3xl mb-2" />,
    component: <BruxismSection />,
  },
  {
    title: "Sleep Eating",
    description:
      "Eating while asleep without memory of it, often part of a larger sleep disorder.",
    icon: <FaUtensils className="text-purple-700 text-3xl mb-2" />,
    component: <SleepEatingSection />,
  },
  {
    title: "Somnambulism",
    description:
      "Also known as sleepwalking, involves walking or performing complex behaviors while asleep.",
    icon: <FaUserSecret className="text-purple-700 text-3xl mb-2" />,
    component: <SomnambulismSection />,
  },
  {
    title: "Night Terrors",
    description:
      "Episodes of screaming, intense fear, and flailing while still asleep, mostly in children.",
    icon: <FaSkull className="text-purple-700 text-3xl mb-2" />,
    component: <NightTerrorsSection />,
  },
  {
    title: "Sleep Study",
    description:
      "A diagnostic test conducted overnight to monitor sleep patterns and detect disorders.",
    icon: <FaMicroscope className="text-purple-700 text-3xl mb-2" />,
    component: <SleepStudySection />,
  },
  {
    title: "CPAP",
    description:
      "Continuous Positive Airway Pressure therapy used to treat obstructive sleep apnea.",
    icon: <FaCog className="text-purple-700 text-3xl mb-2" />,
    component: <CPAPSection />,
  },
];

const ServiceSectionHelper = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const searchParams = useSearchParams();
  const title = searchParams.get("title");
  const router = useRouter();

  useEffect(() => {
    if (title) {
      const index = services.findIndex((el) => el.title == title);

      if (index && index !== -1) {
        setActiveIndex(index);
      }
    }
  }, [title]);

  const BacktoService = () => {
    setActiveIndex(null);
    // window.location.href = "/services";
    // clear search param

    router.replace("/services", { scroll: false });
  };

  return (
    <section className="py-20 px-4 bg-purple-50 w-full flex flex-col items-center">
      <div className="w-full lg:w-[90%] max-w-7xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-purple-800">
          Our Services
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto mb-12 text-base md:text-lg">
          We diagnose and treat a wide range of sleep disorders using the latest
          technology and compassionate care.
        </p>

        <AnimatePresence mode="wait">
          {activeIndex === null ? (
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
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition duration-300 w-full max-w-xs cursor-pointer"
                  onClick={() => setActiveIndex(index)}
                >
                  <div className="flex flex-col items-center text-center">
                    {service.icon}
                    <h3 className="text-lg font-semibold text-gray-800 mt-3">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 mt-2 text-sm">
                      {service.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="detail"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.6 }}
              className="w-full mt-12"
            >
              <button
                onClick={BacktoService}
                className="mb-6 px-6 py-2 bg-purple-700 text-white rounded-lg hover:bg-purple-800 transition"
              >
                ← Back to Services
              </button>
              {services[activeIndex].component}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default ServiceSectionHelper;
