"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2, Activity, ShieldAlert, Microscope, Utensils, ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

const SleepEatingSection = () => {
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
            src="/images/sleepeating.jpg"
            alt="Sleep Eating Background"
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
            <h1 className="text-4xl md:text-5xl font-black mb-6 leading-tight">
              Sleep Eating Disorder
            </h1>
            <p className="text-lg md:text-xl text-emerald-50 leading-relaxed opacity-90 mb-4">
              Sleep eating is a disorder that causes abnormal nocturnal behavior where individuals eat and drink excessively while being unconscious.
            </p>
            <p className="text-emerald-100 opacity-80 leading-relaxed">
              This disorder can occur multiple times during periods of rest, and patients can either recall the event vaguely or have no recollection after waking up. Treatment is essential to prevent ingestion of dangerous chemicals or inedible items that may lead to hospitalization.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden md:block relative h-[400px] w-full rounded-2xl overflow-hidden border-4 border-white/10 shadow-2xl"
          >
            <Image
              src="/images/sleepeating.jpg"
              alt="Sleep Eating"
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
            <div className="w-12 h-12 bg-rose-50 text-rose-500 rounded-xl flex items-center justify-center mb-6">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-6">What Causes Sleep Eating?</h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              Various factors contribute to this disorder, including poor nutrition or dieting that triggers nighttime eating. It affects both men and women of all ages, but is more common in younger women with eating disorders. Risk factors include:
            </p>
            <div className="grid grid-cols-2 gap-4">
              {[
                "Sleep Apnea",
                "Restless Leg Syndrome",
                "Insomnia",
                "Severe Anxiety",
                "Stress",
                "Anorexia Nervosa",
              ].map((symptom, idx) => (
                <div key={idx} className="flex items-center">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 mr-2 shrink-0" />
                  <span className="text-slate-700">{symptom}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Symptoms */}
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
            <h2 className="text-2xl font-bold text-slate-800 mb-6">Signs & Symptoms</h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              Patients may not fully remember the events, but indicators include food remnants, open containers, and physical signs such as:
            </p>
            <ul className="space-y-3">
              {[
                "Extreme Fatigue",
                "Lack of Appetite in the Morning",
                "Stomach Pain",
                "Weight Gain & High Cholesterol",
                "Type II Diabetes",
                "Sleep-Related Injuries",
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
      <section className="max-w-[90%] lg:max-w-7xl mx-auto mb-14 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        
        {/* Diagnosis */}
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-emerald-50/50 rounded-3xl p-8 border border-emerald-100 relative overflow-hidden"
          >
            <h2 className="text-xl font-bold text-emerald-900 mb-4">How is It Diagnosed?</h2>
            <p className="text-emerald-800/80 leading-relaxed relative z-10">
              Diagnosis involves clinical interviews, overnight sleep studies to track brain activity, and evaluation of related health conditions to design the best treatment plan.
            </p>
            <Microscope className="absolute bottom-[-10%] right-[-10%] w-32 h-32 text-emerald-500 opacity-10" />
        </motion.div>

        {/* Treatment */}
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-blue-50/50 rounded-3xl p-8 border border-blue-100 relative overflow-hidden md:col-span-2"
          >
            <h2 className="text-xl font-bold text-blue-900 mb-6">How is Sleep Eating Treated?</h2>
            <div className="grid sm:grid-cols-2 gap-4 relative z-10">
              <div className="bg-white/60 p-5 rounded-2xl">
                <h3 className="font-bold text-blue-900">Medications</h3>
                <p className="text-blue-800/80 text-sm mt-1">Prescribed sleep medications to maintain a continuous sleep cycle and prevent nocturnal episodes.</p>
              </div>
              <div className="bg-white/60 p-5 rounded-2xl">
                <h3 className="font-bold text-blue-900">Behavioral Therapies</h3>
                <p className="text-blue-800/80 text-sm mt-1">Relaxation training to reduce stress triggers that may cause nocturnal eating.</p>
              </div>
              <div className="bg-white/60 p-5 rounded-2xl sm:col-span-2">
                <h3 className="font-bold text-blue-900">Sleep Hygiene</h3>
                <p className="text-blue-800/80 text-sm mt-1">Improving poor sleep hygiene habits, such as avoiding alcohol before bedtime and keeping a regular sleep schedule.</p>
              </div>
            </div>
            <Utensils className="absolute bottom-[-10%] right-[-10%] w-32 h-32 text-blue-500 opacity-10" />
        </motion.div>
      </section>
    </div>
  );
};

export default SleepEatingSection;
