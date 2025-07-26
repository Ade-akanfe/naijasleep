"use client";

import { Section } from "../section";
import { BulletList } from "./bullet";
import Image from "next/image";

const SnoringSection = () => {
  return (
    <section className="bg-[#fafafa] py-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* Image */}
        <div className="w-full relative overflow-hidden rounded-3xl shadow-xl border border-gray-200">
          <Image
            src="https://switexas.com/wp-content/uploads/2023/09/snoring.png"
            alt="Snoring"
            height={3000}
            width={3000}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />
        </div>

        {/* Content */}
        <div className="w-full text-[#222] font-serif leading-relaxed text-[17px] space-y-7">
          <h2 className="text-5xl font-extrabold font-sans text-gray-900 leading-tight mb-6">
            Snoring
          </h2>

          <p>
            Snoring is the noise that occurs when the flow of air from the mouth
            or nose to your lungs makes the tissues of your throat vibrate
            during sleep. Vibrations can be severe, leading to loud sounds that
            may make it hard for you and your partner to sleep peacefully.
            Almost 90 million American adults suffer from this sleep disorder.
            It may have untoward effects on both you and your partner.
          </p>

          <Section title="Why Do I Snore?" />
          <p>
            As you sleep, the muscles in your throat relax, causing your tongue
            to fall back and your throat to narrow. This narrowing leads to
            vibrations in the soft palate and uvula, producing the loud snoring
            sounds. A narrower airway causes stronger vibrations—and louder
            snoring.
          </p>
        </div>
      </div>

      {/* Cards Section */}
      <section className="bg-[#fafafa] px-6 w-full flex justify-center">
        <div className="max-w-7xl w-full flex flex-col items-start">
          <div className="w-full text-[#222] font-serif leading-relaxed text-[17px] space-y-7">
            <div className="pt-10 w-full flex flex-wrap gap-6 justify-between">
              {/* Health Risks Card */}
              <div className="flex-1 min-w-[300px] max-w-[380px] bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
                <Section title="Does Snoring Pose Any Health Risks?" />
                <ul className="list-disc pl-5 space-y-2 text-sm">
                  <li>
                    Long interruptions in breathing (over 10 seconds) due to
                    blocked airways.
                  </li>
                  <li>Frequent night awakenings—even without noticing them.</li>
                  <li>Light sleep, making it hard to feel rested.</li>
                  <li>
                    Strain on the heart, high blood pressure, and higher risk of
                    heart attack or stroke.
                  </li>
                  <li>
                    Poor quality sleep leads to daytime fatigue and impacts
                    quality of life.
                  </li>
                </ul>
              </div>

              {/* Diagnosis Card */}
              <div className="flex-1 min-w-[300px] max-w-[380px] bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
                <Section title="How Is It Diagnosed?" />
                <BulletList
                  items={[
                    "High blood pressure or multiple medications needed to control it",
                    "Heart attack",
                    "Irregular heartbeat",
                    "Congestive heart failure",
                    "Diabetes mellitus",
                    "Stroke",
                  ]}
                />
                <p className="text-sm mt-3">
                  Diagnosis often begins with awareness from your partner,
                  family history, or chronic poor sleep. A sleep study is
                  recommended to identify if snoring is caused by sleep apnea or
                  another disorder.
                </p>
              </div>

              {/* Treatment Card */}
              <div className="flex-1 min-w-[300px] max-w-[380px] bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
                <Section title="How to Stop Snoring" />
                <ul className="list-disc pl-5 space-y-2 text-sm">
                  <li>Treat any underlying sleep apnea.</li>
                  <li>Lose weight if you&apos;re overweight.</li>
                  <li>Quit smoking.</li>
                  <li>Sleep on your side instead of your back.</li>
                  <li>Avoid alcohol and sedatives before bedtime.</li>
                  <li>
                    Use nasal strips, decongestants, or steroid sprays if you
                    have nasal blockage.
                  </li>
                  <li>
                    Try external nasal devices like nasal strips or nasal disks.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Optional FAQ Accordion */}
      {/* You can uncomment this section if you want to reuse the accordion FAQ pattern */}
      {/* <div className="max-w-3xl mx-auto mt-20 space-y-4">
        {faq.map((item, i) => (
          <Accordion key={i} title={item.title} content={item.content} />
        ))}
      </div> */}
    </section>
  );
};

export default SnoringSection;
