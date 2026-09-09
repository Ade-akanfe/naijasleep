"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2, Activity, ShieldAlert, Settings, PhoneCall, ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
const CPAPSection = () => {
  const router = useRouter()
  return (
    <div className="w-full px-4 sm:px-0">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 py-4 relative z-10">
        <button onClick={() => router.back()} className="flex items-center text-emerald-600 hover:text-emerald-800">
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Services
        </button>
      </div>
      {/* Hero Section */}
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-[2rem] bg-emerald-900 text-white shadow-2xl mx-auto max-w-[90%] lg:max-w-7xl mb-16">
        <div className="absolute inset-0 z-0 opacity-20">
          <Image
            src="/images/cpaptherapy.jpg"
            alt="CPAP Therapy Background"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-900 via-emerald-900/90 to-transparent" />
        </div>

        <div className="relative z-10 grid md:grid-cols-2 gap-12 p-8 md:p-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-emerald-500/20 text-emerald-100 border border-emerald-500/30 text-sm font-semibold mb-4 tracking-wide uppercase">
              Treatment
            </span>
            <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
              CPAP Therapy
            </h1>
            <p className="text-lg md:text-xl text-emerald-50 leading-relaxed opacity-90 mb-4">
              Continuous positive airway pressure (CPAP) therapy is an effective solution that helps patients with sleep apnea achieve quality sleep.
            </p>
            <p className="text-emerald-100 opacity-80 leading-relaxed">
              By delivering a pressurized supply of oxygen throughout the night, routine use can minimize daytime symptoms such as early morning headaches, excessive daytime fatigue, poor concentration, depression, and irritability.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden md:block relative h-[400px] w-full rounded-2xl overflow-hidden border-4 border-white/10 shadow-2xl"
          >
            <Image
              src="/images/cpaptherapy.jpg"
              alt="CPAP Therapy"
              fill
              className="object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Content Grid */}
      <section className="max-w-[90%] lg:max-w-7xl mx-auto mb-14">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* CPAP Need Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 flex flex-col"
          >
            <div className="w-12 h-12 bg-rose-50 text-rose-500 rounded-xl flex items-center justify-center mb-6">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <h2 className="text-xl font-bold text-slate-800 mb-4">How Do I Know If I Need CPAP?</h2>
            <p className="text-slate-600 leading-relaxed mb-6 text-sm">
              We offer a comprehensive approach to the treatment and care of patients with sleep apnea. One of the most effective ways to determine if you have sleep apnea is by participating in a sleep study.
            </p>
            <div className="mt-auto">
              <p className="text-slate-800 font-semibold mb-3">The study measures:</p>
              <ul className="space-y-2">
                {[
                  "Heart rate & Eye movements",
                  "Breathing patterns & Brain waves",
                  "Oxygen levels",
                  "Apnea-hypopnea index",
                  "Leg movements",
                ].map((symptom, idx) => (
                  <li key={idx} className="flex items-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-rose-500 mr-3 shrink-0" />
                    <span className="text-slate-600 text-sm">{symptom}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* CPAP Fitting Process */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 flex flex-col"
          >
            <div className="w-12 h-12 bg-emerald-50 text-emerald-500 rounded-xl flex items-center justify-center mb-6">
              <Settings className="w-6 h-6" />
            </div>
            <h2 className="text-xl font-bold text-slate-800 mb-4">How Does CPAP Fitting Work?</h2>
            <p className="text-slate-600 leading-relaxed mb-6 text-sm">
              After diagnosis, your journey to better sleep starts with a CPAP specialist who will guide you through the process of selecting and using your equipment.
            </p>
            <div className="mt-auto">
              <ul className="space-y-3 mb-6">
                {[
                  "Help you select the most comfortable mask design",
                  "Show you how the machine functions",
                  "Explain proper device usage",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 mr-3 shrink-0 mt-0.5" />
                    <span className="text-slate-600 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100">
                <p className="text-emerald-900 text-sm font-medium">Once trained and fitted, you can take your unit home the same day.</p>
              </div>
            </div>
          </motion.div>

          {/* Maintenance & Support */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-blue-50/50 rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-blue-100 flex flex-col"
          >
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6">
              <PhoneCall className="w-6 h-6" />
            </div>
            <h2 className="text-xl font-bold text-blue-900 mb-4">Maintenance & Support</h2>
            <p className="text-blue-800/80 leading-relaxed mb-6 text-sm">
              We make it easy to maintain and replace critical components of your device, no matter where you are. Our specialists will provide:
            </p>
            <div className="mt-auto">
              <ul className="space-y-3">
                {[
                  "Cleaning instructions for your device",
                  "Maintenance schedule for optimal function",
                  "Support for replacing parts as needed",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center">
                    <div className="w-2 h-2 rounded-full bg-blue-500 mr-3 shrink-0" />
                    <span className="text-blue-900 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex items-center p-4 bg-white/60 rounded-xl border border-blue-100">
                <PhoneCall className="w-5 h-5 text-blue-600 mr-3" />
                <span className="text-blue-900 text-sm font-medium">Always available by phone to assist you.</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default CPAPSection;
