"use client";

import Image from "next/image";
import { Section } from "../section";
import { BulletList } from "./bullet";

const SleepStudySection = () => {
  return (
    <section className="bg-[#fafafa] py-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* Image */}
        <div className="w-full relative overflow-hidden rounded-3xl shadow-xl border border-gray-200">
          <Image
            src="https://switexas.com/wp-content/uploads/2023/09/sleep-study.png"
            alt="Sleep Study"
            height={3000}
            width={3000}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />
        </div>

        {/* Intro Content */}
        <div className="w-full text-[#222] font-serif leading-relaxed text-[17px] space-y-7">
          <h2 className="text-5xl font-extrabold font-sans text-gray-900 leading-tight mb-6">
            Sleep Study
          </h2>

          <p>
            If you have trouble falling and staying asleep or if you have trouble functioning during
            the day because of fatigue, you may be a good candidate for a sleep study at our lab.
            Sleep studies are non-invasive and completely painless. The sleep lab is set up with
            private, attractively designed rooms for patients, and a technologist will gather data
            from sensors that are gently applied to your skin.
          </p>

          <p>
            During the study, the technologist will stay in a centralized control room to measure
            body functions such as heart rate, eye movements, breathing patterns, brain waves,
            oxygen levels, apnea-hypopnea index, and leg movements. This data will allow your sleep
            specialist to diagnose your condition and initiate treatment.
          </p>
        </div>
      </div>

      {/* Cards Section */}
      <section className="bg-[#fafafa] lg:px-6 w-full flex justify-center mt-10">
        <div className="max-w-7xl w-full flex flex-col items-start">
          <div className="w-full text-[#222] font-serif leading-relaxed text-[17px]">
            <div className="w-full flex flex-wrap gap-6 justify-between">
              {/* Appointment Criteria */}
              <div className="flex-1 min-w-[300px] max-w-[380px] bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
                <Section title="How Do I Know If I Should Make an Appointment?" />
                <p className="text-sm mb-3">
                  The National Institutes of Health estimates that 50 to 70 million Americans have
                  chronic sleep disorders or intermittent sleep problems that affect their health.
                </p>
                <p className="text-sm">
                  We perform a variety of sleep tests and diagnose conditions such as:
                </p>
                <BulletList
                  items={[
                    "Sleep apnea",
                    "Narcolepsy",
                    "Restless Leg Syndrome (RLS)",
                    "Parasomnias (e.g., sleepwalking)",
                  ]}
                />
              </div>

              {/* What to Expect */}
              <div className="flex-1 min-w-[300px] max-w-[380px] bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
                <Section title="What Can I Expect from a Sleep Disorder Test?" />
                <p className="text-sm mb-3">
                  You will arrive at our lab between 7pm and 9pm. A technologist will attach sensors
                  to your head, chest, abdomen, and legs. This process takes about 45 minutes and is
                  completely painless.
                </p>
                <ul className="list-disc pl-5 space-y-2 text-sm">
                  <li>You can move comfortably and use the restroom at any time.</li>
                  <li>If you can’t fall asleep, a sleep medication may be provided.</li>
                  <li>The study ends around 6am. We’ll remove sensors and offer coffee/snack.</li>
                </ul>
              </div>

              {/* At-Home Testing */}
              <div className="flex-1 min-w-[300px] max-w-[380px] bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
                <Section title="Can I Take the Test at Home?" />
                <p className="text-sm mb-3">
                  In some cases, you can take a simplified sleep apnea test at home. This option is
                  less detailed than a lab study but may be sufficient for diagnosis.
                </p>
                <BulletList
                  items={[
                    "Measures heart rate, oxygen levels, airflow, and chest movement",
                    "Device used for 1-2 nights at home",
                    "Data reviewed by our lab technologists",
                  ]}
                />
              </div>
            </div>

            {/* Results */}
            <div className="pt-10 w-full flex flex-wrap gap-6 justify-start">
              <div className="flex-1 min-w-[300px] max-w-[380px] bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
                <Section title="How Do I Get My Results?" />
                <p className="text-sm">
                  Our doctors will review your results and notify you. You can return for a
                  consultation or have results sent to your referring physician. At this point, we
                  will discuss your treatment plan and ongoing care options.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </section>
  );
};

export default SleepStudySection;
