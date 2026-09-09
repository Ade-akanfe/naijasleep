"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface Service {
  title: string;
  slug: string;
  description: string;
  image: string;
  link: string;
}

const services = [
  {
    title: "Sleep Apnea",
    slug: "sleep-apnea",
    description:
      "is a condition marked by blocked airflow during sleep, causing repeated breathing pauses and long-term health risks.",
    image: "/images/sleepapnea.jpeg",
    link: "Learn More About Sleep Apnea",
  },
  {
    title: "Insomnia",
    slug: "insomnia",
    description:
      "is the perception of poor-quality sleep due to difficulties falling or staying asleep, affecting daily performance and mood.",
    image: "/images/insomnia.jpg",
    link: "Learn More About Insomnia",
  },
  {
    title: "Narcolepsy",
    slug: "narcolepsy",
    description:
      "is a neurological disorder leading to extreme daytime drowsiness, often emerging in adolescence and remaining underdiagnosed.",
    image: "/images/narcolepsy.jpg",
    link: "Learn More About Narcolepsy",
  },
  {
    title: "Snoring",
    slug: "snoring",
    description:
      "is the noise that occurs when airflow causes throat tissue vibrations during sleep, often disrupting peaceful rest for both you and your partner.",
    image: "/images/snoring.jpg",
    link: "Learn More About Snoring",
  },
  {
    title: "Restless Leg Syndrome",
    slug: "restless-leg-syndrome",
    description:
      "is a condition involving discomfort in the legs relieved by movement, often disrupting sleep and relaxation.",
    image: "/images/restlesslegsyndrome.jpg",
    link: "Learn More About Restless Leg Syndrome",
  },
  {
    title: "Hypersomnia",
    slug: "hypersomnia",
    description:
      "Excessive daytime sleepiness despite adequate or prolonged nighttime sleep.",
    image: "/images/blog-1.webp",
    link: "Learn More About Hypersomnia",
  },
  {
    title: "Bruxism",
    slug: "bruxism",
    description:
      "or teeth grinding, is the involuntary clenching of jaw muscles during sleep, potentially leading to severe dental issues.",
    image: "/images/teethgrinding.jpg",
    link: "Learn More About Bruxism",
  },
  {
    title: "Sleep Eating",
    slug: "sleep-eating",
    description:
      "is an unconscious behavior of eating during rest, often with no memory of the events, more common in young women.",
    image: "/images/sleepeating.jpg",
    link: "Learn More About Sleep Eating",
  },
  {
    title: "Somnambulism",
    slug: "somnambulism",
    description:
      "also known as sleepwalking, involves unconscious movements or actions during deep sleep, typically in children.",
    image: "/images/sleepwalking.jpg",
    link: "Learn More About Somnambulism",
  },
  {
    title: "Night Terrors",
    slug: "night-terrors",
    description:
      "Episodes of screaming, intense fear, and flailing while still asleep, mostly in children.",
    image: "/images/blog-2.webp",
    link: "Learn More About Night Terrors",
  },
  {
    title: "Sleep Study",
    slug: "sleep-study",
    description:
      "A diagnostic test conducted overnight to monitor sleep patterns and detect disorders.",
    image: "/images/istockphoto-2161867527-2048x2048.jpg",
    link: "Learn More About Sleep Study",
  },
  {
    title: "CPAP",
    slug: "cpap",
    description:
      "Continuous Positive Airway Pressure therapy used to treat obstructive sleep apnea.",
    image: "/images/doctor-1.jpg",
    link: "Learn More About CPAP",
  },
];

export default function ServicesComponent() {
  const router = useRouter();

  const handleClick = (service: Service) => {
    router.push(`/services/${service.slug}`);
  };

  return (
    <section className="bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.08),_rgba(255,255,255,0.98)_35%,_#f0fdf4_100%)] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mb-6 text-center text-4xl font-black tracking-tight text-emerald-900"
        >
          Sleep & Wellness Services
        </motion.h2>

        <p className="mx-auto mb-12 max-w-2xl text-center text-base leading-7 text-slate-600">
          We specialize in comprehensive sleep care and holistic wellness solutions to help
          you achieve better rest, stronger energy, and a more balanced life.
        </p>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              viewport={{ once: false, amount: 0.2 }}
              whileHover={{ scale: 1.02 }}
              className="cursor-pointer overflow-hidden rounded-[1.5rem] border border-emerald-100 bg-white shadow-[0_18px_50px_-35px_rgba(16,185,129,0.6)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_28px_70px_-32px_rgba(16,185,129,0.55)]"
              onClick={() => handleClick(service)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleClick(service);
                }
              }}
              aria-label={`View details for ${service.title}`}
            >
              <div className="overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  width={500}
                  height={300}
                  className="h-52 w-full object-cover transition duration-500 hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h3 className="mb-2 text-xl font-semibold text-emerald-700">
                  {index + 1 < 10 ? `0${index + 1}.` : index + 1}. {service.title}
                </h3>
                <p className="mb-4 text-sm leading-relaxed text-slate-600">
                  {service.description}
                </p>
                <button className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 transition hover:text-emerald-900">
                  {service.link} <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
