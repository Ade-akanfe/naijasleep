// src/app/metadata.ts
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Center for Sleep and Wellness",
  description:
    "Center for Sleep and Wellness offers expert diagnosis and treatment for sleep apnea, insomnia, and other sleep disorders. We provide 100% virtual consultations, home sleep studies, and personalized wellness programs.",
  keywords: [
    "sleep clinic Texas",
    "sleep apnea treatment",
    "insomnia specialist",
    "home sleep study",
    "virtual sleep doctor",
    "telehealth sleep medicine",
    "wellness programs",
    "sleep disorder clinic",
  ],
  authors: [{ name: "Center for Sleep and Wellness" }],
  metadataBase: new URL("https://Center for Sleep and Wellness.com"),
  openGraph: {
    title: "Center for Sleep and Wellness",
    description:
      "Expert care for sleep disorders and wellness in Texas. Book your consultation today.",
    url: "https://Center for Sleep and Wellness.com",
    siteName: "Center for Sleep and Wellness",
    images: [
      {
        url: "https://Center for Sleep and Wellness.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Center for Sleep and Wellness",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Center for Sleep and Wellness",
    description:
      "Expert care for sleep disorders and wellness in Texas. Book your consultation today.",
    images: ["https://Center for Sleep and Wellness.com/og-image.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};
