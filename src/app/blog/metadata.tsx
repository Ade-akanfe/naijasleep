// src/app/metadata.ts
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sleep and Wellness Institute of Texas",
  description:
    "Sleep and Wellness Institute of Texas offers expert diagnosis and treatment for sleep apnea, insomnia, and other sleep disorders. We provide consultations, in-lab and home sleep studies, and personalized wellness programs.",
  keywords: [
    "sleep clinic Texas",
    "sleep apnea treatment",
    "insomnia specialist",
    "home sleep study",
    "in-lab sleep study",
    "sleep doctor Texas",
    "wellness programs",
    "sleep disorder clinic",
  ],
  authors: [{ name: "Sleep and Wellness Institute of Texas" }],
  metadataBase: new URL("https://switexas.com"),
  openGraph: {
    title: "Sleep and Wellness Institute of Texas",
    description:
      "Expert care for sleep disorders and wellness in Texas. Book your consultation today.",
    url: "https://switexas.com",
    siteName: "Sleep and Wellness Institute of Texas",
    images: [
      {
        url: "https://switexas.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Sleep and Wellness Institute of Texas",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sleep and Wellness Institute of Texas",
    description:
      "Expert care for sleep disorders and wellness in Texas. Book your consultation today.",
    images: ["https://switexas.com/og-image.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};
