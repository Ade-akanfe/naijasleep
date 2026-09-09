"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2, Activity, ShieldAlert, Microscope, Pill, ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

const BruxismSection = () => {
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
            src="/images/teethgrinding.jpg"
            alt="Bruxism Background"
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
              Bruxism <br/><span className="text-2xl md:text-3xl font-medium opacity-90">(Teeth Grinding)</span>
            </h1>
            <p className="text-lg md:text-xl text-emerald-50 leading-relaxed opacity-90 mb-4">
              Bruxism or teeth grinding is a condition caused by the involuntary movement of jaw muscles and joints that grind or clench the upper and lower teeth together throughout the day or during sleep.
            </p>
            <p className="text-emerald-100 opacity-80 leading-relaxed">
              In patients with sleep-related bruxism, the problem is harder to correct because of repeated patterns during sleep that can cause severe and permanent damage to healthy teeth.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden md:block relative h-[400px] w-full rounded-2xl overflow-hidden border-4 border-white/10 shadow-2xl"
          >
            <Image
              src="/images/teethgrinding.jpg"
              alt="Bruxism"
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
              The most common symptoms related to sleep bruxism include facial pain, headaches, and worn-down teeth. If left uncorrected, prolonged grinding can cause severe nerve damage and enamel wear.
            </p>
            <ul className="space-y-4">
              {[
                "Jaw or face pain and soreness",
                "Increased tooth sensitivity to hot and cold",
                "Flattened, fractured, chipped, or loose teeth",
                "Indentations on tongue",
                "Severe headaches originating from the temples",
                "Insomnia & Eating disorders",
                "Depression, anxiety, stress, and tension",
              ].map((symptom, idx) => (
                <li key={idx} className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 mr-3 shrink-0 mt-0.5" />
                  <span className="text-slate-600 leading-relaxed">{symptom}</span>
                </li>
              ))}
            </ul>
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
            <h2 className="text-2xl font-bold text-slate-800 mb-6">Risk Factors & Diagnosis</h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              Risk factors include obstructive sleep apnea, loud snoring, alcohol use, caffeine, and smoking.
            </p>
            <div className="bg-amber-50/50 border border-amber-100 p-6 rounded-2xl relative overflow-hidden">
              <Microscope className="absolute bottom-[-10%] right-[-10%] w-32 h-32 text-amber-500 opacity-5 pointer-events-none" />
              <h3 className="font-bold text-amber-900 mb-2">How is it Diagnosed?</h3>
              <p className="text-amber-900/80 leading-relaxed relative z-10">
                Sleep-related bruxism can be diagnosed through an oral exam to check for jaw tenderness, tooth wear, broken or misaligned teeth, and X-rays to assess bone structure and cheek lining.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Diagnostics and Treatment */}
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
              <h2 className="text-3xl font-bold text-blue-900 mb-6">What Treatments Are Available?</h2>
              
              <div className="grid gap-6">
                {[
                  { title: "Psychological Treatment", desc: "Cognitive Behavioral Therapy (CBT) for stress, anxiety, and anger management." },
                  { title: "Mouth Guards & Splints", desc: "Custom-fitted occlusal splints reduce grinding and prevent permanent damage to teeth." },
                  { title: "Medication", desc: "Pain relief (NSAIDs like ibuprofen), antibiotics, or prescription medications for severe cases." },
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
  );
};

export default BruxismSection;
