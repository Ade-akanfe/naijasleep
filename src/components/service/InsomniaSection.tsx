"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2, Activity, Microscope, Stethoscope, ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

const InsomniaSection = () => {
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
            src="/images/insomnia.jpg"
            alt="Insomnia Background"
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
              Insomnia
            </h1>
            <p className="text-lg md:text-xl text-emerald-50 leading-relaxed opacity-90">
              Insomnia is the perception of inadequate or poor-quality sleep because of difficulty falling asleep, waking up during the night, and/or waking up too early.
            </p>
            <p className="mt-4 text-emerald-100 opacity-80 leading-relaxed">
              It can cause problems during the day, including tiredness, difficulty concentrating, and irritability. It may be transient, intermittent, or chronic depending on duration and frequency.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden md:block relative h-[400px] w-full rounded-2xl overflow-hidden border-4 border-white/10 shadow-2xl"
          >
            <Image
              src="/images/insomnia.jpg"
              alt="Insomnia"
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
            <h2 className="text-2xl font-bold text-slate-800 mb-6">What Causes Insomnia?</h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              Certain factors make individuals more likely to experience insomnia. It is more common in the elderly, women, and those with a history of depression or anxiety. Causes can include:
            </p>
            <ul className="space-y-4">
              {[
                "Stress, anxiety, and other medical conditions",
                "Environmental noise or extreme temperatures",
                "Jet lag or similar problems",
                "Medication side effects",
                "Underlying conditions such as heart failure, asthma, sleep apnea, narcolepsy, or restless legs syndrome",
                "Behavioral factors like misuse of caffeine, alcohol, or drugs",
                "Shift work or nighttime activity schedules",
                "Chronic stress and depression",
              ].map((symptom, idx) => (
                <li key={idx} className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 mr-3 shrink-0 mt-0.5" />
                  <span className="text-slate-600 leading-relaxed">{symptom}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Types and Facts */}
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
            <h2 className="text-2xl font-bold text-slate-800 mb-6">Classifications of Insomnia</h2>
            <div className="space-y-6">
              <div className="bg-slate-50 p-6 rounded-2xl">
                <h3 className="font-bold text-slate-800 text-lg mb-2">Transient Insomnia</h3>
                <p className="text-slate-600">Lasts for less than one month. Usually triggered by acute stress, environmental changes, or short-term medical issues.</p>
              </div>
              <div className="bg-slate-50 p-6 rounded-2xl">
                <h3 className="font-bold text-slate-800 text-lg mb-2">Chronic Insomnia</h3>
                <p className="text-slate-600">Occurs most nights and lasts a month or more. Often tied to longer-term health issues or deep-seated anxiety.</p>
              </div>
              <div className="bg-slate-50 p-6 rounded-2xl">
                <h3 className="font-bold text-slate-800 text-lg mb-2">Intermittent Insomnia</h3>
                <p className="text-slate-600">Episodes of insomnia that occur from time to time, often tied to recurring triggers like work shift changes.</p>
              </div>
            </div>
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
              <h2 className="text-2xl font-bold text-emerald-900 mb-4">How is Insomnia Diagnosed?</h2>
              <p className="text-emerald-800/80 leading-relaxed text-lg">
                Patients are evaluated through a detailed medical and sleep history. A sleep diary and interviews with the patient&apos;s bed partner may also be used to precisely assess patterns and contributing factors.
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
              <h2 className="text-2xl font-bold text-blue-900 mb-6">How is Insomnia Treated?</h2>
              <p className="text-blue-800/80 leading-relaxed mb-6">
                Proper diagnosis is the first step toward treatment. Treatment varies based on the type of insomnia:
              </p>
              <div className="grid gap-4">
                {[
                  { title: "Address Underlying Issues", desc: "Diagnosing and treating medical or psychological problems." },
                  { title: "Behavioral Changes", desc: "Reducing behaviors that worsen insomnia (e.g., caffeine, alcohol misuse)." },
                  { title: "Short-term Medications", desc: "Short-term use of sleeping pills under physician supervision." },
                  { title: "Behavioral Techniques", desc: "Relaxation therapy, sleep restriction, and reconditioning." },
                ].map((item, idx) => (
                  <div key={idx} className="flex flex-col bg-white/60 p-4 rounded-xl border border-blue-100">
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

export default InsomniaSection;
