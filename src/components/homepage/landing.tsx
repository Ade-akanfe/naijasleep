"use client";

import Image from "next/image";
import Link from "next/link";
import HomeHeader from "./header";
import { motion } from "framer-motion";
import {
  MdArrowForward,
  MdVideocam,
  MdCheckCircle,
  MdHealthAndSafety,
  MdCalendarMonth,
  MdQuiz,
} from "react-icons/md";
import { FaHeartbeat, FaShieldAlt } from "react-icons/fa";

const trustStats = [
  { value: "10,000+", label: "Sleep Assessments Completed" },
  { value: "100%", label: "Virtual Care (Zero Travel)" },
  { value: "36 States", label: "Nationwide Telehealth Access" },
  { value: "Expert Care", label: "Board-Certified Specialists" },
];

const highlights = [
  "No clinic queues or traffic",
  "Board-certified sleep specialists",
  "Personalized clinical sleep therapy",
  "Private & confidential video visits",
];

export default function LandingHomePage() {
  return (
    <div className="w-full bg-white flex flex-col">
      {/* Top Header */}
      <div className="w-full bg-gray-50 border-b border-gray-100">
        <HomeHeader />
      </div>

      {/* ── Main Hero ────────────────────────────────────────────── */}
      <section className="relative w-full overflow-hidden bg-gradient-to-b from-emerald-950 via-emerald-900 to-teal-950 py-16 sm:py-20 lg:py-28 px-4 sm:px-6 lg:px-10 text-white">
        {/* Ambient Glowing Orbs */}
        <div className="absolute -top-28 -left-28 w-[28rem] h-[28rem] bg-emerald-600/25 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-28 -right-28 w-[32rem] h-[32rem] bg-teal-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[45rem] h-[22rem] bg-emerald-700/10 rounded-full blur-3xl pointer-events-none" />

        {/* Subtle dot overlay */}
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">

            {/* ── Left Column: Value Proposition ── */}
            <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
              {/* Country & Category Badge */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-emerald-500/20 text-emerald-200 border border-emerald-400/30 text-xs sm:text-sm font-semibold mb-6 tracking-wide backdrop-blur-sm shadow-sm"
              >
                <span className="text-base">🇳🇬</span>
                <span>Nigeria&apos;s #1 Virtual Sleep &amp; Wellness Clinic</span>
              </motion.div>

              {/* Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-3xl sm:text-5xl lg:text-6xl font-black text-white mb-6 tracking-tight leading-[1.15]"
              >
                Wake Up Recharged.{" "}
                <span className="bg-gradient-to-r from-emerald-300 via-teal-200 to-emerald-100 bg-clip-text text-transparent">
                  Better Sleep for Nigeria.
                </span>
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-emerald-100/90 text-base sm:text-lg lg:text-xl leading-relaxed max-w-2xl mb-8"
              >
                Tired of chronic fatigue, loud snoring, or restless nights? Consult
                with board-certified sleep medicine specialists from the comfort of
                your home in <strong>Lagos, Abuja, Port Harcourt</strong>, or anywhere
                across Nigeria. <strong>100% online — no traffic, no waiting rooms.</strong>
              </motion.p>

              {/* Key Highlights Checkmarks */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-9 w-full max-w-xl"
              >
                {highlights.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 text-xs sm:text-sm text-emerald-100/90 font-medium"
                  >
                    <MdCheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </motion.div>

              {/* Primary Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto mb-10"
              >
                <Link
                  href="/bookings"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-black rounded-2xl transition-all duration-200 shadow-lg shadow-emerald-400/25 hover:-translate-y-0.5 text-base"
                >
                  <MdCalendarMonth className="w-5 h-5" />
                  <span>Book Virtual Appointment</span>
                  <MdArrowForward className="w-4 h-4" />
                </Link>

                <Link
                  href="/resources"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-2xl border border-white/20 transition-all duration-200 backdrop-blur-sm hover:-translate-y-0.5 text-sm sm:text-base"
                >
                  <MdQuiz className="w-5 h-5 text-emerald-300" />
                  <span>Free Sleep Quiz</span>
                </Link>
              </motion.div>
            </div>

            {/* ── Right Column: Interactive Visual Showcase ── */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="lg:col-span-5 relative flex justify-center"
            >
              <div className="relative w-full max-w-md">
                {/* Main Card */}
                <div className="relative rounded-3xl overflow-hidden border-2 border-white/20 bg-slate-900/60 shadow-2xl backdrop-blur-xl">
                  {/* Photo with gradient overlay */}
                  <div className="relative h-72 sm:h-96 w-full overflow-hidden">
                    <Image
                      src="/images/slide-1.jpg"
                      alt="Peaceful Restorative Sleep"
                      fill
                      priority
                      className="object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

                    {/* Live Online Badge */}
                    <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/80 backdrop-blur-md border border-white/15 text-xs font-semibold text-white">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      Virtual Video Clinics Daily
                    </div>

                    {/* Telehealth Pill */}
                    <div className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/90 text-slate-950 text-xs font-bold shadow-md">
                      <MdVideocam className="w-4 h-4" /> 100% Online
                    </div>
                  </div>

                  {/* Card Bottom Content */}
                  <div className="p-6 bg-slate-950/90 space-y-4">
                    <div className="flex items-center justify-between border-b border-white/10 pb-3">
                      <div>
                        <p className="text-xs text-emerald-300 font-bold uppercase tracking-wider">
                          Personalized Sleep Roadmap
                        </p>
                        <h3 className="text-lg font-bold text-white">
                          At-Home Sleep Testing &amp; Therapy
                        </h3>
                      </div>
                      <FaHeartbeat className="text-emerald-400 text-2xl" />
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div className="bg-white/5 rounded-xl p-3 border border-white/5">
                        <span className="text-slate-400 block mb-0.5">Coverage</span>
                        <span className="text-emerald-200 font-semibold flex items-center gap-1">
                          <MdCheckCircle className="text-emerald-400" /> All 36 States
                        </span>
                      </div>
                      <div className="bg-white/5 rounded-xl p-3 border border-white/5">
                        <span className="text-slate-400 block mb-0.5">Consultation</span>
                        <span className="text-emerald-200 font-semibold flex items-center gap-1">
                          <MdVideocam className="text-emerald-400" /> 100% Online
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Badge 1: Traffic Relief */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 shadow-xl border border-emerald-100 hidden sm:flex items-center gap-3 text-slate-800"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-700 text-xl font-bold">
                    ⚡️
                  </div>
                  <div>
                    <p className="text-xs font-bold text-emerald-800 uppercase tracking-wider">
                      Skip Lagos Traffic
                    </p>
                    <p className="text-sm font-bold text-slate-800">
                      Consult from home or office
                    </p>
                  </div>
                </motion.div>

                {/* Floating Badge 2: Certified Security */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.7 }}
                  className="absolute -top-6 -right-6 bg-slate-900/95 backdrop-blur-md rounded-2xl p-3.5 shadow-xl border border-emerald-500/30 hidden sm:flex items-center gap-2.5 text-white"
                >
                  <FaShieldAlt className="text-emerald-400 text-lg" />
                  <div>
                    <p className="text-[11px] font-bold text-emerald-300 uppercase tracking-wider">
                      Confidential &amp; Secure
                    </p>
                    <p className="text-xs font-semibold text-slate-200">
                      Encrypted Medical Video
                    </p>
                  </div>
                </motion.div>
              </div>
            </motion.div>

          </div>

          {/* ── Bottom Trust Metrics Bar ── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-16 grid w-full grid-cols-2 gap-3 border-t border-emerald-800/60 pt-8 md:grid-cols-4 md:gap-4"
          >
            {trustStats.map((stat, idx) => (
              <div
                key={idx}
                className="flex min-h-28 flex-col items-center justify-center rounded-2xl border border-emerald-300/15 bg-white/[0.06] px-3 py-4 text-center shadow-sm backdrop-blur-sm md:min-h-32"
              >
                <span className="text-xl font-black tracking-tight text-white sm:text-2xl lg:text-3xl">
                  {stat.value}
                </span>
                <span className="mt-2 max-w-40 text-xs font-medium leading-5 text-emerald-100/80 sm:text-sm">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
