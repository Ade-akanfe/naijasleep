"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  MdVerified,
  MdSchool,
  MdHealthAndSafety,
  MdFitnessCenter,
  MdArrowForward,
  MdCalendarMonth,
  MdAutoAwesome,
  MdFavorite,
} from "react-icons/md";
import { FaGraduationCap, FaAward, FaStethoscope } from "react-icons/fa";

const stats = [
  { value: "3x", label: "Board Certifications (Internal, Sleep & Obesity)" },
  { value: "Faculty", label: "Texas A&M College of Medicine" },
  { value: "Integrative", label: "Clinical & Lifestyle Medicine" },
  { value: "100%", label: "Virtual Telehealth Care" },
];

const pillars = [
  {
    icon: <FaStethoscope className="w-6 h-6 text-emerald-600" />,
    title: "Triple-Board Clinical Rigor",
    description:
      "Combining deep expertise across Internal Medicine, Sleep Medicine, and Obesity Medicine to treat root causes rather than temporary symptoms.",
  },
  {
    icon: <MdSchool className="w-6 h-6 text-emerald-600" />,
    title: "Academic & Evidence-Based",
    description:
      "Grounded in the latest medical research and clinical guidelines from our faculty affiliation with Texas A&M University College of Medicine.",
  },
  {
    icon: <MdFitnessCenter className="w-6 h-6 text-emerald-600" />,
    title: "Integrative Lifestyle Care",
    description:
      "Seamlessly uniting advanced sleep diagnostics with structured fitness, nutritional guidance, and holistic habit formation.",
  },
  {
    icon: <MdFavorite className="w-6 h-6 text-emerald-600" />,
    title: "Compassionate, Unrushed Care",
    description:
      "We take the time to listen, educate, and craft an individualized roadmap that fits your lifestyle, routine, and long-term health goals.",
  },
];

