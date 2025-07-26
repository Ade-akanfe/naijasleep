"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { motion, useAnimation, Variants } from "framer-motion";
import { useInView } from "react-intersection-observer";

const slideIn: Variants = {
  hidden: { opacity: 0, x: -50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] },
  },
};

const fadeIn: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] },
  },
};

const AboutPage = () => {
  const [ref1, inView1] = useInView({ triggerOnce: true, threshold: 0.2 });
  const [ref2, inView2] = useInView({ triggerOnce: true, threshold: 0.2 });
  const [ref3, inView3] = useInView({ triggerOnce: true, threshold: 0.2 });

  const controls1 = useAnimation();
  const controls2 = useAnimation();
  const controls3 = useAnimation();

  useEffect(() => {
    if (inView1) controls1.start("visible");
    if (inView2) controls2.start("visible");
    if (inView3) controls3.start("visible");
  }, [inView1, inView2, inView3, controls1, controls2, controls3]);

  return (
    <div className="w-full">
      {/* Header Slide */}
      <div className="w-full h-[80vh] sm:h-[80vh] lg:h-[90vh] xl:h-[100vh] 2xl:h-[100vh] relative overflow-hidden">
        <Image
          src="/images/slide-1.jpg"
          fill
          priority
          alt="Slide background"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-white text-center px-4">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={slideIn}
            className="px-6"
          >
            <h1 className="text-[30px] leading-10 md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4">
              About Our Providers
            </h1>
            <p className="text-base sm:text-lg md:text-xl max-w-2xl mx-auto">
              Meet the professionals behind Sleep & Wellness Institute of Texas
            </p>
          </motion.div>
        </div>
      </div>

      {/* Provider 1 */}
      <motion.section
        ref={ref1}
        initial="hidden"
        animate={controls1}
        variants={fadeIn}
        className="max-w-5xl mx-auto px-4 py-12 md:py-20"
      >
        <div className="flex flex-col md:flex-row gap-8 items-center">
          <div className="w-full md:w-1/2">
            <Image
              src="https://switexas.com/wp-content/uploads/2023/11/dr_olatunji_olaoye.jpeg"
              width={500}
              height={600}
              alt="Dr. Olatunji Olaoye"
              className="rounded-2xl shadow-lg object-cover w-full"
            />
          </div>
          <div className="w-full md:w-1/2">
            <h2 className="text-2xl md:text-3xl font-bold text-purple-700 mb-4">
              Olatunji S Olaoye, MD FACP dABSM dABOM
            </h2>
            <p className="text-gray-700 mb-4">
              Dr. Olatunji S. Olaoye is a fellowship-trained Sleep Medicine
              Specialist with over 18 years of experience and board
              certifications in Internal Medicine, Sleep Medicine, and Obesity
              Medicine.
            </p>
            <p className="text-gray-700 mb-4">
              He treats sleep apnea, narcolepsy, restless leg syndrome, chronic
              insomnia, and more. Dr. Olaoye completed his residency in
              Cleveland and fellowship in Wisconsin.
            </p>
            <p className="text-gray-700 mb-4">
              He is known for his compassionate, respectful approach and enjoys
              soccer, ping-pong, and reading.
            </p>
            <Link
              href="#"
              className="inline-block mt-4 bg-purple-700 hover:bg-purple-600 text-white px-6 py-2 rounded-full transition"
            >
              Schedule Appointment
            </Link>
          </div>
        </div>
      </motion.section>

      {/* Provider 2 */}
      <motion.section
        ref={ref2}
        initial="hidden"
        animate={controls2}
        variants={fadeIn}
        className="max-w-5xl mx-auto px-4 pb-20"
      >
        <div className="flex flex-col-reverse md:flex-row gap-8 items-center">
          <div className="w-full md:w-1/2">
            <h2 className="text-2xl md:text-3xl font-bold text-purple-700 mb-4">
              Idowu O. – RN, MSN, Nurse Practitioner
            </h2>
            <p className="text-gray-700 mb-4">
              Ms ID is a compassionate and holistic healthcare provider focused
              on patient-centered care and preventive health.
            </p>
            <p className="text-gray-700 mb-4">
              She builds strong relationships with patients through open
              communication and empowers them to make informed decisions about
              their wellness.
            </p>
            <Link
              href="#"
              className="inline-block mt-4 bg-purple-700 hover:bg-purple-600 text-white px-6 py-2 rounded-full transition"
            >
              Schedule Appointment
            </Link>
          </div>
          <div className="w-full md:w-1/2">
            <Image
              src="https://switexas.com/wp-content/uploads/2023/11/idowu_n.jpeg?w=819"
              width={500}
              height={600}
              alt="Idowu O."
              className="rounded-2xl shadow-lg object-cover w-full"
            />
          </div>
        </div>
      </motion.section>
    </div>
  );
};

export default AboutPage;
