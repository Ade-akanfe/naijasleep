"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2, Activity, ShieldAlert, Microscope, Bed, ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

const HypersomniaSection = () => {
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
            src="/images/blog-1.webp"
            alt="Hypersomnia Background"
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
              Hypersomnia
            </h1>
            <p className="text-lg md:text-xl text-emerald-50 leading-relaxed opacity-90 mb-4">
              Hypersomnia is a sleep disorder that causes uncontrollable sleepiness during the day.
            </p>
            <p className="text-emerald-100 opacity-80 leading-relaxed">
              Patients often report experiencing trouble waking up after the recommended 7â€“8 hours of sleep. They may also feel an uncontrollable urge to take naps during meals or social interactions, which can impact productivity at work and school. Knowing what triggers hypersomnia can help improve normal function.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden md:block relative h-[400px] w-full rounded-2xl overflow-hidden border-4 border-white/10 shadow-2xl"
          >
            <Image
              src="/images/blog-1.webp"
              alt="Hypersomnia"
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
            <h2 className="text-2xl font-bold text-slate-800 mb-6">What Are the Symptoms?</h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              In addition to uncontrollable daytime sleepiness, other symptoms may include:
            </p>
            <div className="grid grid-cols-2 gap-4">
              {[
                "Anxiety", "Restlessness", "Agitated Mood", "Decreased Energy",
                "Loss of Appetite", "Memory Loss", "Slow Thinking", "Slow Speech Pattern"
              ].map((symptom, idx) => (
                <div key={idx} className="flex items-center">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 mr-2 shrink-0" />
                  <span className="text-slate-700">{symptom}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Causes */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-3xl p-5 md:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100"
          >
            <div className="w-12 h-12 bg-amber-50 text-amber-500 rounded-xl flex items-center justify-center mb-6">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-6">What Causes Hypersomnia?</h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              The causes of hypersomnia may be related to other sleep disorders like narcolepsy or obstructive sleep apnea that disrupt healthy sleep cycles, causing uncontrollable daytime sleepiness. In some cases, nervous system disorders such as epilepsy can trigger abnormal brain activity at night.
            </p>
            <ul className="space-y-3">
              {[
                "Multiple Sclerosis",
                "Depression",
                "Obesity",
                "Head Trauma or Tumors",
                "Brain Inflammation",
                "Drug & Alcohol Addiction",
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
            <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
              <Microscope className="w-32 h-32 text-emerald-600" />
            </div>
            <div className="relative z-10">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-6">
                <Microscope className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-emerald-900 mb-4">How is Hypersomnia Diagnosed?</h2>
              <p className="text-emerald-800/80 leading-relaxed text-lg mb-4">
                Diagnosis involves evaluating symptoms and ruling out other conditions. Typically, hypersomnia is diagnosed if symptoms of uncontrollable daytime sleepiness persist for at least one month or occur at least three times per week for three months.
              </p>
              <p className="text-emerald-800/80 leading-relaxed text-lg">
                A sleep study may be conducted to monitor brain activity and detect abnormal sleeping patterns contributing to daytime fatigue.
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
            <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
              <Bed className="w-32 h-32 text-blue-600" />
            </div>
            <div className="relative z-10">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6">
                <Bed className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-blue-900 mb-6">Available Treatments</h2>
              <p className="text-blue-800/80 leading-relaxed mb-6">
                Treatment depends on the severity of the condition. Stimulant medications like modafinil may be prescribed to improve alertness. At Center for Sleep and Wellness, we tailor a personalized virtual plan that combines evidence-based therapies, such as:
              </p>
              <ul className="space-y-4">
                {[
                  "Relaxation training to prepare your body for healthy sleep cycles",
                  "Improving problematic sleep hygiene habits",
                  "Lifestyle adjustments to manage symptoms effectively",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start bg-white/60 p-4 rounded-xl border border-blue-100">
                    <CheckCircle2 className="w-5 h-5 text-blue-500 mr-3 shrink-0" />
                    <span className="text-blue-900">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
        </motion.div>
      </section>
    </div>
  );
};

export default HypersomniaSection;

