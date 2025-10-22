import DashboardHome from "@/components/dashboard/dashboard/dashboard";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Patient Dashboard | Sleep and Wellness Institute of Texas",
  description:
    "Access your Sleep and Wellness Institute of Texas patient dashboard. Manage appointments, view sleep study reports, track treatment progress, and stay on top of your wellness journey.",
  keywords: [
    "Sleep and Wellness Institute of Texas dashboard",
    "patient dashboard",
    "sleep clinic Texas dashboard",
    "sleep wellness portal",
    "SWITexas dashboard",
    "sleep study results",
    "CPAP therapy management",
    "sleep health tracking",
  ],
  alternates: {
    canonical: "https://switexas.com/dashboard",
  },
  openGraph: {
    title: "Patient Dashboard | Sleep and Wellness Institute of Texas",
    description:
      "Manage your appointments, access reports, and track your sleep wellness progress securely in the Sleep and Wellness Institute of Texas patient dashboard.",
    url: "https://switexas.com/dashboard",
    siteName: "Sleep and Wellness Institute of Texas",
    images: [
      {
        url: "https://switexas.com/wp-content/uploads/2023/09/pexels-photo-6976597.jpeg",
        width: 1200,
        height: 630,
        alt: "Sleep and Wellness Institute of Texas Patient Dashboard",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Patient Dashboard | Sleep and Wellness Institute of Texas",
    description:
      "Log in to your patient dashboard to manage appointments, view sleep study reports, and track your progress at the Sleep and Wellness Institute of Texas.",
    images: [
      "https://switexas.com/wp-content/uploads/2023/09/pexels-photo-6976597.jpeg",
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
