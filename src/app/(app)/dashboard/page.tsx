import DashboardHome from "@/components/dashboard/dashboard/dashboard";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Patient Dashboard | NaijaSleep",
  description:
    "Access your NaijaSleep patient dashboard. Manage appointments, view sleep study reports, track treatment progress, and stay on top of your wellness journey.",
  keywords: [
    "NaijaSleep dashboard",
    "patient dashboard",
    "sleep clinic Texas dashboard",
    "sleep wellness portal",
    "NaijaSleep dashboard",
    "sleep study results",
    "CPAP therapy management",
    "sleep health tracking",
  ],
  alternates: {
    canonical: "https://naijasleep.com/dashboard",
  },
  openGraph: {
    title: "Patient Dashboard | NaijaSleep",
    description:
      "Manage your appointments, access reports, and track your sleep wellness progress securely in the NaijaSleep patient dashboard.",
    url: "https://naijasleep.com/dashboard",
    siteName: "NaijaSleep",
    images: [
      {
        url: "/images/2023/09/pexels-photo-6976597.jpeg",
        width: 1200,
        height: 630,
        alt: "NaijaSleep Patient Dashboard",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Patient Dashboard | NaijaSleep",
    description:
      "Log in to your patient dashboard to manage appointments, view sleep study reports, and track your progress at the NaijaSleep.",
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
