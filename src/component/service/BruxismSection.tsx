"use client";

import Image from "next/image";
import { Section } from "../section";
import { BulletList } from "./bullet";

const BruxismSection = () => {
  return (
    <section className="bg-[#fafafa] py-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* Image */}
        <div className="w-full relative overflow-hidden rounded-3xl shadow-xl border border-gray-200">
          <Image
            src="https://switexas.com/wp-content/uploads/2023/09/bruxism.png"
            alt="Bruxism"
            height={1080}
            width={3000}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />
        </div>

        {/* Intro Content */}
        <div className="w-full text-[#222] font-serif leading-relaxed text-[17px] space-y-7">
          <h2 className="text-5xl font-extrabold font-sans text-gray-900 leading-tight mb-6">
            Bruxism (Teeth Grinding)
          </h2>

          <p>
            Bruxism or teeth grinding is a condition caused by the involuntary
            movement of jaw muscles and joints that grind or clench the upper
            and lower teeth together throughout the day or during sleep. In
            patients with sleep-related bruxism, the problem is harder to
            correct because of repeated patterns during sleep that can cause
            severe and permanent damage to healthy teeth.
          </p>

          <p>
            Risk factors include obstructive sleep apnea, loud snoring, alcohol
            use, caffeine, and smoking.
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
                <Section title="What Are Teeth Grinding Symptoms?" />
                <p className="text-sm mb-3">
                  The most common symptoms related to sleep bruxism include
                  facial pain, headaches, and worn-down teeth. If left
                  uncorrected, prolonged grinding can cause severe nerve damage
                  and enamel wear.
                </p>
                <BulletList
                  items={[
                    "Jaw or face pain and soreness",
                    "Increased tooth sensitivity to hot and cold",
                    "Flattened, fractured, chipped, or loose teeth",
                    "Indentations on tongue",
                    "Severe headaches originating from the temples",
                    "Insomnia",
                    "Eating disorders",
                    "Depression",
                    "Anxiety, stress, and tension",
                  ]}
                />
              </div>

              {/* Diagnosis Card */}
              <div className="flex-1 min-w-[300px] max-w-[380px] bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
                <Section title="How is Teeth Grinding Diagnosed?" />
                <p className="text-sm">
                  Sleep-related bruxism can be diagnosed through an oral exam to
                  check for jaw tenderness, tooth wear, broken or misaligned
                  teeth, and X-rays to assess bone structure and cheek lining.
                </p>
              </div>

              {/* Treatment Card */}
              <div className="flex-1 min-w-[300px] max-w-[380px] bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
                <Section title="What Treatments Are Available?" />
                <ul className="list-disc pl-5 space-y-2 text-sm">
                  <li>
                    <strong>Psychological Treatment:</strong> Cognitive
                    Behavioral Therapy (CBT) for stress, anxiety, and anger
                    management.
                  </li>
                  <li>
                    <strong>Mouth Guards & Splints:</strong> Custom-fitted
                    occlusal splints reduce grinding and prevent permanent
                    damage to teeth.
                  </li>
                  <li>
                    <strong>Medication:</strong> Pain relief (NSAIDs like
                    ibuprofen), antibiotics, or prescription medications for
                    severe cases.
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

export default BruxismSection;
