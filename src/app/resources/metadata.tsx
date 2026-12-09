// resources/page.tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sleep Health Resources and Questionnaires",
  description:
    "Explore health questionnaires, medical calculators like BMI, ESS, and STOP-BANG, plus downloadable resources to help assess and improve your sleep health.",
  keywords: [
    "health resources Nigeria",
    "medical calculators",
    "BMI calculator",
    "Epworth Sleepiness Scale",
    "STOP-BANG",
    "Calorie calculator",
    "health questionnaires",
    "patient forms",
    "Center for Sleep and Wellness Limited"
  ],
  openGraph: {
    title: "Sleep Health Resources and Questionnaires",
    description:
      "Access sleep health questionnaires and downloadable resources from Center for Sleep and Wellness Limited.",
    url: "https://www.naijasleep.com/resources",
    siteName: "Center for Sleep and Wellness Limited",
    images: [
      {
        url: "/images/resource.jpg",
        width: 1200,
        height: 630,
        alt: "Health Resources and Calculators"
      }
    ],
    locale: "en_NG",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Sleep Health Resources and Questionnaires",
    description:
      "Access medical calculators, patient questionnaires, and downloadable health resources to support your wellness journey.",
    images: [
      "/images/resource.jpg"
    ]
  },
  alternates: {
    canonical: "https://www.naijasleep.com/resources"
  }
};
