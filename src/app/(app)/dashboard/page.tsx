import DashboardHome from "@/components/dashboard/dashboard/dashboard";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Patient Dashboard | Center for Sleep and Wellness",
  description:
    "Access your Center for Sleep and Wellness patient dashboard. Manage appointments, view sleep study reports, track treatment progress, and stay on top of your wellness journey.",
  keywords: [
    "Center for Sleep and Wellness dashboard",
    "patient dashboard",
    "sleep clinic Texas dashboard",
    "sleep wellness portal",
    "Center for Sleep and Wellness dashboard",
    "sleep study results",
    "CPAP therapy management",
    "sleep health tracking",
  ],
  alternates: {
    canonical: "https://Center for Sleep and Wellness.com/dashboard",
  },
  openGraph: {
    title: "Patient Dashboard | Center for Sleep and Wellness",
    description:
      "Manage your appointments, access reports, and track your sleep wellness progress securely in the Center for Sleep and Wellness patient dashboard.",
    url: "https://Center for Sleep and Wellness.com/dashboard",
    siteName: "Center for Sleep and Wellness",
    images: [
      {
        url: "/images/2023/09/pexels-photo-6976597.jpeg",
        width: 1200,
        height: 630,
        alt: "Center for Sleep and Wellness Patient Dashboard",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Patient Dashboard | Center for Sleep and Wellness",
    description:
      "Log in to your patient dashboard to manage appointments, view sleep study reports, and track your progress at the Center for Sleep and Wellness.",
    images: [
      "/images/2023/09/pexels-photo-6976597.jpeg",
    ],
  },
};

const DashboardPage = () => {
  return (
    <div>
      <DashboardHome />
    </div>
  );
};
export default DashboardPage;
