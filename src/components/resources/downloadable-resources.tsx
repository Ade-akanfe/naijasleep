"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MdDownload } from "react-icons/md";

const downloadableResources = [
  {
    doc: "/document/Center for Sleep and Wellness-Sleep-Hygiene-Leaflet.pdf",
    text: "Healthy Sleep Habits",
    desc: "A practical guide to building routines that promote restful, restorative sleep.",
  },
  {
    doc: "/document/NAIJASLEEP-Sleep-Diary.pdf",
    text: "Home Sleep Study Pre-Sleep Questionnaire",
    desc: "Complete this form before your home sleep study for accurate results.",
  },
  {
    doc: "/document/patient-instruction-sleep-study.pdf",
    text: "Patient Instruction â€“ Sleep Study",
    desc: "Step-by-step instructions to prepare for your overnight sleep study.",
  },
  {
    doc: "/document/patient-sleep-study-checklist.pdf",
    text: "Patient Sleep Study Checklist",
    desc: "A handy checklist of everything you need to bring on study night.",
  },
  {
    doc: "/document/sleep-hygiene.pdf",
    text: "Sleep Hygiene",
    desc: "Evidence-based tips and habits to improve your overall sleep quality.",
  },
  {
    doc: "/document/Center for Sleep and Wellness-Sleep-Diary.pdf",
    text: "Sleep Diary",
    desc: "Track your sleep patterns over time to help your care team spot trends.",
  },
  {
    doc: "/document/SLEEP EPWORTH.pdf",
    text: "Epworth Sleepiness Scale",
    desc: "Measure your level of daytime sleepiness with this clinical assessment.",
  },
  {
    doc: "/document/SLEEP STOP BANG.pdf",
    text: "Stop Bang",
    desc: "A quick screening tool used to identify risk of obstructive sleep apnea.",
  },
];

export default function DownloadableResources() {
  return (
    <section>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="mb-10"
      >
        <span className="inline-flex items-center gap-2 text-emerald-600 font-semibold text-sm uppercase tracking-wider mb-3">
          <MdDownload className="w-4 h-4" /> Section 03
        </span>
        <h2 className="text-3xl md:text-4xl font-black text-slate-800 mb-4">
          Downloadable Resources
        </h2>
        <p className="text-slate-500 max-w-2xl leading-relaxed">
          Access important forms and guides for better sleep and health â€” click
          any card to open the PDF.
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {downloadableResources.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.4, delay: index * 0.06 }}
          >
            <Link
              href={item.doc}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col h-full bg-white border border-slate-100 shadow-sm hover:shadow-md hover:border-emerald-200 rounded-2xl p-5 transition-all duration-200"
            >
              {/* Icon */}
              <div className="w-11 h-11 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center mb-4 group-hover:bg-emerald-600 group-hover:text-white transition-all duration-200 shrink-0">
                <MdDownload className="w-5 h-5" />
              </div>

              {/* Title */}
              <h3 className="text-slate-800 font-semibold text-sm leading-snug mb-2 group-hover:text-emerald-700 transition-colors">
                {item.text}
              </h3>

              {/* Description */}
              <p className="text-slate-400 text-xs leading-relaxed flex-1">
                {item.desc}
              </p>

              {/* Download label */}
              <div className="mt-4 flex items-center gap-1.5 text-emerald-600 text-xs font-semibold group-hover:gap-2.5 transition-all duration-200">
                <MdDownload className="w-3.5 h-3.5" />
                Open PDF
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

