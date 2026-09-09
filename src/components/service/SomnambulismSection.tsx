"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2, Activity, ShieldAlert, Microscope, UserPlus, ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

const SomnambulismSection = () => {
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
            src="/images/sleepwalking.jpg"
            alt="Sleepwalking Background"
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
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 leading-tight">
              Somnambulism <br/><span className="text-2xl md:text-3xl font-medium opacity-90">(Sleepwalking)</span>
            </h1>
            <p className="text-lg md:text-xl text-emerald-50 leading-relaxed opacity-90 mb-4">
              Somnambulism, better known as sleepwalking, is a sleep disorder that causes involuntary complex body movements during a deep stage of sleep.
            </p>
            <p className="text-emerald-100 opacity-80 leading-relaxed">
              Patients may perform tasks such as sitting on the edge of the bed or talking while being completely unconscious. Though this disorder mainly affects children, adults can also develop it, especially if they are stressed or sleep deprived.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden md:block relative h-[400px] w-full rounded-2xl overflow-hidden border-4 border-white/10 shadow-2xl"
          >
            <Image
              src="/images/sleepwalking.jpg"
              alt="Sleepwalking"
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
            <h2 className="text-2xl font-bold text-slate-800 mb-6">What Causes Sleepwalking?</h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              Sleepwalking in children is linked to the brain&apos;s inability to control sleep and wake cycles, often caused by an arousal from non-rapid eye movement (NREM) sleep. Other causes include:
            </p>
            <ul className="space-y-4">
              {[
                "Lack of Sleep or Fatigue",
                "Insufficient Sleep Caused by Sleep Apnea",
                "Severe Anxiety or Depression",
                "High Fever",
                "Noisy Sleeping Environments",
                "Family History of Sleepwalking",
                "Medications Containing Phenothiazines, Chloral Hydrate, or Lithium",
              ].map((symptom, idx) => (
                <li key={idx} className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 mr-3 shrink-0 mt-0.5" />
                  <span className="text-slate-600 leading-relaxed">{symptom}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Symptoms */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-3xl p-5 md:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 bg-amber-50 text-amber-500 rounded-xl flex items-center justify-center mb-6">
                <Activity className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-slate-800 mb-6">Common Symptoms</h2>
              <div className="bg-amber-50/50 border border-amber-100 p-6 rounded-2xl relative overflow-hidden mb-6">
                <ul className="space-y-3 relative z-10">
                  {[
                    "Sitting Upright or on the Edge of the Bed While Asleep",
                    "Acting Confused or Disoriented When Waking Up",
                    "Aggressive Behavior When Being Woken Up",
                    "Sleep Talking",
                    "Extreme Fatigue & Insomnia",
                  ].map((risk, idx) => (
                    <li key={idx} className="flex items-start">
                      <div className="w-2 h-2 rounded-full bg-amber-500 mr-4 shrink-0 mt-2" />
                      <span className="text-amber-900 font-medium">{risk}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Diagnostics and Treatment */}
      <section className="max-w-[90%] lg:max-w-7xl mx-auto mb-14 grid md:grid-cols-2 gap-8">
        
        {/* Diagnosis */}
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-emerald-50/50 rounded-3xl p-5 md:p-10 border border-emerald-100 relative overflow-hidden"
          >
            <div className="relative z-10">
              <h2 className="text-2xl font-bold text-emerald-900 mb-4">How Is It Diagnosed?</h2>
              <p className="text-emerald-800/80 leading-relaxed mb-4">
                Diagnosis is done using an electroencephalogram (EEG) to analyze brain activity during sleep. EEG electrodes placed on the scalp record brain wave patterns in a controlled environment. 
              </p>
              <p className="text-emerald-800/80 leading-relaxed">
                Paired with observed symptoms, this helps confirm the diagnosis and rule out other potential causes.
              </p>
            </div>
            <Microscope className="absolute bottom-[-10%] right-[-10%] w-48 h-48 text-emerald-500 opacity-10 pointer-events-none" />
        </motion.div>

        {/* Treatment */}
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-blue-50/50 rounded-3xl p-5 md:p-10 border border-blue-100 relative overflow-hidden"
          >
            <div className="relative z-10">
              <h2 className="text-2xl font-bold text-blue-900 mb-6">How Is Somnambulism Treated?</h2>
              <div className="space-y-4">
                {[
                  "There is no direct cure, but improving sleep hygiene can drastically reduce occurrences.",
                  "Treat underlying conditions such as sleep apnea, insomnia, seizures, or restless leg syndrome.",
                  "Doctors may recommend sleep medications or sedatives to prevent hazardous activities during sleep.",
                ].map((item, idx) => (
                  <div key={idx} className="bg-white/60 p-4 rounded-xl border border-blue-100/50">
                    <p className="text-blue-900 text-sm">{item}</p>
                  </div>
                ))}
              </div>
            </div>
            <UserPlus className="absolute bottom-[-10%] right-[-10%] w-48 h-48 text-blue-500 opacity-10 pointer-events-none" />
        </motion.div>
      </section>
    </div>
  );
};

export default SomnambulismSection;
