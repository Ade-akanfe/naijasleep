"use client";

import { motion } from "framer-motion";
import { FaBook, FaCalculator, FaExternalLinkAlt } from "react-icons/fa";
import { MdHealthAndSafety, MdOutlineAssessment, MdDownload } from "react-icons/md";
import HomeHeader from "../homepage/header";
import DownloadableResources from "./downloadable-resources";

const calculators = [
  {
    title: "Body Mass Index (BMI)",
    url: "https://www.nhlbi.nih.gov/calculate-your-bmi",
    desc: "Calculate your BMI to understand healthy weight ranges.",
  },
  {
    title: "Epworth Sleepiness Scale (ESS)",
    url: "https://www.mdapp.co/epworth-sleepiness-scale-calculator-201/",
    desc: "Measure your daytime sleepiness with this standard clinical tool.",
  },
  {
    title: "Calorie Calculator",
    url: "https://www.calculator.net/calorie-calculator.html",
    desc: "Estimate your daily caloric needs based on activity level.",
  },
  {
    title: "STOP-BANG Calculator",
    url: "https://www.mdcalc.com/calc/3992/stop-bang-score-obstructive-sleep-apnea",
    desc: "Screen for obstructive sleep apnea risk with this validated tool.",
  },
];

const questionnaires = [
  "Patient Health Questionnaire",
  "SF-36 Questionnaire",
  "Eating Attitude Test (EAT 26)",
  "Send Your Testimonials",
];

const whyQuestionnaires = [
  {
    title: "Assessment & Risk Management",
    desc: "Help healthcare professionals evaluate overall health and identify potential risks or conditions.",
  },
  {
    title: "Efficient & Accurate",
    desc: "Streamline data collection, saving time and ensuring accurate information for diagnosis.",
  },
  {
    title: "Early Detection & Prevention",
    desc: "Aid in identifying health issues early and facilitating timely interventions.",
  },
];

const whyCalculators = [
  {
    title: "Health Assessment",
    desc: "By inputting specific measurements, individuals obtain valuable information about their health status.",
  },
  {
    title: "Monitoring Progress",
    desc: "Enable individuals to make necessary adjustments and stay committed to long-term health improvement.",
  },
  {
    title: "Risk Evaluation",
    desc: "Help assess the risk of developing certain health conditions, prompting healthier choices.",
  },
];

export default function ResourcesPage() {
  return (
    <main className="w-full bg-white">
      {/* Header */}
      <div className="w-full bg-gray-50">
        <HomeHeader />
      </div>

      {/* Hero Section — no image, pure design */}
      <section className="relative w-full overflow-hidden bg-emerald-900 py-20 md:py-28">
        {/* Decorative blobs */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-emerald-700/40 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-teal-600/30 rounded-full blur-3xl pointer-events-none" />
        {/* Dot grid overlay */}
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle, #fff 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-block py-1 px-4 rounded-full bg-emerald-500/20 text-emerald-200 border border-emerald-500/30 text-sm font-semibold mb-5 tracking-widest uppercase"
          >
            Sleep Health Hub
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight"
          >
            Resources &amp; Tools
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="text-emerald-100/90 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed"
          >
            Everything you need to understand, assess, and improve your sleep
            health — questionnaires, calculators, and downloadable guides all in
            one place.
          </motion.p>

          {/* Quick jump pills */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap justify-center gap-3 mt-10"
          >
            {[
              { label: "Questionnaires", icon: <MdOutlineAssessment className="w-4 h-4" />, href: "#questionnaires" },
              { label: "Calculators", icon: <FaCalculator className="w-3.5 h-3.5" />, href: "#calculators" },
              { label: "Downloads", icon: <MdDownload className="w-4 h-4" />, href: "#downloads" },
            ].map((pill) => (
              <a
                key={pill.label}
                href={pill.href}
                className="flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm font-medium px-5 py-2 rounded-full transition-all duration-200 backdrop-blur-sm"
              >
                {pill.icon}
                {pill.label}
              </a>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-[90%] lg:max-w-7xl mx-auto py-20 space-y-24">

        {/* ── Section 1: Health Questionnaires ── */}
        <div id="questionnaires">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-10"
          >
            <span className="inline-flex items-center gap-2 text-emerald-600 font-semibold text-sm uppercase tracking-wider mb-3">
              <MdOutlineAssessment className="w-4 h-4" /> Section 01
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-slate-800 mb-4">
              Health Questionnaires
            </h2>
            <p className="text-slate-500 max-w-2xl leading-relaxed">
              Health questionnaires are vital tools that help clinicians gather
              accurate data quickly, enabling better diagnosis and personalised
              care.
            </p>
          </motion.div>

          {/* Why cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-10">
            {whyQuestionnaires.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-emerald-50/60 border border-emerald-100 rounded-2xl p-6"
              >
                <div className="w-9 h-9 bg-emerald-100 text-emerald-600 rounded-lg flex items-center justify-center mb-4">
                  <MdHealthAndSafety className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-slate-800 mb-2">{item.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Questionnaire items */}
          <ul className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {questionnaires.map((item, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.07 }}
                className="bg-white border border-slate-100 shadow-sm hover:shadow-md hover:border-emerald-200 rounded-2xl p-5 flex items-center gap-4 transition-all duration-200 cursor-pointer group"
              >
                <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-emerald-100 transition-colors">
                  <FaBook className="w-4 h-4" />
                </div>
                <span className="text-slate-700 font-medium text-sm leading-snug">{item}</span>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-100" />

        {/* ── Section 2: Health Calculators ── */}
        <div id="calculators">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-10"
          >
            <span className="inline-flex items-center gap-2 text-emerald-600 font-semibold text-sm uppercase tracking-wider mb-3">
              <FaCalculator className="w-3.5 h-3.5" /> Section 02
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-slate-800 mb-4">
              Health Calculators
            </h2>
            <p className="text-slate-500 max-w-2xl leading-relaxed">
              Use these validated calculators to assess your health metrics, track
              progress, and understand your risk profile.
            </p>
          </motion.div>

          {/* Why cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-10">
            {whyCalculators.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-blue-50/60 border border-blue-100 rounded-2xl p-6"
              >
                <div className="w-9 h-9 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mb-4">
                  <FaCalculator className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-slate-800 mb-2">{item.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Calculator cards */}
          <ul className="grid md:grid-cols-2 gap-5">
            {calculators.map((item, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
              >
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4 bg-white border border-slate-100 shadow-sm hover:shadow-md hover:border-emerald-200 rounded-2xl p-5 transition-all duration-200"
                >
                  <div className="w-11 h-11 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-emerald-600 group-hover:text-white transition-all duration-200">
                    <FaCalculator className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-800 font-semibold text-sm leading-snug group-hover:text-emerald-700 transition-colors">
                        {item.title}
                      </span>
                      <FaExternalLinkAlt className="w-3 h-3 text-slate-300 group-hover:text-emerald-500 shrink-0 transition-colors" />
                    </div>
                    <p className="text-slate-400 text-xs mt-1 leading-relaxed">{item.desc}</p>
                  </div>
                </a>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-100" />

        {/* ── Section 3: Downloadable Resources ── */}
        <div id="downloads">
          <DownloadableResources />
        </div>
      </section>
    </main>
  );
}
