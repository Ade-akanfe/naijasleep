"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2, Activity, ShieldAlert, Microscope, HeartPulse, ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

const RestlessLegSection = () => {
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
            src="/images/restlesslegsyndrome.jpg"
            alt="Restless Leg Syndrome Background"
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
              Restless Leg Syndrome
            </h1>
            <p className="text-lg md:text-xl text-emerald-50 leading-relaxed opacity-90 mb-4">
              Restless Leg Syndrome (RLS) is an uncomfortable feeling or sensation in the legs that is relieved by moving or stimulating the legs.
            </p>
            <p className="text-emerald-100 opacity-80 leading-relaxed">
              Sensations often occur at night and during sleep, but can happen throughout the day while the body is at rest, such as while riding in the car, watching TV, reading, or lying down. Having a mild case may not cause disturbance to your sleep, however, it can lessen your quality of sleep making you feel more tired during the day.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden md:block relative h-[400px] w-full rounded-2xl overflow-hidden border-4 border-white/10 shadow-2xl"
          >
            <Image
              src="/images/restlesslegsyndrome.jpg"
              alt="Restless Leg Syndrome"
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
            <h2 className="text-2xl font-bold text-slate-800 mb-6">Signs and Symptoms</h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              The primary symptom is the uncomfortable sensations felt in an individual&apos;s leg during inactivity paired with an urge to move their legs until the feeling subsides. Sensations may include:
            </p>
            <div className="grid grid-cols-2 gap-4">
              {[
                "Itching", "Crawling", "Burning", "Creeping",
                "Throbbing", "Pulling", "Tingling", "Flowing"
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
            <h2 className="text-2xl font-bold text-slate-800 mb-6">What Causes RLS?</h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              In some cases, the cause may be unknown to physicians. It is most commonly known to affect those over the age of 45, however, it can appear in patients at any age. It also appears more frequently in women than it does in men. Genetics play an important role. Other health-related concerns include:
            </p>
            <ul className="space-y-3">
              {[
                "Low iron levels",
                "Diabetes",
                "Pregnancy",
                "Side effect of medication",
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

      {/* Additional Details */}
      <section className="max-w-[90%] lg:max-w-7xl mx-auto mb-14 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        
        {/* Risks */}
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-red-50/50 rounded-3xl p-8 border border-red-100"
          >
            <h2 className="text-xl font-bold text-red-900 mb-4">Are There Any Associated Health Risks?</h2>
            <p className="text-red-800/80 leading-relaxed">
              If left untreated, symptoms can become more severe, causing more suffering and a possibility of acquiring other associated health risks. Those who are severely affected may receive less than 5 hours of sleep at night due to common interruptions. Over time the loss of sleep can reduce an individual&apos;s quality of life.
            </p>
        </motion.div>

        {/* Diagnosis */}
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-emerald-50/50 rounded-3xl p-8 border border-emerald-100 relative overflow-hidden"
          >
            <h2 className="text-xl font-bold text-emerald-900 mb-4">How Can RLS Be Diagnosed?</h2>
            <p className="text-emerald-800/80 leading-relaxed relative z-10">
              Schedule an appointment with a certified sleep doctor where you will receive a physical examination and have a discussion of your medical history. If there is evidence you may be suffering from this disorder, a sleep study will be performed at our center.
            </p>
            <Microscope className="absolute bottom-[-10%] right-[-10%] w-32 h-32 text-emerald-500 opacity-10" />
        </motion.div>

        {/* Treatment */}
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-blue-50/50 rounded-3xl p-8 border border-blue-100 relative overflow-hidden md:col-span-2 lg:col-span-1"
          >
            <h2 className="text-xl font-bold text-blue-900 mb-6">What Is The Treatment?</h2>
            <div className="space-y-6 relative z-10">
              <div>
                <h3 className="font-bold text-blue-900">Physical Activity</h3>
                <p className="text-blue-800/80 text-sm mt-1">Exercise and stress reduction can be leading factors in finding relief. Try developing a simple workout routine or take a warm bath/massage.</p>
              </div>
              <div>
                <h3 className="font-bold text-blue-900">Minimize Stimulants</h3>
                <p className="text-blue-800/80 text-sm mt-1">Avoiding stimulants and alcohol can greatly increase the effectiveness of your sleep cycle.</p>
              </div>
              <div>
                <h3 className="font-bold text-blue-900">Medication</h3>
                <p className="text-blue-800/80 text-sm mt-1">For a list of acceptable medications for treating restless leg syndrome, please contact us.</p>
              </div>
            </div>
            <HeartPulse className="absolute bottom-[-10%] right-[-10%] w-32 h-32 text-blue-500 opacity-10" />
        </motion.div>
      </section>

    </div>
  );
};

export default RestlessLegSection;
