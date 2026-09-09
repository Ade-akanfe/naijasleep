"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2, Activity, Microscope, Clock, Home, ClipboardList, ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";


const SleepStudySection = () => {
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
            src="/images/sleepstudy.jpg"
            alt="Sleep Study Background"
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
              Diagnosis & Testing
            </span>
            <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
              Sleep Study
            </h1>
            <p className="text-lg md:text-xl text-emerald-50 leading-relaxed opacity-90 mb-4">
              If you have trouble falling and staying asleep or struggle with daytime fatigue, you can complete a comprehensive home sleep study in the comfort of your own bed.
            </p>
            <p className="text-emerald-100 opacity-80 leading-relaxed">
              At-home sleep studies are non-invasive, convenient, and completely painless. An FDA-cleared diagnostic kit is mailed directly to your home. Our board-certified sleep specialists review your recorded physiological data and discuss your personalized treatment during a dedicated virtual telehealth visit.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden md:block relative h-[400px] w-full rounded-2xl overflow-hidden border-4 border-white/10 shadow-2xl"
          >
            <Image
              src="/images/sleepstudy.jpg"
              alt="Sleep Study"
              fill
              className="object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Content Grid */}
      <section className="max-w-[90%] lg:max-w-7xl mx-auto mb-14">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Candidates */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl p-5 md:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100"
          >
            <div className="w-12 h-12 bg-rose-50 text-rose-500 rounded-xl flex items-center justify-center mb-6">
              <ClipboardList className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-6">Should I Make an Appointment?</h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              The National Institutes of Health estimates that 50 to 70 million Americans have chronic sleep disorders or intermittent sleep problems that affect their health. We diagnose conditions such as:
            </p>
            <ul className="space-y-4">
              {[
                "Sleep apnea",
                "Narcolepsy",
                "Restless Leg Syndrome (RLS)",
                "Parasomnias (e.g., sleepwalking)",
              ].map((symptom, idx) => (
                <li key={idx} className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 mr-3 shrink-0 mt-0.5" />
                  <span className="text-slate-600 leading-relaxed">{symptom}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* At-Home Testing */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-3xl p-5 md:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100"
          >
            <div className="w-12 h-12 bg-amber-50 text-amber-500 rounded-xl flex items-center justify-center mb-6">
              <Home className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-6">How Does Home Testing Work?</h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              We provide FDA-cleared Home Sleep Apnea Testing (HST) delivered straight to your door, offering an accurate, stress-free diagnostic experience in your normal sleeping environment.
            </p>
            <div className="bg-amber-50/50 border border-amber-100 p-6 rounded-2xl relative overflow-hidden">
              <ul className="space-y-3 relative z-10">
                {[
                  "Accurately monitors breathing, blood oxygen, airflow, and pulse",
                  "Wear comfortably in your own bed for 1-2 nights",
                  "Data securely transmitted to our board-certified sleep physicians",
                ].map((risk, idx) => (
                  <li key={idx} className="flex items-start">
                    <div className="w-2 h-2 rounded-full bg-amber-500 mr-4 shrink-0 mt-2" />
                    <span className="text-amber-900 font-medium">{risk}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Expectation and Results */}
      <section className="max-w-[90%] lg:max-w-7xl mx-auto mb-14 grid md:grid-cols-2 gap-8">
        
        {/* Expectations */}
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-emerald-50/50 rounded-3xl p-5 md:p-10 border border-emerald-100 relative overflow-hidden"
          >
            <div className="relative z-10">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-6">
                <Clock className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-emerald-900 mb-6">What Can I Expect?</h2>
              <p className="text-emerald-800/80 leading-relaxed mb-6">
                Your lightweight diagnostic test kit arrives at your home with simple, step-by-step setup instructions. You wear it during your normal sleep routine without clinic visits or unfamiliar environments.
              </p>
              <ul className="space-y-3">
                {[
                  "Sleep naturally in your own bed with lightweight, non-invasive sensors.",
                  "Zero travel or overnight hospital stays required.",
                  "Easily return the pre-labeled kit or sync data digitally the next morning.",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center text-emerald-900">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 mr-3 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Microscope className="absolute bottom-[-10%] right-[-10%] w-48 h-48 text-emerald-500 opacity-10 pointer-events-none" />
        </motion.div>

        {/* Results */}
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-blue-50/50 rounded-3xl p-5 md:p-10 border border-blue-100 relative overflow-hidden flex flex-col justify-center"
          >
            <div className="relative z-10">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6">
                <Activity className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-blue-900 mb-6">How Do I Get My Results?</h2>
              <p className="text-blue-800/80 leading-relaxed text-lg mb-6">
                Our board-certified sleep specialist reviews your data and schedules a 1-on-1 virtual telehealth visit to discuss your findings and recommendations.
              </p>
              <div className="bg-white/60 p-6 rounded-xl border border-blue-100/50">
                <p className="text-blue-900 font-medium">
                  We formulate a clear, personalized treatment plan, send any needed digital prescriptions, and arrange virtual follow-ups.
                </p>
              </div>
            </div>
        </motion.div>
      </section>
    </div>
  );
};

export default SleepStudySection;
