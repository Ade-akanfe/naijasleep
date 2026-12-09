import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.naijasleep.com"),
  title: {
    default: "Center for Sleep and Wellness Limited | Sleep Care in Nigeria",
    template: "%s | Center for Sleep and Wellness Limited",
  },
  description:
    "Center for Sleep and Wellness Limited provides virtual sleep consultations, sleep disorder care, and personalized wellness support for people across Nigeria.",
  keywords: [
    "sleep and wellness Nigeria",
    "sleep clinic Lagos",
    "sleep clinic Abuja",
    "telehealth Nigeria",
    "sleep disorder treatment Nigeria",
    "sleep apnea Nigeria",
    "virtual sleep consultation Nigeria",
    "sleep apnea consultation",
    "insomnia support Nigeria",
    "snoring and sleep health",
    "sleep medicine Nigeria",
    "Center for Sleep and Wellness Limited",
  ],
  alternates: {
    canonical: "https://www.naijasleep.com/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "Center for Sleep and Wellness Limited | Sleep Care in Nigeria",
    description:
      "Explore virtual sleep consultations, sleep disorder support, and personalized wellness care for people across Nigeria.",
    url: "https://www.naijasleep.com/",
    siteName: "Center for Sleep and Wellness Limited",
    images: [
      {
        url: "/images/slide-1.jpg",
        width: 1200,
        height: 630,
        alt: "Sleep and wellness care from Center for Sleep and Wellness Limited",
      },
    ],
    type: "website",
    locale: "en_NG",
  },
  twitter: {
    card: "summary_large_image",
    title: "Center for Sleep and Wellness Limited",
    description:
      "Virtual sleep consultations and personalized sleep wellness support across Nigeria.",
    images: ["/images/slide-1.jpg"],
  },
  category: "health",
  icons: {
    icon: "/favicon.ico",
    apple: "/naijasleep-logo.png",
  },
};
