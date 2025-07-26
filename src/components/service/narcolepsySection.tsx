"use client";

import Image from "next/image";
import { Section } from "../section";
import { BulletList } from "./bullet";

const NarcolepsySection = () => {
  return (
    <section className="bg-[#fafafa] py-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* Image */}
        <div className="w-full relative overflow-hidden rounded-3xl shadow-xl border border-gray-200">
          <Image
            src="https://switexas.com/wp-content/uploads/2023/09/narcolepsy.png"
            alt="Narcolepsy"
            height={3000}
            width={3000}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />
        </div>

        {/* Intro Content */}
        <div className="w-full text-[#222] font-serif leading-relaxed text-[17px] space-y-7">
          <h2 className="text-5xl font-extrabold font-sans text-gray-900 leading-tight mb-6">
            Narcolepsy
          </h2>

          <p>
            Narcolepsy is an uncommon neurological disorder that causes
            excessive sleepiness throughout the day. This lifelong condition can
            develop at any age. However, it is most common to appear in
            adolescence or young adulthood and due to the nature of the disorder
            it may remain unrecognized as the affected individual ages. It is
            estimated about one in every 2,000 people are affected with some
            form of the disorder.
          </p>

          <p>
            An individual with this condition may be overwhelmingly tired
            throughout the day and in the most severe cases have uncontrollable
            sleep attacks. Sleep attacks can last anywhere from a minute or in
            rare cases up to an hour. It’s important to understand that those
            who live with this condition do not sleep more than the average
            person but, due to the disorder, they can’t control their timing of
            sleep and may have difficulty sleeping during nighttime hours.
          </p>
        </div>
      </div>

      {/* Cards Section */}
      <section className="bg-[#fafafa] lg:px-6 w-full flex justify-center mt-10">
        <div className="max-w-7xl w-full flex flex-col items-start">
          <div className="w-full text-[#222] font-serif leading-relaxed text-[17px]">
            <div className="w-full flex flex-wrap gap-6 justify-between">
              {/* Signs & Symptoms Card */}
              <div className="flex-1 min-w-[300px] max-w-[380px] bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
                <Section title="What Are the Signs & Symptoms of Narcolepsy?" />
                <p className="text-sm mb-3">
                  The most common symptom associated with this condition is
                  excessive sleepiness or falling asleep unexpectedly throughout
                  the day. Some individuals affected with this sleep disorder
                  may be unaware of other symptoms and therefore do not seek
                  treatment.
                </p>
                <BulletList
                  items={[
                    "Cataplexy – sudden attacks of muscle weakness associated with strong emotions",
                    "Hallucinations Just Before Falling Asleep – usually experienced as vivid dreams",
                    "Sleep Paralysis – inability to move upon waking up, lasting from a few seconds to a few minutes",
                    "Fatigue",
                    "Restlessness",
                    "Disturbed Nighttime Sleep",
                    "Leg Jerks",
                    "Nightmares",
                  ]}
                />
              </div>

              {/* Health Risks Card */}
              <div className="flex-1 min-w-[300px] max-w-[380px] bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
                <Section title="What Are the Health Risks?" />
                <p className="text-sm">
                  The condition is known to develop with age and can be
                  associated with other health risks as it progresses. Having
                  this sleep disorder can impact every aspect of an individual’s
                  life, such as during everyday activities. Operating machinery
                  and motor vehicles can be dangerous and life threatening as a
                  sleep attack can occur at any moment.
                </p>
              </div>

              {/* Diagnosis Card */}
              <div className="flex-1 min-w-[300px] max-w-[380px] bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
                <Section title="How Is It Diagnosed?" />
                <p className="text-sm">
                  To receive a diagnosis, you will want to schedule an
                  appointment with a board certified sleep doctor where you will
                  receive an initial evaluation. An overnight sleep study will
                  be scheduled along with a daytime sleep study called a
                  Multiple Sleep Latency Test (MSLT). The MSLT consists of a
                  series of naps spaced throughout the day. This is done to
                  assess the degree of sleepiness and can confirm the diagnosis
                  of narcolepsy and rule out any other sleep disorders such as
                  sleep apnea or restless leg syndrome.
                </p>
              </div>
            </div>

            {/* Treatment Card */}
            <div className="pt-10 w-full flex flex-wrap gap-6 justify-start">
              <div className="flex-1 min-w-[300px] max-w-[380px] bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
                <Section title="What Is the Treatment for Narcolepsy?" />
                <p className="text-sm">
                  Those affected may have many years of excessive sleepiness
                  before seeking any treatment. Medication, good sleep hygiene,
                  and changes in lifestyle are the primary treatment modalities
                  for narcolepsy.
                </p>
                <ul className="list-disc pl-5 space-y-2 text-sm mt-3">
                  <li>
                    Scheduling 20-30 minute naps at specific times throughout
                    the day can help reduce the uncontrollable urge to sleep at
                    undesirable times with fewer disruptions to a person’s daily
                    schedule.
                  </li>
                  <li>
                    Avoiding heavy meals, alcohol, caffeine, and nicotine also
                    help provide relief from this condition.
                  </li>
                  <li>
                    Maintaining a healthy diet and regular exercise is also
                    beneficial for managing narcolepsy symptoms.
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

export default NarcolepsySection;
