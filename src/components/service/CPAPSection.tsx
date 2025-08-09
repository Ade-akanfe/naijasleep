"use client";

import Image from "next/image";
import { Section } from "../section";
import { BulletList } from "./bullet";

const CPAPSection = () => {
  return (
    // <>Ademola</>
    <section className="bg-[#fafafa] py-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* Image */}
        <div className="w-full relative overflow-hidden rounded-3xl shadow-xl border border-gray-200">
          <Image
            src="https://switexas.com/wp-content/uploads/2023/09/cpap.png"
            alt="CPAP Therapy"
            height={3000}
            width={3000}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />
        </div>

        {/* Intro Content */}
        <div className="w-full text-[#222] font-serif leading-relaxed text-[17px] space-y-7">
          <h2 className="text-5xl font-extrabold font-sans text-gray-900 leading-tight mb-6">
            CPAP Therapy
          </h2>

          <p>
            Continuous positive airway pressure (CPAP) therapy is an effective
            solution that helps patients with sleep apnea achieve quality sleep
            by delivering a pressurized supply of oxygen throughout the night.
            When used routinely, CPAP can help improve the overall quality of
            sleep and minimize daytime symptoms such as early morning headaches,
            excessive daytime fatigue, poor concentration, depression,
            irritability, and sleepiness during normal day routine activities.
          </p>
        </div>
      </div>

      {/* Cards Section */}
      <section className="bg-[#fafafa] lg:px-6 w-full flex justify-center mt-10">
        <div className="max-w-7xl w-full flex flex-col items-start">
          <div className="w-full text-[#222] font-serif leading-relaxed text-[17px]">
            <div className="w-full flex flex-wrap gap-6 justify-between">
              {/* CPAP Need Card */}
              <div className="flex-1 min-w-[300px] max-w-[380px] bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
                <Section title="How Do I Know If I Need CPAP?" />
                <p className="text-sm mb-3">
                  We offer a comprehensive approach to the treatment and care of
                  patients with sleep apnea. One of the most effective ways to
                  determine if you have sleep apnea is by participating in a
                  sleep study.
                </p>
                <p className="text-sm">The study measures:</p>
                <BulletList
                  items={[
                    "Heart rate",
                    "Eye movements",
                    "Breathing patterns",
                    "Brain waves",
                    "Oxygen levels",
                    "Apnea-hypopnea index",
                    "Leg movements",
                  ]}
                />
                <p className="text-sm mt-3">
                  Data from this test helps our team determine the type and
                  severity of your sleep apnea.
                </p>
              </div>

              {/* CPAP Fitting Process */}
              <div className="flex-1 min-w-[300px] max-w-[380px] bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
                <Section title="How Does CPAP Fitting Work?" />
                <p className="text-sm mb-3">
                  After diagnosis, your journey to better sleep starts with a
                  CPAP specialist who will:
                </p>
                <BulletList
                  items={[
                    "Help you select the most comfortable mask design",
                    "Show you how the machine functions",
                    "Explain proper device usage",
                  ]}
                />
                <p className="text-sm mt-3">
                  Once trained and fitted, you can take your unit home the same
                  day. Our experts are always available by phone to assist you.
                </p>
              </div>

              {/* Maintenance & Support */}
              <div className="flex-1 min-w-[300px] max-w-[380px] bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
                <Section title="Maintenance & Ongoing Support" />
                <p className="text-sm">
                  We make it easy to maintain and replace critical components of
                  your device, no matter where you are. Our specialists will
                  provide:
                </p>
                <BulletList
                  items={[
                    "Cleaning instructions for your device",
                    "Maintenance schedule for optimal function",
                    "Support for replacing parts as needed",
                  ]}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </section>
  );
};

export default CPAPSection;
