// src/app/metadata.ts
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "NaijaSleep",
  description:
    "NaijaSleep offers expert diagnosis and treatment for sleep apnea, insomnia, and other sleep disorders. We provide 100% virtual consultations, home sleep studies, and personalized wellness programs.",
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
  authors: [{ name: "NaijaSleep" }],
  metadataBase: new URL("https://naijasleep.com"),
  openGraph: {
    title: "NaijaSleep",
    description:
      "Expert care for sleep disorders and wellness in Texas. Book your consultation today.",
    url: "https://naijasleep.com",
    siteName: "NaijaSleep",
    images: [
      {
        url: "https://naijasleep.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "NaijaSleep",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NaijaSleep",
    description:
      "Expert care for sleep disorders and wellness in Texas. Book your consultation today.",
    images: ["https://naijasleep.com/og-image.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};
