"use client";

import Image from "next/image";
import { Section } from "../section";
import { BulletList } from "./bullet";

const NightTerrorsSection = () => {
  return (
    <section className="bg-[#fafafa] py-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* Image */}
        <div className="w-full relative overflow-hidden rounded-3xl shadow-xl border border-gray-200">
          <Image
            src="https://switexas.com/wp-content/uploads/2023/09/night-terrors.png"
            alt="Night Terrors"
            height={3000}
            width={3000}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />
        </div>

        {/* Intro Content */}
        <div className="w-full text-[#222] font-serif leading-relaxed text-[17px] space-y-7">
          <h2 className="text-5xl font-extrabold font-sans text-gray-900 leading-tight mb-6">
            Night Terrors
          </h2>

          <p>
            Night terrors, also known as sleep terrors, are episodes of fear,
            flailing, and screaming while asleep. A person who experiences a
            night terror might also have an elevated heart rate, sweat
            excessively, breathe heavily, sit up in bed, stare wide-eyed, or
            sleepwalk.
          </p>

          <p>
            It may be difficult to console the person experiencing the night
            terror, especially if they are a young child. In adults, symptoms of
            night terrors may also include parasomnias such as running out of
            the house or engaging in violent behavior.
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
                <Section title="What Causes Night Terrors?" />
                <p className="text-sm mb-3">
                  Night terrors are caused by an over-arousal of the central
                  nervous system (CNS). It isn’t always possible to pinpoint the
                  reason for this over-arousal, but this disorder may sometimes
                  occur in young children because the CNS is still maturing.
                </p>
                <p className="text-sm">
                  Night terrors may be more likely to occur when:
                </p>
                <BulletList
                  items={[
                    "A child is overtired",
                    "Starting a new medication",
                    "Sleeping in a new place",
                    "Periods of stress or fatigue in adults",
                  ]}
                />
              </div>

              {/* Treatment Card */}
              <div className="flex-1 min-w-[300px] max-w-[380px] bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
                <Section title="Is Treatment Required for Night Terrors?" />
                <p className="text-sm mb-3">
                  In most cases, treatment is unnecessary due to the relative
                  infrequency of the episodes. If your child occasionally
                  experiences night terrors, do not wake them, as this can cause
                  confusion and agitation. Instead:
                </p>
                <BulletList
                  items={[
                    "Supervise them until the episode passes",
                    "Ensure they don’t injure themselves",
                    "Make the sleeping environment safe (safety gate, locked windows)",
                  ]}
                />
              </div>

              {/* Severe Cases Treatment Card */}
              <div className="flex-1 min-w-[300px] max-w-[380px] bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
                <Section title="When to Seek Treatment?" />
                <p className="text-sm mb-3">
                  If you or your child experiences night terrors frequently
                  enough to cause daytime tiredness, consult a sleep specialist.
                  Treatment may include:
                </p>
                <ul className="list-disc pl-5 space-y-2 text-sm">
                  <li>Behavioral changes to improve sleep quality</li>
                  <li>Relaxation techniques before bedtime</li>
                  <li>Medications (in rare cases, under close supervision)</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </section>
  );
};

export default NightTerrorsSection;
