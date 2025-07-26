"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const downloadableResources = [
  {
    doc: "https://switexas.com/wp-content/uploads/2023/10/adult-sleep-study-questionnaire.pdf",
    text: "Adult Sleep Study Questionnaire",
    src: "https://switexas.com/wp-content/uploads/2023/10/adult-sleep-study-questionnaire.png",
  },
  {
    doc: "https://switexas.com/wp-content/uploads/2023/10/healthy-sleep-habits-tip-sheet.pdf",
    text: "Healthy Sleep Habits",
    src: "https://switexas.com/wp-content/uploads/2023/10/healthy-sleep-habits.png",
  },
  {
    doc: "https://switexas.com/wp-content/uploads/2024/04/home-sleep-study-pre-sleep-questionnaire.pdf",
    text: "Home Sleep Study Pre-Sleep Questionnaire",
    src: "https://switexas.com/wp-content/uploads/2023/10/home-sleep-study.png",
  },
  {
    doc: "https://switexas.com/wp-content/uploads/2024/04/patient-instruction-sleep-study.pdf",
    text: "Patient Instruction – Sleep Study",
    src: "https://switexas.com/wp-content/uploads/2023/10/patient-instruction.png",
  },
  {
    doc: "https://switexas.com/wp-content/uploads/2024/04/patient-sleep-study-checklist.pdf",
    text: "Patient Sleep Study Checklist",
    src: "https://switexas.com/wp-content/uploads/2023/10/patient-sleep-study-checklist.png",
  },
  {
    doc: "https://switexas.com/wp-content/uploads/2023/10/pediatric-sleep-study-questionnaire_1.pdf",
    text: "Pediatric Sleep Study Questionnaire",
    src: "https://switexas.com/wp-content/uploads/2023/10/pediatric-sleep.png",
  },
  {
    doc: "https://switexas.com/wp-content/uploads/2024/04/pediatric-sleep-study-questionnaire-_1.pdf",
    text: "Pediatric Sleep Study Questionnaire 1",
    src: "https://switexas.com/wp-content/uploads/2023/10/pediatric-sleep-1.png",
  },
  {
    doc: "https://switexas.com/wp-content/uploads/2023/10/sleep-hygiene.pdf",
    text: "Sleep Hygiene",
    src: "https://switexas.com/wp-content/uploads/2023/10/sleep-hygiene.png",
  },
  {
    doc: "https://switexas.com/wp-content/uploads/2023/10/sleep-hygiene.pdf",
    text: "Sleep Diary Week 1",
    src: "https://switexas.com/wp-content/uploads/2023/10/sleep-diary.png",
  },
  {
    doc: "https://switexas.com/wp-content/uploads/2023/10/sleep-hygiene.pdf",
    text: "Sleep Diary Week 2",
    src: "https://switexas.com/wp-content/uploads/2023/10/sleep-diary-1-1.png",
  },
  {
    doc: "https://switexas.com/wp-content/uploads/2023/10/sleep-hygiene.pdf",
    text: "Split Night Study",
    src: "https://switexas.com/wp-content/uploads/2023/10/split-night-study.png",
  },
  {
    doc: "https://switexas.com/wp-content/uploads/2023/10/sleep-hygiene.pdf",
    text: "Epworth Sleepiness Scale",
    src: "https://switexas.com/wp-content/uploads/2025/04/sleepiness-scale.jpg",
  },
  {
    doc: "https://switexas.com/wp-content/uploads/2023/10/sleep-hygiene.pdf",
    text: "Stop Bang",
    src: "https://switexas.com/wp-content/uploads/2025/04/stop-bang.jpg",
  },
];

export default function DownloadableResources() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-3xl font-bold text-purple-700 mb-6"
      >
        Downloadable Resources
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        viewport={{ once: true }}
        className="text-gray-600 mb-10"
      >
        Access important forms and guides for better sleep and health:
      </motion.p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {downloadableResources.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ amount: 0.2 }}
            transition={{ duration: 0.6, delay: index * 0.05 }}
          >
            <Link
              href={item.doc}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white rounded-xl shadow-lg hover:shadow-2xl transition overflow-hidden"
            >
              {/* Image Preview */}
              <div className="relative w-full h-56">
                <Image
                  src={item.src}
                  alt={item.text}
                  fill
                  priority
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              {/* Text */}
              <div className="p-4 text-center">
                <h3 className="text-gray-800 font-semibold text-lg group-hover:text-purple-700">
                  {item.text}
                </h3>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
