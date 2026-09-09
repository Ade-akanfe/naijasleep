"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2, Activity, ShieldAlert, Microscope, Lightbulb, ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

const SnoringSection = () => {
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
            src="/images/snoring.jpg"
            alt="Snoring Background"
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
              Snoring
            </h1>
            <p className="text-lg md:text-xl text-emerald-50 leading-relaxed opacity-90 mb-4">
              Snoring is the noise that occurs when the flow of air from the mouth or nose to your lungs makes the tissues of your throat vibrate during sleep.
            </p>
            <p className="text-emerald-100 opacity-80 leading-relaxed">
              Vibrations can be severe, leading to loud sounds that may make it hard for you and your partner to sleep peacefully. Almost 90 million American adults suffer from this sleep disorder.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden md:block relative h-[400px] w-full rounded-2xl overflow-hidden border-4 border-white/10 shadow-2xl"
          >
            <Image
              src="/images/snoring.jpg"
              alt="Snoring"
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
              <Activity className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-6">Why Do I Snore?</h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              As you sleep, the muscles in your throat relax, causing your tongue to fall back and your throat to narrow. This narrowing leads to vibrations in the soft palate and uvula, producing the loud snoring sounds. A narrower airway causes stronger vibrations—and louder snoring.
            </p>
          </motion.div>

          {/* Risks */}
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
            <h2 className="text-2xl font-bold text-slate-800 mb-6">Does Snoring Pose Any Health Risks?</h2>
            <ul className="space-y-4">
              {[
                "Long interruptions in breathing (over 10 seconds) due to blocked airways.",
                "Frequent night awakenings—even without noticing them.",
                "Light sleep, making it hard to feel rested.",
                "Strain on the heart, high blood pressure, and higher risk of heart attack or stroke.",
                "Poor quality sleep leads to daytime fatigue and impacts quality of life.",
              ].map((symptom, idx) => (
                <li key={idx} className="flex items-start">
                  <div className="w-2 h-2 rounded-full bg-amber-500 mr-4 shrink-0 mt-2" />
                  <span className="text-slate-600 leading-relaxed">{symptom}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Diagnosis & Treatment */}
      <section className="max-w-[90%] lg:max-w-7xl mx-auto mb-14 grid md:grid-cols-2 gap-8">
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-emerald-50/50 rounded-3xl p-5 md:p-8 border border-emerald-100/50 relative overflow-hidden flex flex-col justify-between"
          >
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Microscope className="w-32 h-32 text-emerald-600" />
            </div>
            <div className="relative z-10">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-6">
                <Microscope className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-emerald-900 mb-4">How Is It Diagnosed?</h2>
              <p className="text-emerald-800/80 leading-relaxed text-lg mb-6">
                Diagnosis often begins with awareness from your partner, family history, or chronic poor sleep. A sleep study is recommended to identify if snoring is caused by sleep apnea or another disorder, especially if you experience:
              </p>
              <ul className="space-y-3 mb-6">
                {[
                  "High blood pressure or multiple medications needed to control it",
                  "Heart attack or Irregular heartbeat",
                  "Congestive heart failure",
                  "Diabetes mellitus",
                  "Stroke",
                ].map((risk, idx) => (
                  <li key={idx} className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 mr-3 shrink-0" />
                    <span className="text-emerald-900/80">{risk}</span>
                  </li>
                ))}
              </ul>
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
              <Lightbulb className="w-32 h-32 text-blue-600" />
            </div>
            <div className="relative z-10">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6">
                <Lightbulb className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-blue-900 mb-6">How to Stop Snoring</h2>
              <div className="grid gap-4">
                {[
                  "Treat any underlying sleep apnea.",
                  "Lose weight if you're overweight.",
                  "Quit smoking.",
                  "Sleep on your side instead of your back.",
                  "Avoid alcohol and sedatives before bedtime.",
                  "Use nasal strips, decongestants, or steroid sprays if you have nasal blockage.",
                  "Try external nasal devices like nasal strips or nasal disks.",
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center bg-white/60 p-4 rounded-xl border border-blue-100">
                    <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 mr-4 font-bold text-sm">
                      {idx + 1}
                    </div>
                    <span className="text-blue-900">{item}</span>
                  </div>
                ))}
              </div>
            </div>
        </motion.div>
      </section>
    </div>
  );
};

export default SnoringSection;
