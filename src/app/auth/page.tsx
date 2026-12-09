import SignInPage from "@/components/auth/sign-in";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Patient Login | Center for Sleep and Wellness",
  description:
    "Securely log in to your Center for Sleep and Wellness account to manage your appointments, view sleep study results, and access your wellness dashboard.",
  keywords: [
    "Center for Sleep and Wellness login",
    "patient login Nigeria",
    "sleep clinic login",
    "sleep wellness portal Nigeria",
    "telehealth portal Lagos",
    "sleep study portal",
    "CPAP therapy login",
  ],
  alternates: {
    canonical: "https://Center for Sleep and Wellness.com/auth",
  },
  openGraph: {
    title: "Patient Login | Center for Sleep and Wellness",
    description:
      "Access your patient account to view appointments, reports, and personalized treatment plans securely at the Center for Sleep and Wellness.",
    url: "https://Center for Sleep and Wellness.com/auth",
    siteName: "Center for Sleep and Wellness",
    images: [
      {
        url: "/images/2023/09/pexels-photo-6976597.jpeg",
        width: 1200,
        height: 630,
        alt: "Center for Sleep and Wellness Patient Login Portal",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Patient Login | Center for Sleep and Wellness",
    description:
      "Log in to your Center for Sleep and Wellness account to manage appointments and access your sleep wellness information securely.",
    images: [
      "/images/2023/09/pexels-photo-6976597.jpeg",
    ],
  },
};

const AuthPage = () => {
  return (
    <div className="w-full">
      <SignInPage />
    </div>
  );
};

export default AuthPage;