const AboutPageComponent = () => {
  return (
    <div className="w-full bg-slate-50/50">
      {/* ── Hero Section ────────────────────────────────────────── */}
      <section className="relative w-full overflow-hidden bg-gradient-to-b from-emerald-950 via-emerald-900 to-teal-950 py-20 md:py-28 px-4 sm:px-6 lg:px-8 text-white">
        {/* Glow blobs */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-emerald-600/25 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-[30rem] h-[30rem] bg-teal-500/20 rounded-full blur-3xl pointer-events-none" />
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-emerald-500/20 text-emerald-200 border border-emerald-400/30 text-xs sm:text-sm font-semibold mb-6 tracking-wider uppercase backdrop-blur-sm"
          >
            <MdAutoAwesome className="text-emerald-300" />
            About Our Clinical Team
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-5xl md:text-6xl font-black text-white mb-6 tracking-tight leading-tight max-w-4xl"
          >
            Dedicated to Transforming Lives Through{" "}
            <span className="bg-gradient-to-r from-emerald-300 via-teal-200 to-emerald-100 bg-clip-text text-transparent">
              Restorative Sleep
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-emerald-100/90 text-base sm:text-lg md:text-xl max-w-3xl leading-relaxed mb-10"
          >
            At NaijaSleep, our fellowship-trained physicians and clinicians bridge
            world-class sleep medicine with integrative wellness to bring restorative
            health to patients across Nigeria and the global diaspora.
          </motion.p>

          {/* Trust stats */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="pt-8 border-t border-emerald-800/60 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 w-full max-w-4xl"
          >
            {stats.map((s, idx) => (
              <div key={idx} className="flex flex-col items-center text-center">
                <span className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                  {s.value}
                </span>
                <span className="text-xs sm:text-sm text-emerald-200/80 font-medium mt-1">
                  {s.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Main Content Container ───────────────────────────────── */}
      <section className="max-w-[90%] lg:max-w-7xl mx-auto py-16 md:py-24 space-y-20">

        {/* ── Provider 1: Dr. Olatunji S. Olaoye ─────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 sm:p-10 lg:p-12"
        >
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-14 items-center">
            {/* Image Column */}
            <div className="w-full lg:w-5/12 flex flex-col items-center">
              <div className="relative w-full max-w-sm aspect-[4/5] rounded-3xl overflow-hidden shadow-lg border-4 border-emerald-50">
                <Image
                  src="/images/dr_olatunji_olaoye.webp"
                  alt="Dr. Olatunji S. Olaoye, MD, FACP, FAASM"
                  fill
                  className="object-cover object-top hover:scale-105 transition-transform duration-500"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
                    <MdVerified className="w-4 h-4" /> Board-Certified Specialist
                  </div>
                  <p className="text-sm font-bold drop-shadow">Medical Director, NaijaSleep</p>
                </div>
              </div>

              {/* Quick credential chips */}
              <div className="flex flex-wrap justify-center gap-2 mt-4 max-w-sm">
                <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-100">
                  Internal Medicine
                </span>
                <span className="px-3 py-1 rounded-full bg-teal-50 text-teal-700 text-xs font-bold border border-teal-100">
                  Sleep Medicine
                </span>
                <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold border border-blue-100">
                  Obesity Medicine
                </span>
              </div>
            </div>

            {/* Content Column */}
            <div className="w-full lg:w-7/12 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 mb-2">
                <FaGraduationCap className="text-sm" /> Fellowship-Trained Physician
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 mb-4 leading-tight">
                Olatunji S. Olaoye, MD, FACP, FAASM
              </h2>

              <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed mb-8">
                <p>
                  Dr. Olatunji S. Olaoye is a fellowship-trained and triple board-certified
                  physician in <strong>Internal Medicine</strong>, <strong>Sleep Medicine</strong>,
                  and <strong>Obesity Medicine</strong>. He is deeply committed to advancing
                  patient-centered care that addresses both sleep health and metabolic vitality.
                </p>
                <p>
                  He also serves as a <strong>Clinical Assistant Professor of Medical Education</strong> at
                  the <strong>Texas A&amp;M University College of Medicine</strong>, Houston Methodist
                  Willowbrook Hospital, mentoring future physicians in sleep and lifestyle medicine.
                </p>
                <p>
                  Dr. Olaoye completed his residency in Internal Medicine before pursuing fellowship
                  training in Sleep Medicine. He expanded his clinical expertise with board certification
                  in Obesity Medicine, understanding the crucial interconnected link between weight,
                  cardiovascular health, and restorative rest.
                </p>
                <p>
                  Renowned for his compassionate, attentive care, Dr. Olaoye prioritizes listening
                  to every patient and tailoring evidence-based treatment plans for sleep apnea,
                  insomnia, restless leg syndrome, and circadian rhythm disorders.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <Link
                  href="/contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white px-7 py-3.5 rounded-2xl transition-all duration-200 font-bold shadow-md shadow-emerald-700/20 hover:-translate-y-0.5"
                >
                  <MdCalendarMonth className="w-5 h-5 text-emerald-200" />
                  Schedule Your Appointment
                </Link>
                <Link
                  href="/services"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 text-emerald-700 hover:text-emerald-800 font-bold text-sm px-4 py-3 hover:underline"
                >
                  View Clinical Services <MdArrowForward className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ── Provider 2: Ms. Idowu O. ───────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 sm:p-10 lg:p-12"
        >
          <div className="flex flex-col lg:flex-row-reverse gap-10 lg:gap-14 items-center">
            {/* Image Column */}
            <div className="w-full lg:w-5/12 flex flex-col items-center">
              <div className="relative w-full max-w-sm aspect-[4/5] rounded-3xl overflow-hidden shadow-lg border-4 border-emerald-50">
                <Image
                  src="/images/idowu_n.webp"
                  alt="Idowu O., RN, MSN, AGNP-C"
                  fill
                  className="object-cover object-top hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
                    <MdVerified className="w-4 h-4" /> Board-Certified Nurse Practitioner
                  </div>
                  <p className="text-sm font-bold drop-shadow">Integrative Health &amp; Fitness</p>
                </div>
              </div>

              {/* Quick credential chips */}
              <div className="flex flex-wrap justify-center gap-2 mt-4 max-w-sm">
                <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-100">
                  AANP Board-Certified
                </span>
                <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-700 text-xs font-bold border border-amber-100">
                  NASM Certified
                </span>
                <span className="px-3 py-1 rounded-full bg-purple-50 text-purple-700 text-xs font-bold border border-purple-100">
                  AFAA Instructor
                </span>
              </div>
            </div>

            {/* Content Column */}
            <div className="w-full lg:w-7/12 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 mb-2">
                <FaAward className="text-sm" /> Nurse Practitioner &amp; Fitness Specialist
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 mb-4 leading-tight">
                Idowu O., RN, MSN, AGNP-C
              </h2>

              <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed mb-8">
                <p>
                  Ms. Idowu O. is an AANP board-certified <strong>Nurse Practitioner</strong> with
                  a passionate commitment to integrative medicine, chronic disease prevention, and active
                  wellness. She also holds specialized certifications from the <strong>National
                  Academy of Sports Medicine (NASM)</strong> and the <strong>Athletics and Fitness
                  Association of America (AFAA)</strong>.
                </p>
                <p>
                  Bridging clinical treatment with active lifestyle modification, Ms. Idowu founded an
                  online wellness community where she conducts live group sessions combining
                  evidence-based fitness with practical preventive health education.
                </p>
                <p>
                  In telehealth consultations, she is appreciated for her warm, approachable demeanor
                  and holistic framework. She guides patients in aligning sleep hygiene, physical activity,
                  and nutritional habits with their personal health goals.
                </p>
                <p>
                  Conducting consultations 100% virtually, Ms. Idowu ensures every patient receives
                  empowering, individualized care that supports both physical and mental flourishing.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <Link
                  href="/contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white px-7 py-3.5 rounded-2xl transition-all duration-200 font-bold shadow-md shadow-emerald-700/20 hover:-translate-y-0.5"
                >
                  <MdCalendarMonth className="w-5 h-5 text-emerald-200" />
                  Book a Consultation
                </Link>
                <Link
                  href="/resources"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 text-emerald-700 hover:text-emerald-800 font-bold text-sm px-4 py-3 hover:underline"
                >
                  Explore Free Resources <MdArrowForward className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ── 4 Clinical Pillars ────────────────────────────────── */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold tracking-widest text-emerald-700 uppercase">
              Our Standard of Care
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-slate-800 mt-2">
              The Foundations of Our Practice
            </h3>
            <p className="text-slate-500 text-sm sm:text-base mt-3">
              We blend clinical rigor with compassionate guidance so you receive holistic,
              long-lasting outcomes.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((pillar, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white p-7 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md hover:border-emerald-200 transition-all duration-300 flex flex-col"
              >
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center mb-5">
                  {pillar.icon}
                </div>
                <h4 className="text-lg font-bold text-slate-800 mb-2.5">
                  {pillar.title}
                </h4>
                <p className="text-slate-500 text-sm leading-relaxed flex-1">
                  {pillar.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── Bottom CTA Banner ──────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-900 via-teal-900 to-emerald-950 p-8 sm:p-12 text-white shadow-xl text-center flex flex-col items-center"
        >
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-emerald-500/20 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-teal-500/20 rounded-full blur-2xl pointer-events-none" />

          <div className="relative z-10 max-w-2xl mx-auto">
            <h3 className="text-2xl sm:text-4xl font-black mb-4">
              Take the First Step Toward Restful Sleep
            </h3>
            <p className="text-emerald-100/90 text-sm sm:text-base leading-relaxed mb-8">
              Whether you are experiencing chronic fatigue, persistent snoring, or restless nights,
              our specialists are here to guide you to lasting recovery.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-bold px-8 py-3.5 rounded-2xl transition-all duration-200 shadow-lg hover:-translate-y-0.5"
              >
                <MdCalendarMonth className="w-5 h-5" />
                Schedule Consultation
              </Link>
              <Link
                href="/services"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-7 py-3.5 rounded-2xl border border-white/20 transition-all duration-200"
              >
                Browse All Services
              </Link>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default AboutPageComponent;
