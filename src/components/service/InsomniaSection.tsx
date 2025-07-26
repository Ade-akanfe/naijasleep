"use client";

import Image from "next/image";
import { Section } from "../section";
import { BulletList } from "./bullet";

const InsomniaSection = () => {
  return (
    <section className="bg-[#fafafa] py-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* Image */}
        <div className="w-full relative overflow-hidden rounded-3xl shadow-xl border border-gray-200">
          <Image
            src="https://switexas.com/wp-content/uploads/2023/09/insomnia.png"
            alt="Insomnia"
            height={3000}
            width={3000}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />
        </div>

        {/* Intro Content */}
        <div className="w-full text-[#222] font-serif leading-relaxed text-[17px] space-y-7">
          <h2 className="text-5xl font-extrabold font-sans text-gray-900 leading-tight mb-6">
            Insomnia
          </h2>

          <p>
            Insomnia is the perception of inadequate or poor-quality sleep
            because of one or more of the following: difficulty falling asleep,
            waking up during the night with difficulty returning to sleep,
            and/or waking up too early in the morning. Insomnia may cause
            problems during the day, including tiredness, difficulty
            concentrating, and irritability.
          </p>

          <p>
            Insomnia can be classified as transient (less than one month) and
            chronic. Chronic insomnia occurs most nights and lasts a month or
            more. If episodes of insomnia occur from time to time, the insomnia
            is said to be intermittent.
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
                <Section title="What Causes Insomnia?" />
                <p className="text-sm mb-3">
                  Certain factors make individuals more likely to experience
                  insomnia. It is more common in the elderly, women, and those
                  with a history of depression or anxiety. Causes can include:
                </p>
                <BulletList
                  items={[
                    "Stress, anxiety, and other medical conditions",
                    "Environmental noise or extreme temperatures",
                    "Jet lag or similar problems",
                    "Medication side effects",
                    "Underlying conditions such as heart failure, asthma, sleep apnea, narcolepsy, or restless legs syndrome",
                    "Behavioral factors like misuse of caffeine, alcohol, or drugs",
                    "Shift work or nighttime activity schedules",
                    "Chronic stress and depression",
                  ]}
                />
              </div>

              {/* Diagnosis Card */}
              <div className="flex-1 min-w-[300px] max-w-[380px] bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
                <Section title="How is Insomnia Diagnosed?" />
                <p className="text-sm">
                  Patients are evaluated through a medical and sleep history. A
                  sleep diary and interviews with the patient’s bed partner may
                  also be used to assess patterns and contributing factors.
                </p>
              </div>

              {/* Treatment Card */}
              <div className="flex-1 min-w-[300px] max-w-[380px] bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
                <Section title="How is Insomnia Treated?" />
                <p className="text-sm mb-3">
                  Proper diagnosis is the first step toward treatment. Treatment
                  varies based on whether insomnia is transient, intermittent,
                  or chronic.
                </p>
                <ul className="list-disc pl-5 space-y-2 text-sm">
                  <li>
                    Diagnosing and treating underlying medical or psychological
                    problems
                  </li>
                  <li>
                    Reducing behaviors that worsen insomnia (e.g., caffeine,
                    alcohol misuse)
                  </li>
                  <li>
                    Short-term use of sleeping pills under physician supervision
                  </li>
                  <li>
                    Behavioral techniques such as relaxation therapy, sleep
                    restriction, and reconditioning
                  </li>
                  <li>
                    Long-term use of sleeping pills is not recommended due to
                    dependence risks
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

export default InsomniaSection;
