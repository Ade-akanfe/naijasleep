"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import HomeHeader from "../homepage/header";
import {
  MdArrowDownward,
  MdCalendarMonth,
  MdVerified,
  MdHealthAndSafety,
  MdNightlightRound,
  MdAutoGraph,
} from "react-icons/md";

const highlights = [
  {
    icon: <MdVerified className="text-emerald-400 text-lg" />,
    text: "Board-Certified Sleep Medicine",
  },
  {
    icon: <MdHealthAndSafety className="text-emerald-400 text-lg" />,
    text: "At-Home Sleep Studies Delivered",
  },
  {
    icon: <MdNightlightRound className="text-emerald-400 text-lg" />,
    text: "Comprehensive Disorder Care",
  },
  {
    icon: <MdAutoGraph className="text-emerald-400 text-lg" />,
    text: "Personalized Virtual Outcomes",
  },
];

const stats = [
  { value: "12+", label: "Specialized Services" },
  { value: "100%", label: "Individualized Care" },
  { value: "100%", label: "Virtual Telehealth" },
  { value: "Gold", label: "Standard Home Testing" },
];

const ServiceLandingPage = () => {
  const scrollToServices = () => {
    const el = document.getElementById("services-list");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="w-full bg-white flex flex-col">
      {/* Header */}
      <div className="w-full bg-gray-50 border-b border-gray-100">
        <HomeHeader />
      </div>

      {/* Hero Section */}
      <section className="relative w-full overflow-hidden bg-gradient-to-b from-emerald-950 via-emerald-900 to-teal-950 py-20 md:py-28 px-4 sm:px-6 lg:px-8 text-white">
        {/* Background glow decorations */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-emerald-600/25 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-[30rem] h-[30rem] bg-teal-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[20rem] bg-emerald-700/10 rounded-full blur-3xl pointer-events-none" />

        {/* Subtle dot pattern */}
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-emerald-500/20 text-emerald-200 border border-emerald-400/30 text-xs sm:text-sm font-semibold mb-6 tracking-wider uppercase backdrop-blur-sm"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Sleep Medicine &amp; Clinical Care
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-5xl md:text-6xl font-black text-white mb-6 tracking-tight leading-tight max-w-4xl"
          >
            Specialized Care for{" "}
            <span className="bg-gradient-to-r from-emerald-300 via-teal-200 to-emerald-100 bg-clip-text text-transparent">
              Restful, Restorative Sleep
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-emerald-100/90 text-base sm:text-lg md:text-xl max-w-2xl leading-relaxed mb-8"
          >
            Better sleep empowers your health, energy, and mind. Led by
            board-certified specialists, we deliver cutting-edge at-home diagnostic
            testing and 100% virtual consultations tailored to your life.
          </motion.p>

          {/* Feature Highlights Pills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-10 max-w-3xl"
          >
            {highlights.map((h, i) => (
              <div
                key={i}
                className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-emerald-100 text-xs sm:text-sm font-medium backdrop-blur-md shadow-sm"
              >
                {h.icon}
                <span>{h.text}</span>
              </div>
            ))}
          </motion.div>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <button
              onClick={scrollToServices}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-2xl transition-all duration-200 shadow-lg shadow-emerald-500/25 hover:shadow-emerald-400/35 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
            >
              <span>Explore All Services</span>
              <MdArrowDownward className="w-5 h-5 animate-bounce" />
            </button>

            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-2xl border border-white/20 transition-all duration-200 backdrop-blur-sm hover:-translate-y-0.5"
            >
              <MdCalendarMonth className="w-5 h-5 text-emerald-300" />
              <span>Book a Consultation</span>
            </Link>
          </motion.div>

          {/* Stats Bar */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-14 pt-10 border-t border-emerald-800/60 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 w-full max-w-3xl"
          >
            {stats.map((stat, idx) => (
              <div key={idx} className="flex flex-col items-center text-center">
                <span className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                  {stat.value}
                </span>
                <span className="text-xs sm:text-sm text-emerald-200/80 font-medium mt-1">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ServiceLandingPage;
