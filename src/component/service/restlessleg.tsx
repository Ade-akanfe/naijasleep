"use client";

import Image from "next/image";
import { Section } from "../section";
import { BulletList } from "./bullet";

const RestlessLegSection = () => {
  return (
    <section className="bg-[#fafafa] py-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* Image */}
        <div className="w-full relative overflow-hidden rounded-3xl shadow-xl border border-gray-200">
          <Image
            src="https://switexas.com/wp-content/uploads/2023/09/restless-leg-syndrome.png"
            alt="Restless Leg Syndrome"
            height={3000}
            width={3000}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />
        </div>

        {/* Intro Content */}
        <div className="w-full text-[#222] font-serif leading-relaxed text-[17px] space-y-7">
          <h2 className="text-5xl font-extrabold font-sans text-gray-900 leading-tight mb-6">
            Restless Leg Syndrome (RLS)
          </h2>

          <p>
            Restless Leg Syndrome (RLS) is an uncomfortable feeling or sensation
            in the legs that is relieved by moving or stimulating the legs.
            Through movement, the individual is provided with temporary relief
            and reduction of any pain associated with the disorder. Sensations
            often occur at night and during sleep, but can happen throughout the
            day while the body is at rest, such as while riding in the car,
            watching TV, reading, or lying down. Having a mild case may not
            cause disturbance to your sleep, however, it can lessen your quality
            of sleep making you feel more tired during the day.
          </p>
        </div>
      </div>

      {/* Cards Section */}
      <section className="bg-[#fafafa] lg:px-6 w-full flex justify-center mt-10 ">
        <div className="max-w-7xl w-full flex flex-col items-start">
          <div className="w-full text-[#222] font-serif leading-relaxed text-[17px]">
            <div className="w-full flex flex-wrap gap-6 justify-between">
              {/* Signs & Symptoms Card */}
              <div className="flex-1 min-w-[300px] max-w-[380px] bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
                <Section title="What Are the Signs and Symptoms of Restless Leg Syndrome?" />
                <p className="text-sm mb-3">
                  The primary symptom is the uncomfortable sensations felt in an
                  individual’s leg during inactivity. These sensations are
                  paired with an urge to move their legs until the feeling
                  subsides. It may be hard for some to describe the sensations
                  they feel, if they have this disorder they may feel:
                </p>
                <BulletList
                  items={[
                    "Itching",
                    "Crawling",
                    "Burning",
                    "Creeping",
                    "Throbbing",
                    "Pulling",
                    "Tingling",
                    "Flowing",
                  ]}
                />
              </div>

              {/* Causes Card */}
              <div className="flex-1 min-w-[300px] max-w-[380px] bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
                <Section title="What Causes Restless Leg Syndrome?" />
                <p className="text-sm mb-3">
                  In some cases, the cause may be unknown to physicians. It is
                  most commonly known to affect those over the age of 45,
                  however, it can appear in patients at any age. As an
                  individual gets older, the likelihood of having the disorder
                  increases. It also appears more frequently in women than it
                  does in men. Genetics play an important role, having a family
                  member with this disorder means you are more likely to develop
                  it before the age of 45. Other health-related concerns that
                  can be a likely cause are listed below:
                </p>
                <ul className="list-disc pl-5 space-y-2 text-sm">
                  <li>Low iron levels</li>
                  <li>Diabetes</li>
                  <li>Pregnancy</li>
                  <li>Side effect of medication</li>
                </ul>
              </div>

              {/* Health Risks Card */}
              <div className="flex-1 min-w-[300px] max-w-[380px] bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
                <Section title="Are There Any Associated Health Risks?" />
                <p className="text-sm">
                  Most individuals affected with this disorder do not view it as
                  a serious health risk and therefore do not receive treatment.
                  If left untreated, symptoms can become more severe, causing
                  more suffering to the individual and a possibility of
                  acquiring other associated health risks. Those who are
                  severely affected may receive less than 5 hours of sleep at
                  night due to the common interruptions that can occur. Over
                  time the loss of sleep can reduce an individual’s quality of
                  life.
                </p>
              </div>
            </div>

            {/* Additional Cards */}
            <div className="pt-10 w-full flex flex-wrap gap-6 justify-start">
              {/* Diagnosis Card */}
              <div className="flex-1 min-w-[300px] max-w-[380px] bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
                <Section title="How Can Restless Leg Syndrome Be Diagnosed?" />
                <p className="text-sm">
                  In order to receive a diagnosis, you will want to schedule an
                  appointment with a certified sleep doctor where you will
                  receive a physical examination and have a discussion of your
                  medical history. If there is evidence you may be suffering
                  from this disorder a sleep study will be performed at our
                  center. Following the study, your doctor will interpret the
                  data in order to give you an accurate diagnosis.
                </p>
              </div>

              {/* Treatment Card */}
              <div className="flex-1 min-w-[300px] max-w-[380px] bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
                <Section title="What Is The Treatment For Restless Leg Syndrome?" />
                <ul className="list-disc pl-5 space-y-2 text-sm">
                  <li>
                    <strong>Physical Activity:</strong> Having this disorder is
                    often your body’s way of telling you that it needs more
                    movement or less stress throughout the day. Exercise and
                    stress reduction can be leading factors in finding relief.
                    Try developing a simple workout routine to stimulate your
                    body and exert some of that energy. If exercise is not the
                    problem, stress can be a leading factor as well. Try taking
                    a warm bath or get a massage to relax your muscles.
                  </li>
                  <li>
                    <strong>Minimize Stimulants/Chemicals:</strong> Avoiding
                    stimulants and alcohol can greatly increase the
                    effectiveness of your sleep cycle. Try minimizing the amount
                    of caffeine and alcohol you consume throughout the day.
                  </li>
                  <li>
                    <strong>Medication:</strong> For a list of acceptable
                    medications for treating restless leg syndrome, please
                    contact us.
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

export default RestlessLegSection;
