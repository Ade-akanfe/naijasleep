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
    <section className="bg-emerald-50/60 py-12">
      <div className="mx-auto max-w-6xl px-6 text-center sm:px-10">
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: false, amount: 0.5 }}
          className="mb-10 text-2xl font-bold text-emerald-900 sm:text-3xl"
        >
          Trusted by wellness communities
        </motion.h3>

        <div className="flex flex-wrap items-center justify-center gap-8">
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
              className="h-24 w-auto rounded-xl p-3 shadow-sm transition duration-300 hover:grayscale-0"
            >
              <Image
                src={src}
                alt={`Brand ${i + 1}`}
                width={500}
                height={508}
                className="h-full w-full object-contain bg-green-500"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
