"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2, Activity, ShieldAlert, Microscope, AlertCircle, ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

const NightTerrorsSection = () => {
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
            src="/images/blog-2.webp"
            alt="Night Terrors Background"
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
              Night Terrors
            </h1>
            <p className="text-lg md:text-xl text-emerald-50 leading-relaxed opacity-90 mb-4">
              Night terrors, also known as sleep terrors, are episodes of fear, flailing, and screaming while asleep.
            </p>
            <p className="text-emerald-100 opacity-80 leading-relaxed">
              A person who experiences a night terror might also have an elevated heart rate, sweat excessively, breathe heavily, sit up in bed, stare wide-eyed, or sleepwalk. It may be difficult to console the person experiencing the night terror, especially if they are a young child.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden md:block relative h-[400px] w-full rounded-2xl overflow-hidden border-4 border-white/10 shadow-2xl"
          >
            <Image
              src="/images/blog-2.webp"
              alt="Night Terrors"
              fill
              className="object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Content Grid */}
      <section className="max-w-[90%] lg:max-w-7xl mx-auto mb-14">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Causes */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl p-5 md:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100"
          >
            <div className="w-12 h-12 bg-amber-50 text-amber-500 rounded-xl flex items-center justify-center mb-6">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-6">What Causes Night Terrors?</h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              Night terrors are caused by an over-arousal of the central nervous system (CNS). It isn&apos;t always possible to pinpoint the reason for this over-arousal, but this disorder may sometimes occur in young children because the CNS is still maturing.
            </p>
            <p className="text-slate-600 font-semibold mb-4">They may be more likely to occur when:</p>
            <ul className="space-y-4">
              {[
                "A child is overtired",
                "Starting a new medication",
                "Sleeping in a new place",
                "Periods of stress or fatigue in adults",
              ].map((symptom, idx) => (
                <li key={idx} className="flex items-start">
                  <div className="w-2 h-2 rounded-full bg-amber-500 mr-4 shrink-0 mt-2" />
                  <span className="text-slate-600 leading-relaxed">{symptom}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Treatment */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-3xl p-5 md:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100"
          >
            <div className="w-12 h-12 bg-blue-50 text-blue-500 rounded-xl flex items-center justify-center mb-6">
              <Activity className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-6">Is Treatment Required?</h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              In most cases, treatment is unnecessary due to the relative infrequency of the episodes. If your child occasionally experiences night terrors, do not wake them, as this can cause confusion and agitation. Instead:
            </p>
            <div className="bg-slate-50 border border-slate-100 p-6 rounded-2xl relative overflow-hidden">
              <ul className="space-y-3 relative z-10">
                {[
                  "Supervise them until the episode passes",
                  "Ensure they don't injure themselves",
                  "Make the sleeping environment safe (safety gate, locked windows)",
                ].map((risk, idx) => (
                  <li key={idx} className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-blue-500 mr-3 shrink-0" />
                    <span className="text-slate-700 font-medium">{risk}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Severe Cases Treatment */}
      <section className="max-w-[90%] lg:max-w-7xl mx-auto mb-14">
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-red-50/50 rounded-3xl p-5 md:p-10 border border-red-100 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
              <AlertCircle className="w-48 h-48 text-red-600" />
            </div>
            <div className="relative z-10 max-w-3xl">
              <div className="w-12 h-12 bg-red-100 text-red-600 rounded-xl flex items-center justify-center mb-6">
                <AlertCircle className="w-6 h-6" />
              </div>
              <h2 className="text-3xl font-bold text-red-900 mb-6">When to Seek Treatment?</h2>
              <p className="text-red-800/80 leading-relaxed text-lg mb-8">
                If you or your child experiences night terrors frequently enough to cause daytime tiredness, consult a sleep specialist.
              </p>
              
              <div className="grid sm:grid-cols-3 gap-6">
                {[
                  { title: "Behavioral Changes", desc: "Modifying habits to improve sleep quality." },
                  { title: "Relaxation Techniques", desc: "Practices before bedtime to lower stress." },
                  { title: "Medications", desc: "In rare cases, under close supervision." },
                ].map((item, idx) => (
                  <div key={idx} className="flex flex-col bg-white/70 p-6 rounded-2xl shadow-sm border border-red-100">
                    <span className="font-bold text-red-900 text-lg mb-2">{item.title}</span>
                    <span className="text-red-800/80">{item.desc}</span>
                  </div>
                ))}
              </div>
            </div>
        </motion.div>
      </section>
    </div>
  );
};

export default NightTerrorsSection;
