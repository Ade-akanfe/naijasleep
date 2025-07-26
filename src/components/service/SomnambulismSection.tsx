"use client";

import Image from "next/image";
import { Section } from "../section";
import { BulletList } from "./bullet";

const SomnambulismSection = () => {
  return (
    <section className="bg-[#fafafa] py-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* Image */}
        <div className="w-full relative overflow-hidden rounded-3xl shadow-xl border border-gray-200">
          <Image
            src="https://switexas.com/wp-content/uploads/2023/09/somnambulism.png"
            alt="Somnambulism / Sleepwalking"
            height={3000}
            width={3000}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />
        </div>

        {/* Intro Content */}
        <div className="w-full text-[#222] font-serif leading-relaxed text-[17px] space-y-7">
          <h2 className="text-5xl font-extrabold font-sans text-gray-900 leading-tight mb-6">
            Somnambulism (Sleepwalking)
          </h2>

          <p>
            Somnambulism, better known as sleepwalking, is a sleep disorder that
            causes involuntary complex body movements during a deep stage of
            sleep. Patients may perform tasks such as sitting on the edge of the
            bed or talking while being completely unconscious.
          </p>

          <p>
            Though this disorder mainly affects children, adults can also
            develop it, especially if they are stressed or sleep deprived, which
            disrupts healthy sleeping patterns and daily life.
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
                <Section title="What Causes Sleepwalking?" />
                <p className="text-sm mb-3">
                  Sleepwalking in children is linked to the brain’s inability to
                  control sleep and wake cycles, often caused by an arousal from
                  non-rapid eye movement (NREM) sleep. Other causes include:
                </p>
                <BulletList
                  items={[
                    "Lack of Sleep or Fatigue",
                    "Insufficient Sleep Caused by Sleep Apnea",
                    "Severe Anxiety",
                    "High Fever",
                    "Noisy Sleeping Environments",
                    "Family History of Sleepwalking",
                    "Medications Containing Phenothiazines, Chloral Hydrate, or Lithium",
                  ]}
                />
              </div>

              {/* Symptoms Card */}
              <div className="flex-1 min-w-[300px] max-w-[380px] bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
                <Section title="Common Symptoms" />
                <BulletList
                  items={[
                    "Sitting Upright or on the Edge of the Bed While Asleep",
                    "Acting Confused or Disoriented When Waking Up",
                    "Aggressive Behavior When Being Woken Up",
                    "Sleep Talking",
                    "Extreme Fatigue",
                    "Insomnia",
                    "Depression",
                    "Anxiety",
                  ]}
                />
              </div>

              {/* Diagnosis Card */}
              <div className="flex-1 min-w-[300px] max-w-[380px] bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
                <Section title="How Is It Diagnosed?" />
                <p className="text-sm">
                  Diagnosis is done using an electroencephalogram (EEG) to
                  analyze brain activity during sleep. EEG electrodes placed on
                  the scalp record brain wave patterns in a controlled
                  environment. Paired with observed symptoms, this helps confirm
                  the diagnosis.
                </p>
              </div>
            </div>

            {/* Treatment Card */}
            <div className="pt-10 w-full flex flex-wrap gap-6 justify-start">
              <div className="flex-1 min-w-[300px] max-w-[380px] bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
                <Section title="How Is Somnambulism Treated?" />
                <ul className="list-disc pl-5 space-y-2 text-sm">
                  <li>
                    No direct cure, but improving sleep hygiene can reduce
                    occurrences.
                  </li>
                  <li>
                    Treat underlying conditions such as sleep apnea, insomnia,
                    seizures, or restless leg syndrome.
                  </li>
                  <li>
                    Doctors may recommend sleep medications or sedatives to
                    prevent hazardous activities during sleep.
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

export default SomnambulismSection;
