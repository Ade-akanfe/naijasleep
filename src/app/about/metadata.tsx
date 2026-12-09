import { Metadata } from "next";

export const AboutMetadata: Metadata = {
  title: "About Our Sleep Specialists",
  alternates: {
    canonical: "https://www.naijasleep.com/about",
  },
  description:
    "Meet the sleep care team at Center for Sleep and Wellness Limited and learn about our virtual sleep health and wellness services for people in Nigeria.",
  keywords: [
    "sleep specialists Nigeria",
    "Dr Olatunji Olaoye",
    "sleep medicine doctor Lagos",
    "sleep apnea specialist Abuja",
    "narcolepsy treatment Nigeria",
    "insomnia doctor Nigeria",
    "restless leg syndrome treatment",
    "Center for Sleep and Wellness Limited",
    "Idowu Nurse Practitioner",
  ],
  openGraph: {
    title: "About Our Sleep Specialists",
    description:
      "Learn about Center for Sleep and Wellness Limited and our approach to virtual sleep health and wellness care in Nigeria.",
    url: "https://www.naijasleep.com/about",
    siteName: "Center for Sleep and Wellness Limited",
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
