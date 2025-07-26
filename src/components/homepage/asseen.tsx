"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function AsSeen() {
  const logos = [
    "https://s0.wp.com/wp-content/themes/pub/startfit/assets/images/logo5.png",
    "https://s0.wp.com/wp-content/themes/pub/startfit/assets/images/logo4.png",
    "https://s0.wp.com/wp-content/themes/pub/startfit/assets/images/logo3.png",
    "https://s0.wp.com/wp-content/themes/pub/startfit/assets/images/logo2.png",
    "https://s0.wp.com/wp-content/themes/pub/startfit/assets/images/logo1.png",
  ];

  return (
    <section className="bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-6 sm:px-10 text-center">
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: false, amount: 0.5 }}
          className="text-2xl sm:text-3xl font-bold text-gray-800 mb-10"
        >
          As Seen On
        </motion.h3>

        <div className="flex flex-wrap justify-center items-center gap-8">
          {logos.map((src, i) => (
            <motion.div
              key={i}
              whileInView={{
                scale: [1, 1.1, 1],
                opacity: [1, 0.7, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatType: "loop",
                delay: i * 0.2,
              }}
              viewport={{ once: false, amount: 0.5 }}
              className="h-12 w-auto grayscale hover:grayscale-0 transition duration-300 bg-gray-500"
            >
              <Image
                src={src}
                alt={`Brand ${i + 1}`}
                width={120}
                height={48}
                className="object-contain h-full w-auto"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
