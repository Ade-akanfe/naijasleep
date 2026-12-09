"use client";

import { motion, useInView, easeOut } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  UserCheck, 
  HeartPulse, 
  Award,
  CheckCircle2
} from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: easeOut },
};

const pillars = [
  {
    icon: UserCheck,
    title: "Team of Experts",
    description:
      "Board-certified specialists and sleep therapists assess the root causes of snoring, insomnia, apnea, and fatigue with precision.",
  },
  {
    icon: Sparkles,
    title: "Tailored Care Plans",
    description:
      "Customized clinical and lifestyle regimens designed to fit your unique schedule, body, and long-term vitality.",
  },
  {
    icon: ShieldCheck,
    title: "Experienced & Compassionate Staff",
    description:
      "Dedicated support from initial assessment through complete recovery, giving you trusted guidance at every step.",
  },
];

const stats = [
  { value: "1:1", label: "Personalized Care", detail: "Dedicated treatment plans" },
  { value: "12+", label: "Sleep Programs", detail: "Comprehensive clinical areas" },
  { value: "100%", label: "Whole-Person Focus", detail: "Mind, body & lifestyle" },
];

export default function AboutSection() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { margin: "-80px", once: true });

  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToServices = () => {
    const el = document.getElementById("services");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section 
      id="about" 
      ref={containerRef}
      className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-emerald-50/40 to-white py-20 lg:py-28"
    >
      {/* Decorative background glow */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-emerald-300/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-96 w-96 rounded-full bg-lime-200/25 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-10">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-800 backdrop-blur-sm"
          >
            <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
            About Center for Sleep and Wellness
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl"
          >
            Why Choose <span className="bg-gradient-to-r from-emerald-700 via-emerald-600 to-teal-600 bg-clip-text text-transparent">Center for Sleep and Wellness</span>?
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg"
          >
            We bring together clinical expertise, medical compassion, and practical wellness guidance 
            to help you feel calmer, sleep more deeply, and wake up with energized focus every day.
          </motion.p>
        </div>

        {/* Main Grid: Visuals on Left, Value Pillars on Right */}
        <div className="mt-16 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          
          {/* Left Column: Image with Floating Badges */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, x: -30 }}
            animate={isInView ? { opacity: 1, scale: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="relative lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Background Accent Frame */}
              <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-tr from-emerald-500/20 via-teal-400/10 to-emerald-600/20 blur-xl" />
              
              <div className="relative overflow-hidden rounded-[2rem] border border-emerald-100/80 bg-white shadow-[0_25px_60px_-20px_rgba(5,150,105,0.25)]">
                <Image
                  src="/images/doctor-1.jpg"
                  alt="Center for Sleep and Wellness Medical Director and Sleep Specialist"
                  width={700}
                  height={850}
                  priority
                  className="h-[420px] w-full object-cover object-top sm:h-[480px] lg:h-[500px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />

                {/* Bottom Overlay Info on Image */}
                <div className="absolute bottom-5 left-5 right-5 rounded-xl border border-white/20 bg-white/15 p-4 text-white backdrop-blur-md">
                  <div className="flex items-center gap-2 text-emerald-300">
                    <HeartPulse className="h-5 w-5 text-emerald-400" />
                    <span className="text-xs font-bold uppercase tracking-wider">Clinical Excellence</span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-white">
                    Evidence-Based Sleep Diagnostics & Lifestyle Medicine
                  </p>
                </div>
              </div>

              {/* Top Floating Badge */}
              <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="absolute -top-4 -right-3 sm:-right-5 rounded-2xl border border-emerald-100 bg-white/95 p-3.5 shadow-xl backdrop-blur-md"
              >
                <div className="flex items-center gap-2.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                    <Award className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-500 uppercase">Accredited</div>
                    <div className="text-sm font-bold text-slate-900">Sleep Clinic</div>
                  </div>
                </div>
              </motion.div>

              {/* Floating Bottom Left Badge */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.6 }}
                aria-hidden="true"
                className="absolute -bottom-5 -left-3 sm:-left-5 hidden sm:flex items-center gap-2 rounded-2xl border border-emerald-100 bg-white/95 px-4 py-3 shadow-xl backdrop-blur-md"
              >
                <div className="flex h-3 w-3 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-bold text-slate-800">
                  Accepting New Consultations
                </span>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Column: Key Pillars & Action */}
          <div className="space-y-6 lg:col-span-7">
            {/* 3 Pillar Cards */}
            <div className="space-y-4">
              {pillars.map((pillar, idx) => {
                const IconComponent = pillar.icon;
                return (
                  <motion.div
                    key={pillar.title}
                    initial={{ opacity: 0, x: 30 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.2 + idx * 0.1 }}
                    className="group rounded-2xl border border-emerald-100/80 bg-white/80 p-5 shadow-sm transition-all duration-300 hover:border-emerald-300 hover:bg-white hover:shadow-md backdrop-blur-sm"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 transition-colors duration-300 group-hover:bg-emerald-600 group-hover:text-white">
                        <IconComponent className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-800 transition-colors">
                          {pillar.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-slate-600">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Quick Stats Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.55 }}
              className="grid grid-cols-3 gap-3 pt-2"
            >
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-emerald-100 bg-emerald-50/50 p-4 text-center transition-all hover:bg-emerald-50 hover:shadow-sm"
                >
                  <div className="text-2xl font-black text-emerald-800 sm:text-3xl">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-xs font-bold text-slate-700 sm:text-sm">
                    {stat.label}
                  </div>
                  <div className="mt-0.5 hidden text-[11px] text-slate-500 sm:block">
                    {stat.detail}
                  </div>
                </div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.65 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <button
                onClick={scrollToContact}
                className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-600/25 transition-all duration-300 hover:bg-emerald-700 hover:shadow-emerald-700/35 hover:-translate-y-0.5"
              >
                Book a Consultation
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                onClick={scrollToServices}
                className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-6 py-3.5 text-sm font-semibold text-emerald-800 shadow-sm transition-all duration-300 hover:border-emerald-300 hover:bg-emerald-50"
              >
                View Services
              </button>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}

