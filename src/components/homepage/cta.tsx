"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const CTASection = () => {
  const { ref, inView } = useInView({ triggerOnce: false, threshold: 0.2 });

  return (
    <section className="w-full bg-gray-100 px-4 py-10 lg:py-16" ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full xl:w-[80%] max-w-screen-[90%] mx-auto flex flex-col lg:flex-row items-center justify-between gap-10 rounded-3xl shadow-lg overflow-hidden bg-white p-6 sm:p-10"
      >
        {/* Left: Text Content */}
        <div className="w-full lg:w-1/2 text-center lg:text-left">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-4 leading-snug">
            Ready to Get Help?
          </h2>
          <p className="text-gray-600 text-base sm:text-lg md:text-xl mb-6 max-w-xl mx-auto lg:mx-0">
            Schedule your virtual appointment today and take the first step
            toward better sleep and wellness.
          </p>
          <Link
            href="#"
            className="inline-block bg-purple-700 hover:bg-purple-600 text-white px-8 py-3 rounded-full font-semibold text-sm sm:text-base transition-all duration-300"
          >
            Book Appointment
          </Link>
        </div>

        {/* Right: Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={
            inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }
          }
          transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
          className="w-full lg:w-1/2"
        >
          <Image
            src="/wp-content/uploads/2023/09/pexels-photo-6589009.jpeg"
            alt="Virtual Appointment"
            width={800}
            height={600}
            className="w-full h-auto rounded-2xl object-cover shadow-md"
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default CTASection;
