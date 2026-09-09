"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";
import HomeHeader from "../homepage/header";
import { MdAccessTime, MdArrowForward } from "react-icons/md";
import { FaTag } from "react-icons/fa";

// ── Blog data using real images from /public/images ──────────────────
const blogs = [
  {
    id: 1,
    title: "Do You Practice Sleep Hygiene?",
    image: "/images/blog-1.webp",
    category: "Sleep Health",
    readTime: "5 min read",
    excerpt:
      "Sleep hygiene refers to a set of practices and habits that promote a good night's sleep. It involves a consistent schedule, a relaxing environment, and daily habits that prepare your body and mind for rest.",
  },
  {
    id: 2,
    title: "Are You a Sleep Walker?",
    image: "/images/sleepwalking.jpg",
    category: "Sleep Disorders",
    readTime: "4 min read",
    excerpt:
      "Sleepwalking, or somnambulism, is a sleep disorder where complex motor behaviours occur during deep non-REM sleep. Learn about its causes, symptoms, and how to create a safe environment.",
  },
  {
    id: 3,
    title: "Do You Snore?",
    image: "/images/snoring.jpg",
    category: "Sleep Disorders",
    readTime: "4 min read",
    excerpt:
      "Snoring affects millions worldwide. It occurs when airway tissues vibrate during sleep. Discover the causes, health risks, and effective strategies to reduce or eliminate snoring.",
  },
  {
    id: 4,
    title: "Sign Up for Sleep and Wellness Programs",
    image: "/images/blog-2.webp",
    category: "Wellness",
    readTime: "3 min read",
    excerpt:
      "Sleep and wellness programs offer numerous benefits for individuals seeking to improve their daily energy, mental clarity, and long-term health outcomes.",
  },
  {
    id: 5,
    title: "Benefits of Lifestyle Management",
    image: "/images/pexels-photo-7241292.webp",
    category: "Lifestyle",
    readTime: "5 min read",
    excerpt:
      "When it comes to lifestyle management, there are numerous benefits to consider — from better sleep quality to reduced chronic disease risk and improved mental wellbeing.",
  },
  {
    id: 6,
    title: "How To Get Sleep and Be Productive This Holiday Season",
    image: "/images/mansitting.jpg",
    category: "Productivity",
    readTime: "5 min read",
    excerpt:
      "The holiday season can make it difficult to get enough sleep. Prioritising rest is essential for maintaining energy, focus, and productivity through the celebrations.",
  },
  {
    id: 7,
    title: "Sleep and Productivity Tips for Those Working During the Holidays",
    image: "/images/insomnia.jpg",
    category: "Productivity",
    readTime: "4 min read",
    excerpt:
      "Finding balance between work and rest during the holidays is crucial. These practical tips will help you stay sharp, sleep well, and avoid burnout.",
  },
  {
    id: 8,
    title: "Sleep and Holistic Wellness",
    image: "/images/doctor-1.jpg",
    category: "Wellness",
    readTime: "6 min read",
    excerpt:
      "Sleep plays a crucial role in holistic wellness. It is a fundamental biological need that allows our bodies and minds to restore, rejuvenate, and heal.",
  },
  {
    id: 9,
    title: "Get Enough Sleep This Holiday Season",
    image: "/images/narcolepsy.jpg",
    category: "Sleep Health",
    readTime: "3 min read",
    excerpt:
      "Getting enough sleep is crucial for your overall wellbeing, especially during the holiday season when your schedule might be packed with various activities.",
  },
  {
    id: 10,
    title: "Maintain a Fun and Balanced Lifestyle",
    image: "/images/istockphoto-2161867527-2048x2048.jpg",
    category: "Lifestyle",
    readTime: "4 min read",
    excerpt:
      "Maintaining a fun and balanced lifestyle is essential for overall wellbeing. Here are 10 actionable tips to help you find harmony between work, play, and rest.",
  },
  {
    id: 11,
    title: "Holistic Wellness Solutions",
    image: "/images/sleepapnea.jpeg",
    category: "Wellness",
    readTime: "7 min read",
    excerpt:
      "Holistic wellness is an approach to health that considers the whole person — body, mind, and spirit. Explore 20 solutions for a balanced and healthy lifestyle.",
  },
];

const categories = ["All", "Sleep Health", "Sleep Disorders", "Wellness", "Lifestyle", "Productivity"];

const categoryColors: Record<string, string> = {
  "Sleep Health": "bg-emerald-100 text-emerald-700",
  "Sleep Disorders": "bg-rose-100 text-rose-700",
  "Wellness": "bg-teal-100 text-teal-700",
  "Lifestyle": "bg-amber-100 text-amber-700",
  "Productivity": "bg-blue-100 text-blue-700",
};

