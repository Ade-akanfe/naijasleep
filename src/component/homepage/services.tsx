"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const services = [
  {
    title: "Snoring",
    description:
      "is the noise that occurs when airflow causes throat tissue vibrations during sleep, often disrupting peaceful rest for both you and your partner.",
    image: "https://switexas.com/wp-content/uploads/2023/09/snoring.png",
    link: "Learn More About Snoring",
  },
  {
    title: "Sleep Apnea",
    description:
      "is a condition marked by blocked airflow during sleep, causing repeated breathing pauses and long-term health risks.",
    image: "https://switexas.com/wp-content/uploads/2023/09/sleep-apnea.png",
    link: "Learn More About Sleep Apnea",
  },
  {
    title: "Narcolepsy",
    description:
      "is a neurological disorder leading to extreme daytime drowsiness, often emerging in adolescence and remaining underdiagnosed.",
    image: "https://switexas.com/wp-content/uploads/2023/09/narcolepsy.png",
    link: "Learn More About Narcolepsy",
  },
  {
    title: "Insomnia",
    description:
      "is the perception of poor-quality sleep due to difficulties falling or staying asleep, affecting daily performance and mood.",
    image: "https://switexas.com/wp-content/uploads/2023/09/insomnia.png",
    link: "Learn More About Insomnia",
  },
  {
    title: "Restless Leg Syndrome",
    description:
      "is a condition involving discomfort in the legs relieved by movement, often disrupting sleep and relaxation.",
    image:
      "https://switexas.com/wp-content/uploads/2023/09/restless-leg-syndrome.png",
    link: "Learn More About Restless Leg Syndrome",
  },
  {
    title: "Sleep Walking",
    description:
      "also known as somnambulism, involves unconscious movements or actions during deep sleep, typically in children.",
    image: "https://switexas.com/wp-content/uploads/2023/09/somnambulism.png",
    link: "Learn More About Sleep Walking",
  },
  {
    title: "Teeth Grinding",
    description:
      "or bruxism, is the involuntary clenching of jaw muscles during sleep, potentially leading to severe dental issues.",
    image: "https://switexas.com/wp-content/uploads/2023/09/bruxism.png",
    link: "Learn More About Teeth Grinding",
  },
  {
    title: "Sleep Eating",
    description:
      "is an unconscious behavior of eating during rest, often with no memory of the events, more common in young women.",
    image: "https://switexas.com/wp-content/uploads/2023/09/sleep-eating.png",
    link: "Learn More About Sleep Eating",
  },
  {
    title: "Lifestyle Management",
    description:
      "focuses on making mindful choices and habits that enhance well-being and empower a balanced, healthy life.",
    image:
      "https://switexas.com/wp-content/uploads/2023/10/lifestyle-management.png",
    link: "Learn More About Lifestyle Management",
  },
  {
    title: "Medically Supervised Weight Loss",
    description:
      "provides expert-guided, personalized plans to help individuals achieve and maintain a healthier weight.",
    image:
      "https://switexas.com/wp-content/uploads/2023/10/medically-supervised-weight-loss.png",
    link: "Learn More About Medically Supervised Weight Loss Program",
  },
  {
    title: "Move Program",
    description:
      "is a customized fitness regimen combining cardio, strength, and flexibility exercises for long-term health.",
    image: "https://switexas.com/wp-content/uploads/2023/10/move-program.png",
    link: "Learn More About Move Program",
  },
  {
    title: "Other Wellness Services",
    description:
      "cover various approaches to improve sleep, reduce stress, and enhance well-being through targeted programs.",
    image:
      "https://switexas.com/wp-content/uploads/2023/10/switexas-favicon.png",
    link: "Learn More About Other Services",
  },
];

// export default function ServicesComponent() {
//   return (
//     <section className="bg-gray-50 py-16">
//       <div className="max-w-7xl mx-auto px-6 sm:px-10">
//         <motion.h2
//           initial={{ opacity: 0, y: 40 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.7 }}
//           viewport={{ once: true }}
//           className="text-4xl font-bold text-purple-700 text-center mb-6"
//         >
//           SERVICES
//         </motion.h2>
//         <p className="text-center max-w-2xl mx-auto text-gray-600 mb-12">
//           We specialize in comprehensive sleep care and holistic wellness
//           solutions to help you achieve optimal physical and mental well-being.
//         </p>

//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
//           {services.map((service, index) => (
//             <motion.div
//               key={index}
//               initial={{ opacity: 0, y: 40 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6, delay: index * 0.05 }}
//               viewport={{ once: true }}
//               className="bg-white shadow-lg rounded-xl overflow-hidden"
//             >
//               <Image
//                 src={service.image}
//                 alt={service.title}
//                 width={500}
//                 height={300}
//                 className="w-full h-auto object-top object-cover"
//               />
//               <div className="p-6">
//                 <h3 className="text-xl font-semibold text-purple-700 mb-2">
//                   {index + 1 < 10 ? `0${index + 1}.` : index + 1}.{" "}
//                   {service.title}
//                 </h3>
//                 <p className="text-gray-600 mb-4 text-sm leading-relaxed">
//                   {service.description}
//                 </p>
//                 <button className="flex items-center gap-2 text-sm text-purple-700 hover:text-purple-900 font-medium">
//                   {service.link} <ArrowRight className="w-4 h-4" />
//                 </button>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

export default function ServicesComponent() {
  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-purple-700 text-center mb-6"
        >
          SERVICES
        </motion.h2>

        <p className="text-center max-w-2xl mx-auto text-gray-600 mb-12">
          We specialize in comprehensive sleep care and holistic wellness
          solutions to help you achieve optimal physical and mental well-being.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              viewport={{ once: false, amount: 0.2 }}
              whileHover={{ scale: 1.03 }}
              className="bg-white shadow-lg rounded-xl overflow-hidden transition-transform duration-300 hover:shadow-2xl"
            >
              <Image
                src={service.image}
                alt={service.title}
                width={500}
                height={300}
                className="w-full h-auto object-top object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-purple-700 mb-2">
                  {index + 1 < 10 ? `0${index + 1}.` : index + 1}.{" "}
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                  {service.description}
                </p>
                <button className="flex items-center gap-2 text-sm text-purple-700 hover:text-purple-900 font-medium">
                  {service.link} <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
