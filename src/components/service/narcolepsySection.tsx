"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2, Activity, ShieldAlert, Microscope, Pill, ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

const NarcolepsySection = () => {
  const router = useRouter();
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
        <section className="relative overflow-hidden rounded-[2rem] bg-emerald-900 text-white shadow-2xl mx-auto max-w-7xl mb-16">
          <div className="absolute inset-0 z-0 opacity-20">
            <Image
              src="/images/narcolepsy.jpg"
              alt="Narcolepsy Background"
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
                Narcolepsy
              </h1>
              <p className="text-lg md:text-xl text-emerald-50 leading-relaxed opacity-90">
                Narcolepsy is an uncommon neurological disorder that causes excessive sleepiness throughout the day. It can develop at any age, but most commonly appears in adolescence or young adulthood.
              </p>
              <p className="mt-4 text-emerald-100 opacity-80 leading-relaxed">
                About one in every 2,000 people are affected. Those with this condition do not sleep more than the average person, but they cannot control the timing of sleep and may have difficulty sleeping at night.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="hidden md:block relative h-[400px] w-full rounded-2xl overflow-hidden border-4 border-white/10 shadow-2xl"
            >
              <Image
                src="/images/narcolepsy.jpg"
                alt="Narcolepsy"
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
              <h2 className="text-2xl font-bold text-slate-800 mb-6">Signs & Symptoms</h2>
              <p className="text-slate-600 leading-relaxed mb-6">
                The most common symptom is excessive sleepiness or falling asleep unexpectedly throughout the day. Some individuals may be unaware of other symptoms and therefore do not seek treatment.
              </p>
              <ul className="space-y-4">
                {[
                  "Cataplexy – sudden attacks of muscle weakness associated with strong emotions",
                  "Hallucinations Just Before Falling Asleep – usually experienced as vivid dreams",
                  "Sleep Paralysis – inability to move upon waking up, lasting from a few seconds to a few minutes",
                  "Fatigue and Restlessness",
                  "Disturbed Nighttime Sleep",
                  "Leg Jerks and Nightmares",
                ].map((symptom, idx) => (
                  <li key={idx} className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 mr-3 shrink-0 mt-0.5" />
                    <span className="text-slate-600 leading-relaxed">{symptom}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Risks & Diagnosis */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-3xl p-5 md:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 flex flex-col gap-10"
            >
              <div>
                <div className="w-12 h-12 bg-amber-50 text-amber-500 rounded-xl flex items-center justify-center mb-6">
                  <ShieldAlert className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold text-slate-800 mb-4">What Are the Health Risks?</h2>
                <p className="text-slate-600 leading-relaxed">
                  The condition is known to develop with age and can be associated with other health risks as it progresses. Having this sleep disorder can impact every aspect of an individual&apos;s life. Operating machinery and motor vehicles can be dangerous and life-threatening as a sleep attack can occur at any moment.
                </p>
              </div>

              <div>
                <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center mb-6">
                  <Microscope className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold text-slate-800 mb-4">How Is It Diagnosed?</h2>
                <p className="text-slate-600 leading-relaxed">
                  An overnight sleep study will be scheduled along with a daytime sleep study called a Multiple Sleep Latency Test (MSLT). The MSLT consists of a series of naps spaced throughout the day. This is done to assess the degree of sleepiness and can confirm the diagnosis of narcolepsy and rule out any other sleep disorders.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Treatment */}
        <section className="max-w-[90%] lg:max-w-7xl mx-auto mb-14">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-blue-50/50 rounded-3xl p-5 md:p-10 border border-blue-100/50 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
              <Pill className="w-48 h-48 text-blue-600" />
            </div>
            <div className="relative z-10 max-w-3xl">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6">
                <Pill className="w-6 h-6" />
              </div>
              <h2 className="text-3xl font-bold text-blue-900 mb-6">What Is the Treatment for Narcolepsy?</h2>
              <p className="text-blue-800/80 leading-relaxed text-lg mb-8">
                Those affected may have many years of excessive sleepiness before seeking any treatment. Medication, good sleep hygiene, and changes in lifestyle are the primary treatment modalities for narcolepsy.
              </p>

              <div className="grid sm:grid-cols-2 gap-6">
                {[
                  { title: "Scheduled Naps", desc: "Scheduling 20-30 minute naps at specific times throughout the day can help reduce the uncontrollable urge to sleep." },
                  { title: "Dietary Changes", desc: "Avoiding heavy meals, alcohol, caffeine, and nicotine also help provide relief from this condition." },
                  { title: "Active Lifestyle", desc: "Maintaining a healthy diet and regular exercise is also beneficial for managing narcolepsy symptoms." },
                  { title: "Medication", desc: "Prescription medications may be recommended by a board-certified sleep specialist." },
                ].map((item, idx) => (
                  <div key={idx} className="flex flex-col bg-white/70 p-6 rounded-2xl shadow-sm border border-blue-100">
                    <span className="font-bold text-blue-900 text-lg mb-2">{item.title}</span>
                    <span className="text-blue-800/80">{item.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </section>
    </div>
  )

}

export default NarcolepsySection;
