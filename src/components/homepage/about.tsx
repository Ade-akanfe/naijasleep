"use client";

import { motion, useInView, easeOut } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: easeOut },
};

export default function AboutSection() {
  const imageRef = useRef(null);
  const isInView = useInView(imageRef, {
    margin: "-100px",
    once: false,
  });

  return (
    <section className="bg-white w-full flex justify-center items-center ">
      <div className="w-[100%]  xl:w-[90%] text-gray-800 px-6 sm:px-10 py-10 lg:py-20">
        <motion.h2
          {...fadeInUp}
          className="text-3xl text-center sm:text-4xl font-bold text-purple-800 scroll-mt-24"
          id="about" // Anchor target and scroll spacing
        >
          About Us
        </motion.h2>

        <div className="w-[98%] 2xl:w-[100%] mx-auto flex flex-col lg:flex-row gap-12 mt-10 items-center justify-center">
          {/* Image Section */}
          <div className="w-full lg:w-1/3">
            <motion.div
              ref={imageRef}
              animate={{
                opacity: isInView ? 1 : 0,
                y: isInView ? 0 : 50,
              }}
              transition={{ duration: 0.6, ease: easeOut }}
              className="sticky top-28"
            >
              <div className="w-full max-w-md mx-auto bg-gradient-to-br from-purple-100 to-white rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/doctor-1.jpg"
                  alt="Sleep Clinic Team"
                  width={800}
                  height={800}
                  className="w-full h-auto object-cover"
                />
              </div>
            </motion.div>
          </div>

          {/* Text Section */}
          <div className="w-full lg:w-2/3 space-y-10">
            <motion.div {...fadeInUp} transition={{ delay: 0.2 }}>
              <h3 className="text-xl sm:text-2xl font-semibold mb-4">
                Why choose Sleep & Wellness Institute of Texas (SWITexas)?
              </h3>
              <p className="text-lg leading-relaxed">
                Discover our unique edge — it’s our commitment to your health.
                We specialize in offering comprehensive treatment and solutions
                for individuals struggling with sleep disorders and wellness. We
                understand that adequate sleep and wellness are essential for
                overall health and well-being.
              </p>
            </motion.div>

            <motion.div {...fadeInUp} transition={{ delay: 0.4 }}>
              <h4 className="text-xl font-semibold text-purple-700 mb-2">
                Team of Experts
              </h4>
              <p className="text-lg leading-relaxed">
                We address various sleep conditions such as insomnia, sleep
                apnea, restless leg syndrome, and narcolepsy. By utilizing the
                latest advancements in medical technology and therapies, we aim
                to improve the quality and duration of our patients’ sleep.
              </p>
            </motion.div>

            <motion.div {...fadeInUp} transition={{ delay: 0.6 }}>
              <h4 className="text-xl font-semibold text-purple-700 mb-2">
                Tailored Programs
              </h4>
              <p className="text-lg leading-relaxed">
                We recognize that every individual’s journey is unique, so our
                team works closely with each patient to develop a personalized
                plan based on their specific needs and goals.
              </p>
            </motion.div>

            <motion.div {...fadeInUp} transition={{ delay: 0.8 }}>
              <h4 className="text-xl font-semibold text-purple-700 mb-2">
                Experienced Staff
              </h4>
              <p className="text-lg leading-relaxed">
                Our experienced staff is dedicated to providing compassionate
                care, guiding patients through their treatment journey, and
                helping them achieve their sleep and wellness goals.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
