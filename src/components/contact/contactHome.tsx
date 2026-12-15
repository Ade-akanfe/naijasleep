"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaTiktok,
  FaPhone,
  FaFax,
  FaEnvelope,
} from "react-icons/fa";
import {
  MdLocationOn,
  MdAccessTime,
  MdVideocam,
  MdDevices,
  MdHealthAndSafety,
  MdSecurity,
} from "react-icons/md";
import Link from "next/link";
import HomeHeader from "../homepage/header";

// ── Schema ──────────────────────────────────────────────────────────
const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  message: z.string().min(5, "Message must be at least 5 characters"),
});

type FormData = z.infer<typeof formSchema>;

// ── Contact info data ────────────────────────────────────────────────
const contactDetails = [
  {
    icon: <MdLocationOn className="w-4 h-4" />,
    label: "Location & Coverage",
    value: "No. 7 Dakala Street, Off Parakou Crescent, Wuse Zone 2, FCT, Abuja, Nigeria",
    href: null,
  },
  {
    icon: <MdVideocam className="w-4 h-4" />,
    label: "Care Delivery",
    value: "100% Virtual Telehealth (No In-Person Visits)",
    href: null,
  },
  {
    icon: <FaEnvelope className="w-4 h-4" />,
    label: "Email Support",
    value: "admin@naijasleep.com",
    href: "mailto:admin@naijasleep.com",
  },
  {
    icon: <FaPhone className="w-4 h-4" />,
    label: "Phone / Contact",
    value: "07084332261",
    href: "tel:+2347084332261",
  },
  {
    icon: <MdAccessTime className="w-4 h-4" />,
    label: "Operating Hours",
    value: "Mon – Fri: 8:00 AM – 6:00 PM (WAT)",
    href: null,
  },
];

const socials = [
  {
    icon: <FaFacebookF />,
    href: "https://web.facebook.com/profile.php?id=61597003922852",
    label: "Facebook",
    color: "hover:bg-blue-600",
  },
  {
    icon: <FaTiktok />,
    href: "https://www.tiktok.com/@sleepnaija",
    label: "TikTok",
    color: "hover:bg-slate-700",
  },
  {
    icon: <FaTwitter />,
    href: "https://x.com/dr4_sleep?t=alJrQjNGvuK2SIEJVFJTYQ&s=09",
    label: "Twitter / X",
    color: "hover:bg-sky-500",
  },
  {
    icon: <FaInstagram />,
    href: "https://www.instagram.com/sleepdoc22/?igsh=MXd5YWM2Yzh4d2xsMw%3D%3D&utm_source=qr",
    label: "Instagram",
    color: "hover:bg-pink-600",
  },
];

