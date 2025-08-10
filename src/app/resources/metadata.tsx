// resources/page.tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Health Resources, Calculators & Questionnaires | SWI Texas",
  description:
    "Explore health questionnaires, medical calculators like BMI, ESS, and STOP-BANG, plus downloadable resources to help assess and improve your health.",
  keywords: [
    "health resources",
    "medical calculators",
    "BMI calculator",
    "Epworth Sleepiness Scale",
    "STOP-BANG",
    "Calorie calculator",
    "health questionnaires",
    "patient forms",
    "SWI Texas"
  ],
  openGraph: {
    title: "Health Resources, Calculators & Questionnaires | SWI Texas",
    description:
      "Access medical calculators, patient questionnaires, and downloadable health resources to support your wellness journey.",
    url: "https://switexas.com/resources",
    siteName: "SWI Texas",
    images: [
      {
        url: "https://switexas.com/wp-content/uploads/2023/09/pexels-photo-7241292.jpeg",
        width: 1200,
        height: 630,
        alt: "Health Resources and Calculators"
      }
    ],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Health Resources, Calculators & Questionnaires | SWI Texas",
    description:
      "Access medical calculators, patient questionnaires, and downloadable health resources to support your wellness journey.",
    images: [
      "https://switexas.com/wp-content/uploads/2023/09/pexels-photo-7241292.jpeg"
    ]
  },
  alternates: {
    canonical: "https://switexas.com/resources"
  }
};
