"use client";

import Image from "next/image";

import { Section } from "../section";
import { BulletList } from "./bullet";

const SleepApneaSection = () => {
  return (
    <section className="bg-[#fafafa] py-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* Image */}
        <div className="w-full relative overflow-hidden rounded-3xl shadow-xl border border-gray-200">
          <Image
            src="https://switexas.com/wp-content/uploads/2023/09/sleep-apnea.png"
            alt="Sleep Apnea"
            height={3000}
            width={3000}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />
        </div>

        {/* Content */}
        <div className="w-full text-[#222] font-serif leading-relaxed text-[17px] space-y-7">
          <h2 className="text-5xl font-extrabold font-sans text-gray-900 leading-tight mb-6">
            Sleep Apnea
          </h2>

          <p>
            Sleep apnea is a common condition characterized by the repetitive
            obstruction of airflow into your lungs during sleep, causing
            repeated pauses in breathing and resulting in serious health risks
            if untreated. Over 18 million Americans are estimated to suffer from
            this condition, typically due to blockage at the soft palate level,
            though obstruction may occur at other points along the throat.
          </p>

          <Section title="How Do I Know If I Have Sleep Apnea?" />
          <BulletList
            items={[
              "Loud snoring",
              "Choking or gasping during sleep",
              "Breathing pauses during sleep",
              "Morning grogginess and dry mouth",
              "Daytime fatigue, sleepiness, and irritability",
              "Night sweats, memory issues, depression",
            ]}
          />
        </div>
      </div>
      <section className="bg-[#fafafa] px-6 w-full flex justify-center">
        <div className="max-w-7xl w-full flex flex-col items-start">
          {/* Content */}
          <div className="w-full text-[#222] font-serif leading-relaxed text-[17px] space-y-7">
            {/* Custom Card Row */}
            <div className="pt-10 w-full flex flex-wrap gap-6 justify-between">
              {/* Card 1 */}
              <div className="flex-1 min-w-[300px] max-w-[380px] bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
                <Section title="How Do You Get Sleep Apnea?" />
                <p className="text-sm mt-2">
                  During sleep, relaxed throat muscles or excess tissue can
                  block the airway. Oxygen levels drop and the brain triggers
                  frequent arousals to restore breathing—sometimes hundreds of
                  times per night.
                </p>
                <BulletList
                  items={[
                    "High blood pressure",
                    "Heart attack or irregular heartbeat",
                    "Congestive heart failure",
                    "Type 2 diabetes",
                    "Stroke",
                  ]}
                />
              </div>

              {/* Card 2 */}
              <div className="flex-1 min-w-[300px] max-w-[380px] bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
                <Section title="What Test Diagnoses Sleep Apnea?" />
                <p className="text-sm mt-2">
                  Diagnosis requires an overnight sleep study in our lab or a
                  take-home test. Sensors monitor brain waves, oxygen levels,
                  heart rate, and breathing. Results are reviewed by our
                  board-certified sleep specialists.
                </p>
              </div>

              {/* Card 3 */}
              <div className="flex-1 min-w-[300px] max-w-[380px] bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
                <Section title="How Do You Treat Sleep Apnea?" />
                <p className="text-sm mt-2">
                  We tailor treatments to each patient. Modalities include:
                </p>
                <ul className="list-disc pl-5 space-y-2 text-sm">
                  <li>
                    <strong>CPAP Therapy:</strong> Gently pressurized air keeps
                    airways open via a mask.
                  </li>
                  <li>
                    <strong>Weight Loss:</strong> Guided coaching can make a
                    meaningful difference.
                  </li>
                  <li>
                    <strong>Positioning:</strong> Side-sleeping can reduce or
                    eliminate symptoms.
                  </li>
                  <li>
                    <strong>Dental Devices:</strong> Useful in mild to moderate
                    cases.
                  </li>
                  <li>
                    <strong>Surgery:</strong> Sometimes necessary in severe
                    obstruction cases.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </section>
  );
};

export default SleepApneaSection;
