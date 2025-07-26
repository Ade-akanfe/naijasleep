"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const blogs = [
  {
    id: 1,
    title: "Do You Practice Sleep Hygiene?",
    image:
      "https://switexas.com/wp-content/uploads/2023/10/do-you-practice-sleep-hygiene.png",
    excerpt: `Sleep hygiene refers to a set of practices and habits that promote a good night's sleep and overall quality of sleep. It involves adopting a consistent sleep schedule, creating a relaxing sleep environment, and practicing habits that prepare the body and mind for sleep. These practices can include establishing a regular bedtime and wake-up time, avoiding stimulants like caffeine and electronic devices before bedtime, and creating a comfortable and quiet sleep environment by keeping the room dark, cool, and free from distractions.
    In addition to these foundational practices, there are several other recommendations for maintaining good sleep hygiene. Regular exercise, for example, has been shown to improve both the quantity and quality of sleep. Engaging in physical activity during the day can help regulate the body’s natural sleep-wake cycle, making it easier to fall asleep and stay asleep throughout the night. However, it is important to avoid exercising too close to bedtime, as the stimulating effects of exercise can make it difficult to unwind and may interfere with sleep.
    Another aspect of sleep hygiene is mindful eating. Consuming heavy meals or snacks close to bedtime can cause discomfort and may disrupt sleep. It is generally recommended to have dinner a few hours before bed and to choose lighter, easily digestible foods. Furthermore, it is advisable to limit the intake of alcohol, as it can interfere with the sleep cycle and lead to fragmented or restless sleep.
    Creating a calming bedtime routine can also contribute to better sleep hygiene. Engaging in relaxing activities, such as reading a book, listening to soothing music, or taking a warm bath, can signal to the body and mind that it is time to wind down and prepare for rest. Incorporating these activities into a consistent nightly routine can help establish a sense of ritual and promote better sleep quality.
    Lastly, managing stress levels and prioritizing relaxation are crucial elements of sleep hygiene. High levels of stress and anxiety can make it difficult to fall asleep and stay asleep. Taking time for self-care, practicing relaxation techniques such as deep breathing or meditation, and, if needed, seeking support from a healthcare professional or therapist can all help reduce stress and promote better sleep.
    By following these guidelines and incorporating them into your daily routine, you can cultivate healthy sleep hygiene habits that will positively impact your sleep and overall well-being.`,
  },
  {
    id: 2,
    title: "Are You a Sleep Walker?",
    image:
      "https://switexas.com/wp-content/uploads/2023/11/are-you-a-sleep-walker.png",
    excerpt: `Sleepwalking, also known as somnambulism, is a peculiar sleep disorder characterized by complex and automatic motor behaviors performed during sleep. It typically occurs during the deeper stages of non-REM sleep, where the individual is neither fully awake nor fully asleep. While the exact cause of sleepwalking is still not fully understood, it is believed to involve a combination of genetic, environmental, and psychological factors.
    The symptoms of sleepwalking can vary from person to person. Typically, a sleepwalker will sit up in bed and appear to be awake, with their eyes open but glazed. They may wander aimlessly around the house, performing routine tasks such as getting dressed, eating, or even driving a car, all while being unaware of their actions. Sleepwalkers may also engage in more complex behaviors, such as rearranging furniture or attempting to leave the house. It is essential to ensure a safe environment for sleepwalkers to prevent accidents and injuries.
    During a sleepwalking episode, the individual is usually unresponsive or only partially responsive to attempts to communicate with them. Their movements may be clumsy or purposeless, and they may be difficult to awaken. In most cases, sleepwalkers have no memory of their activities upon waking up, although some may have vague recollections or dream-like impressions.
    Although sleepwalking is relatively common in children, it can also affect adults. It is usually benign and tends to resolve on its own as the individual grows older. However, if sleepwalking episodes become frequent, disruptive, or associated with daytime sleepiness or other health concerns, it is recommended to consult a healthcare professional.
    In conclusion, sleepwalking is a fascinating yet mysterious sleep disorder characterized by automatic motor behaviors during sleep. While it can be unsettling for both the sleepwalker and their loved ones, understanding the symptoms and taking appropriate measures can help ensure a safe and secure sleep environment.

`,
  },
  {
    id: 3,
    title: "Do You Snore?",
    image: "https://switexas.com/wp-content/uploads/2023/11/do-you-snore.png",
    excerpt: `Snoring is a common sleep-related issue that affects many individuals around the world. It occurs when there is an obstruction or restriction in the airway during sleep, resulting in the vibration of tissues in the throat. This vibration generates the characteristic sound that we associate with snoring.
    There are several factors that can contribute to snoring. One of the main causes is the relaxation of the muscles in the throat and tongue during sleep, which can lead to the narrowing of the airway. This narrowing increases the speed at which air passes through the throat, causing the surrounding tissues to vibrate and produce the snoring sound.
    Additionally, certain lifestyle choices and conditions can increase the likelihood of snoring. Excessive alcohol consumption, smoking, obesity, and sleeping on your back are all factors that can contribute to or worsen snoring.
    Snoring can have various effects on both the person who snores and their sleeping partner. For the person who snores, it can result in poor sleep quality, daytime fatigue, and increased risk of certain health issues such as high blood pressure and cardiovascular diseases. For the sleeping partner, the noise generated by snoring can lead to disruptions in their own sleep, potentially causing irritability and daytime sleepiness.
    Fortunately, there are several ways to address snoring and improve sleep quality. Lifestyle changes, such as maintaining a healthy weight, avoiding alcohol before bedtime, and sleeping on your side, can help reduce the likelihood of snoring. In some cases, medical interventions such as nasal strips, oral appliances, or even surgery may be recommended to address underlying issues contributing to snoring.
    It’s important to consult with a healthcare professional if you or someone you know is experiencing persistent snoring. They can provide a proper diagnosis, identify any underlying causes, and recommend appropriate treatment options.
    Remember, snoring can be a manageable condition, and taking steps to address it can lead to better sleep and overall well-being.`,
  },
  {
    id: 4,
    title: "Sign Up for Sleep and Wellness Programs",
    image:
      "https://switexas.com/wp-content/uploads/2023/10/sign-up-for-sleep-and-wellness-programs.png",
    excerpt:
      "Sleep and wellness programs offer numerous benefits for individuals seeking to improve...",
  },
  {
    id: 5,
    title: "Benefits of Lifestyle Management",
    image:
      "https://switexas.com/wp-content/uploads/2023/09/benefits-of-lifestyle-management.png",
    excerpt:
      "When it comes to lifestyle management, there are numerous benefits to consider...",
  },
  {
    id: 6,
    title: "How To Get Sleep and Be Productive This Holiday Season",
    image:
      "https://switexas.com/wp-content/uploads/2023/12/how-to-get-sleep-and-be-productive-this-holiday-season.png",
    excerpt: `The holiday season can be a time of excitement and busyness, making it difficult to get enough sleep. However, it’s essential to prioritize sleep to maintain productivity and overall well-being. Here are some tips to help you get enough rest and stay productive during this holiday season: Remember, restorative sle`,
  },
  {
    id: 7,
    title: "Sleep and Productivity Tips For Those Working During The Holidays",
    image:
      "https://switexas.com/wp-content/uploads/2023/12/how-to-get-sleep-and-be-productive-this-holiday-season.png",
    excerpt: `The holiday season often brings a mix of excitement and stress, especially for those who continue to work during this time. Finding a balance between work and personal life, including getting enough sleep, is crucial for maintaining productivity. Here are some tips to help you navigate work and rest during the holiday season:`,
  },
  {
    id: 8,
    title: "Sleep and Holistic Wellness",
    image:
      "https://switexas.com/wp-content/uploads/2023/12/how-to-get-sleep-and-be-productive-this-holiday-season.png",
    excerpt: `Sleep plays a crucial role in our overall holistic wellness. It is a fundamental biological need that allows our bodies and minds to restore, rejuvenate, and heal. Here are some key aspects to consider for a holistic approach to sleep and wellness:`,
  },
  {
    id: 9,
    title: "Get Enough Sleep This Holiday Season",
    image:
      "https://switexas.com/wp-content/uploads/2023/12/how-to-get-sleep-and-be-productive-this-holiday-season.png",
    excerpt: `Getting enough sleep is crucial for your overall well-being, especially during the holiday season when your schedule might be packed with various activities. It is important to prioritize sleep and ensure you are allowing yourself enough time for rest and rejuvenation. O`,
  },
  {
    id: 10,
    title: "Maintain a Fun and Balanced Lifestyle",
    image:
      "https://switexas.com/wp-content/uploads/2023/11/maintain-a-fun-and-balanced-lifestyle.png",
    excerpt: `Maintaining a fun and balanced lifestyle is essential for overall well-being. Here are 10 tips to help you achieve just that:`,
  },
  {
    id: 11,
    title: "Holistic Wellness Solutions",
    image:
      "https://switexas.com/wp-content/uploads/2023/11/holistic-wellness-solutions.png",
    excerpt: `Holistic wellness is an approach to health and well-being that considers the whole person – body, mind, and spirit. Here are 20 holistic wellness solutions that can help you achieve a balanced and healthy lifestyle:
`,
  },
];

export default function BlogLandingPageContent() {
  return (
    <main className="w-full bg-white">
      {/* Blog Grid */}
      <section className="max-w-7xl mx-auto px-6 py-10">
        <h2 className="text-3xl font-bold text-purple-700 mb-8 text-center">
          Latest Articles
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog, index) => (
            <motion.div
              key={blog.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition overflow-hidden group"
            >
              {/* Blog Image */}
              <div className="relative w-full h-52">
                <Image
                  src={blog.image}
                  alt={blog.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Blog Content */}
              <div className="p-5">
                <h3 className="text-lg font-semibold text-gray-800 group-hover:text-purple-700">
                  {blog.title}
                </h3>
                <p className="text-gray-600 text-sm mt-3 line-clamp-3">
                  {blog.excerpt}
                </p>
                <Link
                  href={`/blog/${blog.id}`}
                  className="inline-block mt-4 text-purple-700 font-semibold hover:underline"
                >
                  Read More →
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}
