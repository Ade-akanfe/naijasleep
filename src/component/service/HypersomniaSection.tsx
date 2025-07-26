"use client";

import Image from "next/image";
import { Section } from "../section";
import { BulletList } from "./bullet";

const HypersomniaSection = () => {
  return (
    <section className="bg-[#fafafa] py-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* Image */}
        <div className="w-full relative overflow-hidden rounded-3xl shadow-xl border border-gray-200">
          <Image
            src="https://switexas.com/wp-content/uploads/2023/09/hypersomnia.png"
            alt="Hypersomnia"
            height={3000}
            width={3000}
            
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />
        </div>

        {/* Intro Content */}
        <div className="w-full text-[#222] font-serif leading-relaxed text-[17px] space-y-7">
          <h2 className="text-5xl font-extrabold font-sans text-gray-900 leading-tight mb-6">
            Hypersomnia
          </h2>

          <p>
            Hypersomnia is a sleep disorder that causes uncontrollable
            sleepiness during the day, and patients often report experiencing
            trouble waking up after the recommended 7–8 hours of sleep. Patients
            with this disorder may also feel an uncontrollable urge to take naps
            during meals or social interactions, which can impact productivity
            at work and school.
          </p>

          <p>
            Knowing what triggers hypersomnia can help improve normal function
            in social and occupational settings, and it can help prevent
            accidents caused by prolonged and uncontrollable fatigue.
          </p>
        </div>
      </div>

      {/* Cards Section */}
      <section className="bg-[#fafafa] lg:px-6 w-full flex justify-center mt-10">
        <div className="max-w-7xl w-full flex flex-col items-start">
          <div className="w-full text-[#222] font-serif leading-relaxed text-[17px]">
            <div className="w-full flex flex-wrap gap-6 justify-between">
              {/* Symptoms Card */}
              <div className="flex-1 min-w-[300px] max-w-[380px] bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
                <Section title="What Are the Symptoms of Hypersomnia?" />
                <p className="text-sm mb-3">
                  In addition to uncontrollable daytime sleepiness, other
                  symptoms may include:
                </p>
                <BulletList
                  items={[
                    "Anxiety",
                    "Restlessness",
                    "Agitated Mood",
                    "Decreased Energy",
                    "Loss of Appetite",
                    "Memory Loss",
                    "Slow Thinking",
                    "Slow Speech Pattern",
                  ]}
                />
              </div>

              {/* Causes Card */}
              <div className="flex-1 min-w-[300px] max-w-[380px] bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
                <Section title="What Causes Hypersomnia?" />
                <p className="text-sm mb-3">
                  The causes of hypersomnia may be related to other sleep
                  disorders like narcolepsy or obstructive sleep apnea that
                  disrupt healthy sleep cycles, causing uncontrollable daytime
                  sleepiness.
                </p>
                <p className="text-sm mb-3">
                  In some cases, nervous system disorders such as epilepsy can
                  trigger abnormal brain activity at night, leading to fatigue
                  during the day.
                </p>
                <ul className="list-disc pl-5 space-y-2 text-sm">
                  <li>Multiple Sclerosis</li>
                  <li>Depression</li>
                  <li>Obesity</li>
                  <li>Head Trauma</li>
                  <li>Tumors</li>
                  <li>Brain Inflammation</li>
                  <li>Drug & Alcohol Addiction</li>
                </ul>
              </div>

              {/* Diagnosis Card */}
              <div className="flex-1 min-w-[300px] max-w-[380px] bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
                <Section title="How is Hypersomnia Diagnosed?" />
                <p className="text-sm">
                  Diagnosis involves evaluating symptoms and ruling out other
                  conditions. Typically, hypersomnia is diagnosed if symptoms of
                  uncontrollable daytime sleepiness persist for at least one
                  month or occur at least three times per week for three months.
                </p>
                <p className="text-sm mt-3">
                  A sleep study may be conducted to monitor brain activity and
                  detect abnormal sleeping patterns contributing to daytime
                  fatigue.
                </p>
              </div>
            </div>

            {/* Treatment Card */}
            <div className="pt-10 w-full flex flex-wrap gap-6 justify-start">
              <div className="flex-1 min-w-[300px] max-w-[380px] bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
                <Section title="What Treatments Are Available for Hypersomnia?" />
                <p className="text-sm">
                  Treatment depends on the severity of the condition. Stimulant
                  medications like modafinil may be prescribed to improve
                  alertness. At Texas Sleep Medicine, we can tailor a plan that
                  combines medication with alternative therapies, such as:
                </p>
                <ul className="list-disc pl-5 space-y-2 text-sm mt-3">
                  <li>
                    Relaxation training to prepare your body for healthy sleep
                    cycles
                  </li>
                  <li>Improving problematic sleep hygiene habits</li>
                  <li>Lifestyle adjustments to manage symptoms effectively</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </section>
  );
};

export default HypersomniaSection;
