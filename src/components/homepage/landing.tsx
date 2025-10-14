"use client";

import Image from "next/image";
import Link from "next/link";
import HomeHeader from "./header";
import TypewriterText from "@/components/typewritter";
import { motion } from "framer-motion";
import { MdArrowOutward } from "react-icons/md";

export default function LandingHomePage() {
  return (
    <div className="h-auto lg:h-[100vh] text-gray-900 bg-gray-200 flex flex-col justify-center items-center">
      {/* Navbar */}
      <HomeHeader />

      {/* Hero Section */}
      <main className="w-full xl:w-[90%] h-auto lg:h-11/12 lg:max-h-[calc(100vh-5rem)] justify-center items-center px-6 sm:px-10 py-10 lg:py-16 flex flex-col lg:flex-row gap-10 bg-gray-200">
        {/* Top image for small screens */}
        <div className="w-full max-w-3xl rounded-3xl overflow-hidden shadow-lg lg:hidden">
          <Image
            src="https://switexas.com/wp-content/uploads/2023/09/pexels-photo-6976597.jpeg"
            alt="Doctor with patient"
            width={1500}
            height={1500}
            priority
            unoptimized
            className="w-full h-auto object-cover"
          />
        </div>

        {/* Left Text */}
        <div className="w-full text-center lg:text-left">
          <h1 className="text-4xl sm:text-5xl 2xl:text-[3.5rem] font-bold leading-tight ">
            <TypewriterText
              text="We partner with you every step of your wellness journey!"
              className="text-purple-800 px-2 rounded-md lg:text-[40px] xl:text-[50px]"
            />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="text-gray-700 text-lg xl:text-[20px] mb-8 leading-relaxed font-light max-w-2xl my-11"
          >
            Welcome to our{" "}
            <span className="text-purple-800 font-semibold">
              Sleep and Wellness Clinic
            </span>
            , where your journey to better health begins with a good night’s
            sleep. We specialize in{" "}
            <span className="text-purple-700 font-medium">
              comprehensive sleep care
            </span>{" "}
            and{" "}
            <span className="text-purple-700 font-medium">
              holistic wellness solutions
            </span>
            , designed to help you achieve optimal physical and mental
            well-being.
          </motion.p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Link
              href="/bookings"
              className="bg-purple-800 text-[15px] hover:bg-purple-600 text-white px-3 xl:px-6 py-3 rounded-full font-semibold flex items-center gap-2 justify-center"
            >
              Book Appointment <MdArrowOutward className="" size={18} />
            </Link>
            <Link
              href="/services"
              className="border text-[15px] border-purple-300 hover:bg-gray-100 px-3 xl:px-6 py-3 rounded-full font-semibold flex items-center gap-2 justify-center text-purple-800"
            >
              Explore Our Services <MdArrowOutward className="" size={18} />
            </Link>
          </div>
        </div>

        {/* Right image for large screens only */}
        <div className="rounded-3xl overflow-hidden shadow-lg w-full max-w-3xl h-full hidden lg:block">
          <Image
            src="https://switexas.com/wp-content/uploads/2023/09/pexels-photo-6976597.jpeg"
            alt="Doctor with patient"
            width={1500}
            height={1500}
            className="w-full h-full object-cover"
          />
        </div>
      </main>
    </div>
  );
}
