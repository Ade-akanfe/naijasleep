import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sleep Health Articles",
  description:
    "Read practical information about sleep health, sleep disorders, and wellness from Center for Sleep and Wellness Limited.",
  keywords: [
    "sleep health articles Nigeria",
    "sleep disorder information",
    "sleep apnea information",
    "insomnia information",
    "sleep wellness advice",
  ],
  authors: [{ name: "Center for Sleep and Wellness Limited" }],
  alternates: {
    canonical: "https://www.naijasleep.com/blog",
  },
  openGraph: {
    title: "Sleep Health Articles",
    description:
      "Read practical information about sleep health, sleep disorders, and wellness from Center for Sleep and Wellness Limited.",
    url: "https://www.naijasleep.com/blog",
    siteName: "Center for Sleep and Wellness Limited",
    images: [
      {
        url: "/images/blog-1.webp",
        width: 1200,
        height: 630,
        alt: "Sleep health articles from Center for Sleep and Wellness Limited",
      },
    ],
    locale: "en_NG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sleep Health Articles",
    description:
      "Read practical information about sleep health, sleep disorders, and wellness from Center for Sleep and Wellness Limited.",
    images: ["/images/blog-1.webp"],
  },
};