// ── Component ────────────────────────────────────────────────────────
export default function ContactLandingPage() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<FormData>({ resolver: zodResolver(formSchema) });

  const onSubmit = (data: FormData) => {
    console.log("Form Data:", data);
    reset();
  };

  return (
    <main className="w-full bg-white">
      {/* Header */}
      <div className="w-full bg-gray-50">
        <HomeHeader />
      </div>

      {/* ── Hero ──────────────────────────────────────────────────── */}
      <section className="relative w-full overflow-hidden bg-emerald-900 py-20 md:py-28">
        {/* Decorative blobs */}
        <div className="absolute -top-20 -left-20 w-80 h-80 bg-emerald-700/40 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-teal-600/30 rounded-full blur-3xl pointer-events-none" />
        {/* Dot grid */}
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle, #fff 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-block py-1 px-4 rounded-full bg-emerald-500/20 text-emerald-200 border border-emerald-500/30 text-sm font-semibold mb-5 tracking-widest uppercase"
          >
            We&apos;d love to hear from you
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight"
          >
            Get in Touch
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="text-emerald-100/90 text-lg md:text-xl max-w-xl mx-auto leading-relaxed"
          >
            Whether you have questions, need to book an appointment, or simply
            want to learn more — our team is ready to help.
          </motion.p>

          <motion.a
            href="#contact-form"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            whileHover={{ scale: 1.04 }}
            className="inline-block mt-8 px-8 py-3 bg-white text-emerald-900 font-bold rounded-full shadow-lg hover:bg-emerald-50 transition-all duration-200"
          >
            Send a Message
          </motion.a>
        </div>
      </section>

      {/* ── Contact Body ──────────────────────────────────────────── */}
      <section className="max-w-[90%] lg:max-w-7xl mx-auto py-20">
        <div className="grid lg:grid-cols-5 gap-10 items-start">
          {/* LEFT — Info panel (2 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2 flex flex-col gap-6"
          >
            {/* Info card */}
            <div className="bg-emerald-900 rounded-3xl p-8 text-white relative overflow-hidden">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-emerald-700/40 rounded-full blur-2xl pointer-events-none" />
              <div className="relative z-10">
                <h2 className="text-2xl font-black mb-2">
                  Contact Information
                </h2>
                <p className="text-emerald-200/80 text-sm mb-8 leading-relaxed">
                  Reach us through any of the channels below and we&apos;ll
                  respond as soon as possible.
                </p>
                <ul className="space-y-5">
                  {contactDetails.map((item, i) => (
                    <li key={i} className="flex items-start gap-4">
                      <div className="w-8 h-8 bg-emerald-700/50 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                        {item.icon}
                      </div>
                      <div>
                        <p className="text-emerald-300 text-xs font-semibold uppercase tracking-wider mb-0.5">
                          {item.label}
                        </p>
                        {item.href ? (
                          <a
                            href={item.href}
                            className="text-white font-medium text-sm hover:text-emerald-300 transition-colors"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-white font-medium text-sm">
                            {item.value}
                          </p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>

                {/* Socials */}
                <div className="mt-10">
                  <p className="text-emerald-300 text-xs font-semibold uppercase tracking-wider mb-4">
                    Follow Us
                  </p>
                  <div className="flex gap-3">
                    {socials.map((s) => (
                      <Link
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={s.label}
                        className={`w-9 h-9 bg-white/10 ${s.color} rounded-lg flex items-center justify-center text-white transition-all duration-200`}
                      >
                        {s.icon}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* FAQ teaser */}
            <div className="bg-slate-50 border border-slate-100 rounded-3xl p-6">
              <h3 className="font-bold text-slate-800 mb-2">Quick Tip</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                For the fastest response, email us directly at{" "}
                <a
                  href="mailto:naijasleep16@gmail.com"
                  className="text-emerald-600 font-semibold hover:underline"
                >
                  naijasleep16@gmail.com
                </a>{" "}
                or{" "}
                <a
                  href="mailto:admin@naijasleep.com"
                  className="text-emerald-600 font-semibold hover:underline"
                >
                  admin@naijasleep.com
                </a>{" "}
                with your name and preferred callback time.
              </p>
            </div>
          </motion.div>

          {/* RIGHT — Form (3 cols) */}
          <motion.div
            id="contact-form"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-3 bg-white border border-slate-100 rounded-3xl shadow-sm p-8 md:p-10"
          >
            <h2 className="text-2xl font-black text-slate-800 mb-1">
              Send Us a Message
            </h2>
            <p className="text-slate-400 text-sm mb-8">
              Fill in the form below and we&apos;ll get back to you within 1
              business day.
            </p>

            {isSubmitSuccessful && (
              <div className="mb-6 px-5 py-4 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-2xl text-sm font-medium">
                ✅ Message sent successfully! We&apos;ll be in touch shortly.
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              {/* Name + Phone row */}
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                    Full Name <span className="text-rose-400">*</span>
                  </label>
                  <Input
                    {...register("name")}
                    placeholder="e.g. John Adeyemi"
                    className="h-12 rounded-xl border-slate-200 focus:border-emerald-400 focus:ring-emerald-400 text-sm"
                  />
                  {errors.name && (
                    <p className="text-rose-500 text-xs mt-1">
                      {errors.name.message}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                    Phone <span className="text-slate-300">(optional)</span>
                  </label>
                  <Input
                    {...register("phone")}
                    placeholder="e.g. +1 281 000 0000"
                    className="h-12 rounded-xl border-slate-200 focus:border-emerald-400 focus:ring-emerald-400 text-sm"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                  Email Address <span className="text-rose-400">*</span>
                </label>
                <Input
                  {...register("email")}
                  placeholder="you@example.com"
                  className="h-12 rounded-xl border-slate-200 focus:border-emerald-400 focus:ring-emerald-400 text-sm"
                />
                {errors.email && (
                  <p className="text-rose-500 text-xs mt-1">
                    {errors.email.message}
                  </p>
                )}
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                  Message <span className="text-rose-400">*</span>
                </label>
                <Textarea
                  {...register("message")}
                  placeholder="Tell us how we can help you…"
                  className="min-h-[140px] rounded-xl border-slate-200 focus:border-emerald-400 focus:ring-emerald-400 text-sm resize-none"
                />
                {errors.message && (
                  <p className="text-rose-500 text-xs mt-1">
                    {errors.message.message}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-12 text-sm font-bold bg-emerald-700 hover:bg-emerald-800 rounded-xl transition-all duration-200"
              >
                {isSubmitting ? "Sending…" : "Send Message →"}
              </Button>
            </form>
          </motion.div>
        </div>

        {/* ── 100% Virtual Telehealth Care Banner ──────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16 rounded-3xl bg-gradient-to-br from-emerald-900 via-teal-900 to-slate-900 p-8 sm:p-12 text-white shadow-lg relative overflow-hidden"
        >
          <div className="absolute -top-20 -right-20 w-72 h-72 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-4xl mx-auto text-center mb-10">
            <span className="inline-flex items-center gap-1.5 py-1 px-3.5 rounded-full bg-emerald-500/20 text-emerald-200 border border-emerald-400/30 text-xs font-bold uppercase tracking-wider mb-4">
              <MdVideocam className="w-4 h-4 text-emerald-300" />
              100% Virtual Sleep Medicine
            </span>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-black mb-3">
              No Travel. No Waiting Rooms. Pure Comfort.
            </h3>
            <p className="text-emerald-100/90 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
              We operate exclusively as a virtual telehealth practice. Every
              consultation, diagnostic assessment, and follow-up is conducted
              seamlessly online.
            </p>
          </div>

          <div className="relative z-10 grid sm:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10 flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center mb-4 text-emerald-300">
                <MdDevices className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-base mb-2">
                1. Secure Video Visit
              </h4>
              <p className="text-emerald-100/80 text-xs leading-relaxed">
                Connect face-to-face with our board-certified physician from
                your computer or phone through encrypted video.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10 flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-xl bg-teal-500/20 flex items-center justify-center mb-4 text-teal-300">
                <MdHealthAndSafety className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-base mb-2">
                2. Home Sleep Testing
              </h4>
              <p className="text-emerald-100/80 text-xs leading-relaxed">
                If testing is indicated, you complete an FDA-cleared diagnostic
                sleep study comfortably in your own bed.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10 flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center mb-4 text-emerald-300">
                <MdSecurity className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-base mb-2">
                3. Digital Prescription
              </h4>
              <p className="text-emerald-100/80 text-xs leading-relaxed">
                Receive personalized therapy plans and electronic prescriptions
                sent straight to your preferred pharmacy or equipment supplier.
              </p>
            </div>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
