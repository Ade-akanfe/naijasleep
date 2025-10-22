import SignInPage from "@/components/auth/sign-in";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Patient Login | Sleep and Wellness Institute of Texas",
  description:
    "Securely log in to your Sleep and Wellness Institute of Texas account to manage your appointments, view sleep study results, and access your wellness dashboard.",
  keywords: [
    "Sleep and Wellness Institute of Texas login",
    "patient login",
    "sleep clinic Texas login",
    "sleep wellness portal",
    "SWI Texas login",
    "sleep study portal",
    "CPAP therapy login",
  ],
  alternates: {
    canonical: "https://switexas.com/auth",
  },
  openGraph: {
    title: "Patient Login | Sleep and Wellness Institute of Texas",
    description:
      "Access your patient account to view appointments, reports, and personalized treatment plans securely at the Sleep and Wellness Institute of Texas.",
    url: "https://switexas.com/auth",
    siteName: "Sleep and Wellness Institute of Texas",
    images: [
      {
        url: "https://switexas.com/wp-content/uploads/2023/09/pexels-photo-6976597.jpeg",
        width: 1200,
        height: 630,
        alt: "Sleep and Wellness Institute of Texas Patient Login Portal",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Patient Login | Sleep and Wellness Institute of Texas",
    description:
      "Log in to your Sleep and Wellness Institute of Texas account to manage appointments and access your sleep wellness information securely.",
    images: [
      "https://switexas.com/wp-content/uploads/2023/09/pexels-photo-6976597.jpeg",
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
