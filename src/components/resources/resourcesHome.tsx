"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FaFileDownload, FaBook, FaCalculator } from "react-icons/fa";
import HomeHeader from "../homepage/header";
import DownloadableResources from "./downloadable-resources";

const calculators = [
  {
    title: "Body Mass Index (BMI)",
    url: "https://www.nhlbi.nih.gov/calculate-your-bmi",
  },
  {
    title: "Epworth Sleepiness Scale (ESS)",
    url: "https://www.mdapp.co/epworth-sleepiness-scale-calculator-201/",
  },
  {
    title: "Calorie Calculator",
    url: "https://www.calculator.net/calorie-calculator.html",
  },
  {
    title: "STOP-BANG Calculator",
    url: "https://www.mdcalc.com/calc/3992/stop-bang-score-obstructive-sleep-apnea",
  },
];

export default function ResourcesPage() {
  return (
    <main className="w-full bg-white">
      {/* Header */}
      <div className="w-full bg-gray-50">
        <HomeHeader />
      </div>

      {/* Hero Section */}
      <section className="relative w-full h-[400px]">
        <Image
          src="https://switexas.com/wp-content/uploads/2023/09/pexels-photo-7241292.jpeg"
          alt="Resources Hero"
          layout="fill"
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-white text-4xl md:text-6xl font-bold text-center"
          >
            Resources
          </motion.h1>
        </div>
      </section>

      {/* Content Section */}
      <section className="max-w-7xl mx-auto px-6 py-16 space-y-16">
        {/* Section 1: Health Questionnaires */}
        <div>
          <h2 className="text-3xl font-bold text-purple-700 mb-4">
            Health Questionnaires
          </h2>
          <p className="text-gray-600 mb-4">
            Health questionnaires are important for the following reasons:
          </p>
          <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
            <li>
              <strong>Assessment and Risk Management:</strong> They help
              healthcare professionals evaluate overall health and identify
              potential risks or conditions.
            </li>
            <li>
              <strong>Efficient and Accurate:</strong> Questionnaires streamline
              data collection, saving time and ensuring accurate information for
              diagnosis.
            </li>
            <li>
              <strong>Early Detection and Prevention:</strong> They aid in
              identifying health issues early and facilitating timely
              interventions and prevention strategies.
            </li>
          </ul>
          <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "Patient Health Questionnaire",
              "SF-36 Questionnaire",
              "Eating Attitude Test (EAT 26)",
              "Send Your Testimonials",
            ].map((item, index) => (
              <li
                key={index}
                className="bg-white shadow-lg rounded-xl p-6 flex items-center gap-4 hover:shadow-xl transition"
              >
                <FaBook className="text-purple-600 text-2xl" />
                <span className="text-gray-800 font-medium">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Section 2: Health Calculators */}
        <div>
          <h2 className="text-3xl font-bold text-purple-700 mb-4">
            Health Calculators
          </h2>
          <p className="text-gray-600 mb-4">
            Health calculators are very beneficial and here’s why:
          </p>
          <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
            <li>
              <strong>Health Assessment:</strong> By inputting specific
              measurements, individuals can obtain valuable information about
              their health status.
            </li>
            <li>
              <strong>Monitoring Progress:</strong> Calculators enable
              individuals to make necessary adjustments and stay committed to
              long-term health improvement.
            </li>
            <li>
              <strong>Risk Evaluation:</strong> They help assess the risk of
              developing certain health conditions or diseases, prompting people
              to pursue medical advice and adopt healthier choices.
            </li>
          </ul>
          <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {calculators.map((item, index) => (
              <li key={index}>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white shadow-lg rounded-xl p-6 flex items-center gap-4 hover:shadow-xl transition hover:bg-purple-50"
                >
                  <FaCalculator className="text-purple-600 text-2xl" />
                  <span className="text-gray-800 font-medium">
                    {item.title}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Section 3: Downloadable Resources */}
        <DownloadableResources />
      </section>
    </main>
  );
}
