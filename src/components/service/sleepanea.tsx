"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2, Activity, Microscope, Stethoscope, ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

const SleepApneaSection = () => {
  const router = useRouter();
  return (
    <div className="w-full px-4 sm:px-0">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <button onClick={() => router.back()} className="flex items-center text-emerald-600 hover:text-emerald-800">
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Services
        </button>
      </div>
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-[2rem] bg-emerald-900 text-white shadow-2xl mx-auto max-w-7xl mb-16">
        <div className="absolute inset-0 z-0 opacity-20">
          <Image
            src="/images/sleepapnea.jpeg"
            alt="Sleep Apnea Background"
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
              Condition Details
            </span>
            <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
              Sleep Apnea
            </h1>
            <p className="text-lg md:text-xl text-emerald-50 leading-relaxed opacity-90">
              Sleep apnea is a common condition characterized by the repetitive obstruction of airflow into your lungs during sleep, causing repeated pauses in breathing and resulting in serious health risks if untreated.
            </p>
            <p className="mt-4 text-emerald-100 opacity-80 leading-relaxed">
              Over 18 million Americans are estimated to suffer from this condition, typically due to blockage at the soft palate level, though obstruction may occur at other points along the throat.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden md:block relative h-[400px] w-full rounded-2xl overflow-hidden border-4 border-white/10 shadow-2xl"
          >
            <Image
              src="/images/sleepapnea.jpeg"
              alt="Sleep Apnea"
              fill
              className="object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Content Grid */}
      <section className="max-w-[90%] lg:max-w-7xl mx-auto mb-14">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Symptoms */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl p-5 md:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100"
          >
            <div className="w-12 h-12 bg-rose-50 text-rose-500 rounded-xl flex items-center justify-center mb-6">
              <Activity className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-6">How Do I Know If I Have Sleep Apnea?</h2>
            <ul className="space-y-4">
              {[
                "Loud snoring",
                "Choking or gasping during sleep",
                "Breathing pauses during sleep",
                "Morning grogginess and dry mouth",
                "Daytime fatigue, sleepiness, and irritability",
                "Night sweats, memory issues, depression",
              ].map((symptom, idx) => (
                <li key={idx} className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 mr-3 shrink-0 mt-0.5" />
                  <span className="text-slate-600 leading-relaxed">{symptom}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Causes & Risks */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-3xl p-5 md:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100"
          >
            <div className="w-12 h-12 bg-amber-50 text-amber-500 rounded-xl flex items-center justify-center mb-6">
              <Activity className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-6">How Do You Get Sleep Apnea?</h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              During sleep, relaxed throat muscles or excess tissue can block the airway. Oxygen levels drop and the brain triggers frequent arousals to restore breathing—sometimes hundreds of times per night. This can lead to:
            </p>
            <ul className="space-y-4">
              {[
                "High blood pressure",
                "Heart attack or irregular heartbeat",
                "Congestive heart failure",
                "Type 2 diabetes",
                "Stroke",
              ].map((risk, idx) => (
                <li key={idx} className="flex items-start">
                  <div className="w-2 h-2 rounded-full bg-amber-500 mr-4 shrink-0 mt-2" />
                  <span className="text-slate-600 font-medium">{risk}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Diagnostics and Treatment */}
      <section className="max-w-[90%] lg:max-w-7xl mx-auto mb-14 grid md:grid-cols-2 gap-8">
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-emerald-50/50 rounded-3xl p-5 md:p-8 border border-emerald-100/50 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Microscope className="w-32 h-32 text-emerald-600" />
            </div>
            <div className="relative z-10">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-6">
                <Microscope className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-emerald-900 mb-4">What Test Diagnoses Sleep Apnea?</h2>
              <p className="text-emerald-800/80 leading-relaxed text-lg">
                Diagnosis requires an overnight sleep study in our lab or a take-home test. Sensors monitor brain waves, oxygen levels, heart rate, and breathing. Results are reviewed by our board-certified sleep specialists.
              </p>
            </div>
        </motion.div>

        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-blue-50/50 rounded-3xl p-5 md:p-8 border border-blue-100/50 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Stethoscope className="w-32 h-32 text-blue-600" />
            </div>
            <div className="relative z-10">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6">
                <Stethoscope className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-blue-900 mb-6">How Do You Treat Sleep Apnea?</h2>
              <p className="text-blue-800/80 leading-relaxed mb-6">
                We tailor treatments to each patient. Modalities include:
              </p>
              <div className="grid gap-4">
                {[
                  { title: "CPAP Therapy", desc: "Gently pressurized air keeps airways open via a mask." },
                  { title: "Weight Loss", desc: "Guided coaching can make a meaningful difference." },
                  { title: "Positioning", desc: "Side-sleeping can reduce or eliminate symptoms." },
                  { title: "Dental Devices", desc: "Useful in mild to moderate cases." },
                  { title: "Surgery", desc: "Sometimes necessary in severe obstruction cases." },
                ].map((item, idx) => (
                  <div key={idx} className="flex flex-col bg-white/60 p-4 rounded-xl">
                    <span className="font-bold text-blue-900">{item.title}</span>
                    <span className="text-blue-800/80 text-sm mt-1">{item.desc}</span>
                  </div>
                ))}
              </div>
            </div>
        </motion.div>
      </section>

    </div>
  );
};

export default SleepApneaSection;