// ── Component ────────────────────────────────────────────────────────
export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? blogs
      : blogs.filter((b) => b.category === activeCategory);

  const [featured, ...rest] = filtered;

  return (
    <main className="w-full bg-white">
      {/* Header */}
      <div className="w-full bg-gray-50">
        <HomeHeader />
      </div>

      {/* ── Hero ──────────────────────────────────────────────────── */}
      <section className="relative w-full overflow-hidden bg-emerald-900 py-20 md:py-28">
        <div className="absolute -top-20 -left-20 w-80 h-80 bg-emerald-700/40 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-teal-600/30 rounded-full blur-3xl pointer-events-none" />
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)",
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
            Sleep &amp; Wellness
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight"
          >
            Our Blog
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="text-emerald-100/90 text-lg md:text-xl max-w-xl mx-auto leading-relaxed"
          >
            Expert insights on sleep health, wellness, and lifestyle — written
            by our board-certified specialists.
          </motion.p>
        </div>
      </section>

      {/* ── Body ──────────────────────────────────────────────────── */}
      <section className="max-w-[90%] lg:max-w-7xl mx-auto py-16">

        {/* Category filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap gap-2 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-semibold border transition-all duration-200 ${
                activeCategory === cat
                  ? "bg-emerald-700 text-white border-emerald-700 shadow-sm"
                  : "bg-white text-slate-600 border-slate-200 hover:border-emerald-300 hover:text-emerald-700"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {filtered.length === 0 && (
          <p className="text-center text-slate-400 py-20">No articles in this category yet.</p>
        )}

        {/* ── Featured post (first card) ── */}
        {featured && (
          <motion.div
            key={featured.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12 group"
          >
            <Link href={`/blog/${featured.id}`} className="grid md:grid-cols-2 gap-0 rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-lg transition-all duration-300">
              {/* Image */}
              <div className="relative h-64 md:h-auto min-h-[300px]">
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
              {/* Content */}
              <div className="bg-white p-8 md:p-10 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-4">
                  <span className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full ${categoryColors[featured.category] ?? "bg-slate-100 text-slate-600"}`}>
                    <FaTag className="w-2.5 h-2.5" /> {featured.category}
                  </span>
                  <span className="flex items-center gap-1 text-slate-400 text-xs">
                    <MdAccessTime className="w-3.5 h-3.5" /> {featured.readTime}
                  </span>
                </div>
                <h2 className="text-2xl md:text-3xl font-black text-slate-800 mb-4 leading-snug group-hover:text-emerald-700 transition-colors">
                  {featured.title}
                </h2>
                <p className="text-slate-500 leading-relaxed mb-6 line-clamp-4">
                  {featured.excerpt}
                </p>
                <span className="inline-flex items-center gap-2 text-emerald-700 font-bold text-sm group-hover:gap-3 transition-all duration-200">
                  Read Article <MdArrowForward className="w-4 h-4" />
                </span>
              </div>
            </Link>
          </motion.div>
        )}

        {/* ── Article grid ── */}
        {rest.length > 0 && (
          <>
            <div className="flex items-center gap-4 mb-8">
              <h2 className="text-xl font-black text-slate-800">More Articles</h2>
              <div className="flex-1 h-px bg-slate-100" />
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {rest.map((blog, index) => (
                <motion.div
                  key={blog.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.07 }}
                  className="group"
                >
                  <Link
                    href={`/blog/${blog.id}`}
                    className="flex flex-col h-full bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-md hover:border-emerald-200 transition-all duration-300"
                  >
                    {/* Image */}
                    <div className="relative w-full h-48 overflow-hidden">
                      <Image
                        src={blog.image}
                        alt={blog.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
                      {/* Category badge on image */}
                      <span className={`absolute top-3 left-3 inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full backdrop-blur-sm ${categoryColors[blog.category] ?? "bg-white/80 text-slate-600"}`}>
                        {blog.category}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="p-5 flex flex-col flex-1">
                      <div className="flex items-center gap-1.5 text-slate-400 text-xs mb-3">
                        <MdAccessTime className="w-3.5 h-3.5" /> {blog.readTime}
                      </div>
                      <h3 className="text-base font-bold text-slate-800 mb-3 leading-snug group-hover:text-emerald-700 transition-colors line-clamp-2">
                        {blog.title}
                      </h3>
                      <p className="text-slate-500 text-sm leading-relaxed line-clamp-3 flex-1">
                        {blog.excerpt}
                      </p>
                      <div className="mt-4 flex items-center gap-1.5 text-emerald-700 text-xs font-bold group-hover:gap-2.5 transition-all duration-200">
                        Read More <MdArrowForward className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </>
        )}
      </section>
    </main>
  );
}
