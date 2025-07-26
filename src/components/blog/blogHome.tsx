"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import HomeHeader from "../homepage/header";

export default function BlogLandingPage() {
  return (
    <main className="w-full bg-white">
      {/* Hero Section */}
      <HomeHeader />
      <section className="relative w-full h-96 md:h-[500px] bg-gray-700 text-white flex items-center justify-center overflow-hidden">
        {/* Background Image with Zoom Animation */}
        <motion.div
          initial={{ scale: 1 }}
          animate={{ scale: 1.1 }}
          transition={{ duration: 8, repeat: Infinity, repeatType: "reverse" }}
          className="absolute inset-0"
        >
          <Image
            src="https://switexas.com/wp-content/uploads/2023/09/pexels-photo-7241292.jpeg"
            alt="Blog Hero"
            fill
            className="object-cover opacity-70"
            priority
          />
        </motion.div>

        {/* Text Animation */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 text-center px-4"
        >
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-4xl md:text-5xl font-bold"
          >
            Sleep & Wellness Blog
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="text-lg md:text-xl mt-4 max-w-xl mx-auto"
          >
            Expert insights on sleep, health, and lifestyle for better living.
          </motion.p>
        </motion.div>
      </section>
    </main>
  );
}
