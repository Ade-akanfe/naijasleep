"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const CTASection = () => {
  const { ref, inView } = useInView({ triggerOnce: false, threshold: 0.2 });

  return (
    <section className="w-full bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.12),_rgba(255,255,255,0.98)_40%,_#f0fdf4_100%)] px-4 py-10 lg:py-16" ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-10 overflow-hidden rounded-[2rem] border border-emerald-100 bg-white p-6 shadow-[0_30px_80px_-40px_rgba(16,185,129,0.45)] sm:p-10 lg:flex-row"
      >
        <div className="w-full text-center lg:w-1/2 lg:text-left">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">Start your reset</p>
          <h2 className="mb-4 text-3xl font-black leading-snug text-slate-900 sm:text-4xl md:text-5xl">
            Ready to feel rested and renewed?
          </h2>
          <p className="mx-auto mb-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg md:text-xl lg:mx-0">
            Schedule your consultation today and take the first step toward deeper sleep,
            better energy, and a more balanced life.
          </p>
          <Link
            href="/bookings"
            className="inline-block rounded-full bg-gradient-to-r from-emerald-600 to-green-500 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-200 transition hover:-translate-y-0.5 hover:shadow-xl sm:text-base"
          >
            Book Appointment
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
          className="w-full lg:w-1/2"
        >
          <div className="relative min-h-72 w-full overflow-hidden rounded-[1.5rem] bg-slate-950 shadow-xl sm:min-h-80">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(16,185,129,0.25),transparent_32%),linear-gradient(135deg,#020617,#064e3b)]" />
            <div className="relative flex h-full min-h-72 items-end p-7 sm:min-h-80 sm:p-9">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-300">
                  Center for Sleep and Wellness
                </p>
                <h3 className="mt-2 max-w-sm text-3xl font-black leading-tight text-white">
                  Better sleep starts with a conversation.
                </h3>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default CTASection;
