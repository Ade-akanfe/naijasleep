"use client";

import Image from "next/image";
import { Section } from "../section";
import { BulletList } from "./bullet";

const SleepEatingSection = () => {
  return (
    <section className="bg-[#fafafa] py-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* Image */}
        <div className="w-full relative overflow-hidden rounded-3xl shadow-xl border border-gray-200">
          <Image
            src="https://switexas.com/wp-content/uploads/2023/09/sleep-eating.png"
            alt="Sleep Eating"
            height={3000}
            width={3000}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />
        </div>

        {/* Intro Content */}
        <div className="w-full text-[#222] font-serif leading-relaxed text-[17px] space-y-7">
          <h2 className="text-5xl font-extrabold font-sans text-gray-900 leading-tight mb-6">
            Sleep Eating Disorder
          </h2>

          <p>
            Sleep eating is a disorder that causes abnormal nocturnal behavior
            where individuals eat and drink excessively while being unconscious.
            This disorder can occur multiple times during periods of rest, and
            patients can either recall the event vaguely or have no recollection
            after waking up.
          </p>

          <p>
            It affects both men and women of all ages, but is more common in
            younger women with eating disorders. Treatment is essential to
            prevent ingestion of dangerous chemicals or inedible items that may
            lead to hospitalization.
          </p>
        </div>
      </div>

      {/* Cards Section */}
      <section className="bg-[#fafafa] lg:px-6 w-full flex justify-center mt-10">
        <div className="max-w-7xl w-full flex flex-col items-start">
          <div className="w-full text-[#222] font-serif leading-relaxed text-[17px]">
            <div className="w-full flex flex-wrap gap-6 justify-between">
              {/* Causes Card */}
              <div className="flex-1 min-w-[300px] max-w-[380px] bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
                <Section title="What Causes Sleep Eating?" />
                <p className="text-sm mb-3">
                  Various factors contribute to this disorder, including poor
                  nutrition or dieting that triggers nighttime eating.
                  Additional risk factors include:
                </p>
                <BulletList
                  items={[
                    "Sleep Apnea",
                    "Restless Leg Syndrome",
                    "Insomnia",
                    "Severe Anxiety",
                    "Stress",
                    "Anorexia Nervosa",
                  ]}
                />
              </div>

              {/* Symptoms Card */}
              <div className="flex-1 min-w-[300px] max-w-[380px] bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
                <Section title="What Are the Signs & Symptoms?" />
                <p className="text-sm mb-3">
                  Patients may not fully remember the events, but indicators
                  include food remnants, open containers, and physical signs
                  such as:
                </p>
                <BulletList
                  items={[
                    "Extreme Fatigue",
                    "Lack of Appetite in the Morning",
                    "Stomach Pain",
                    "Weight Gain",
                    "Type II Diabetes",
                    "High Cholesterol",
                    "Sleep-Related Injuries",
                  ]}
                />
              </div>

              {/* Diagnosis Card */}
              <div className="flex-1 min-w-[300px] max-w-[380px] bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
                <Section title="How is It Diagnosed?" />
                <p className="text-sm">
                  Diagnosis involves clinical interviews, overnight sleep
                  studies to track brain activity, and evaluation of related
                  health conditions to design the best treatment plan.
                </p>
              </div>
            </div>

            {/* Treatment Card */}
            <div className="pt-10 w-full flex flex-wrap gap-6 justify-start">
              <div className="flex-1 min-w-[300px] max-w-[380px] bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
                <Section title="How is Sleep Eating Treated?" />
                <ul className="list-disc pl-5 space-y-2 text-sm">
                  <li>
                    Prescribed sleep medications to maintain a continuous sleep
                    cycle and prevent nocturnal episodes.
                  </li>
                  <li>
                    Behavioral therapies such as relaxation training to reduce
                    stress triggers.
                  </li>
                  <li>
                    Improving poor sleep hygiene habits (e.g., avoiding alcohol
                    before bedtime).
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

export default SleepEatingSection;
