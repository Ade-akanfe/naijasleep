"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import Link from "next/link";

export default function AuthLandingPage() {
  return (
    <main className="w-full bg-white">
      {/* Hero Section */}
      <section className="relative w-full h-[80vh] bg-gray-700 text-white flex items-center justify-center overflow-hidden">
        {/* Background Image with Zoom Animation */}
        <motion.div
          initial={{ scale: 1 }}
          animate={{ scale: 1.1 }}
          transition={{ duration: 8, repeat: Infinity, repeatType: "reverse" }}
          className="absolute inset-0"
        >
          <Image
            src="https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg"
            alt="Auth Hero"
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
            className="text-4xl md:text-5xl 2xl:text-[80px] font-bold"
          >
            Welcome Back
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="text-lg md:text-xl xl:text-[30px] mt-4 max-w-xl mx-auto"
          >
            Login to continue and explore better sleep solutions.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 1 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mt-8"
          >
            <Link
              href="/auth#signin"
              className="bg-emerald-700 hover:bg-emerald-800 px-8  py-3 rounded-lg font-semibold shadow-sm transition"
            >
              Sign In
            </Link>
            <Link
              href="/signup"
              className="bg-white text-emerald-700 hover:bg-emerald-50 px-6 py-3 rounded-lg font-semibold shadow-sm transition"
            >
              Create Account
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </main>
  );
}
