"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import HomeHeader from "../homepage/header";
import { motion, AnimatePresence } from "framer-motion";

const images = ["/images/slide-3.jpg", "/images/slide-2.jpg"];

const ServiceLandingPage = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="w-full bg-white flex justify-center flex-col items-center">
      <div className="w-full bg-gray-50">
        <HomeHeader />
      </div>

      {/* Hero Section - Image Left, Text Right */}
      <section className="w-full xl:w-[90%] flex flex-col md:flex-row items-center justify-between px-4 md:px-12 py-12 bg-gray-100">
        {/* Image Left with animation */}
        <div className="w-full md:w-1/2 relative h-64 md:h-[500px] overflow-hidden rounded-xl shadow-md">
          <AnimatePresence mode="wait">
            <motion.div
              key={images[current]}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
              className="absolute inset-0"
            >
              <Image
                src={images[current]}
                alt="Slide"
                layout="fill"
                objectFit="cover"
                priority
                className="object-top rounded-xl"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Text Right with slide-in animation */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="w-full md:w-1/2 mt-8 md:mt-0 md:pl-12 text-center md:text-left"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-purple-700 mb-4">
            Sleep & Wellness Institute
          </h1>
          <p className="text-lg text-gray-700 mb-6 leading-relaxed">
            Better Sleep. Better Health. Better Life. Explore expert solutions
            for sleep disorders like Sleep Apnea, Insomnia, Narcolepsy, and
            more.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            className="px-6 py-3 bg-purple-700 text-white rounded-lg hover:bg-purple-800 transition"
          >
            Explore Our Services
          </motion.button>
        </motion.div>
      </section>
    </main>
  );
};

export default ServiceLandingPage;
