import { Metadata } from "next";

export const AboutMetadata: Metadata = {
  title: "About Our Sleep Specialists | Center for Sleep and Wellness",
  description:
    "Meet Dr. Olatunji S. Olaoye, MD, and Nurse Practitioner Idowu, dedicated professionals at the Center for Sleep and Wellness. Learn about their expertise in treating sleep disorders like sleep apnea, insomnia, narcolepsy, and more.",
  keywords: [
    "sleep specialists Nigeria",
    "Dr Olatunji Olaoye",
    "sleep medicine doctor Lagos",
    "sleep apnea specialist Abuja",
    "narcolepsy treatment Nigeria",
    "insomnia doctor Nigeria",
    "restless leg syndrome treatment",
    "Center for Sleep and Wellness",
    "Idowu Nurse Practitioner",
  ],
  openGraph: {
    title: "About Our Sleep Specialists | Center for Sleep and Wellness",
    description:
      "Learn about Dr. Olatunji Olaoye and Nurse Practitioner Idowu, experts in sleep medicine and holistic wellness care serving patients across Nigeria.",
    url: "https://Center for Sleep and Wellness.com/about",
    siteName: "Center for Sleep and Wellness",
    images: [
      {
        url: "/images/dr_olatunji_olaoye.webp",
        width: 1200,
        height: 630,
        alt: "Dr. Olatunji Olaoye - Sleep Specialist",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Meet Our Sleep Specialists",
    description:
      "Discover Dr. Olatunji Olaoye and Nurse Practitioner Idowu, experienced sleep medicine providers serving Nigeria and the diaspora.",
    images: [
      "/images/dr_olatunji_olaoye.webp",
    ],
  },
};
