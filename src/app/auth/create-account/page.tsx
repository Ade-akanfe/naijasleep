import CreateAccountPage from "@/components/auth/sign-up";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create Account",
  description:
    "Create your Center for Sleep and Wellness patient account to schedule appointments, access sleep study results, and manage your personalized wellness plan securely.",
  keywords: [
    "Center for Sleep and Wellness account",
    "create patient account",
    "sleep clinic Nigeria signup",
    "sleep wellness registration",
    "telehealth patient portal Nigeria",
    "sleep study signup",
    "CPAP therapy account",
    "register sleep wellness portal",
  ],
  alternates: {
    canonical: "https://www.naijasleep.com/auth/create-account",
  },
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title: "Create Account",
    description:
      "Register your Center for Sleep and Wellness account to manage appointments, view reports, and access expert sleep and wellness resources.",
    url: "https://www.naijasleep.com/auth/create-account",
    siteName: "Center for Sleep and Wellness Limited",
    images: [
      {
        url: "/images/2023/09/pexels-photo-6976597.jpeg",
        width: 1200,
        height: 630,
        alt: "Center for Sleep and Wellness Create Account Portal",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Create Account | Center for Sleep and Wellness",
    description:
      "Sign up for your Center for Sleep and Wellness account to access patient resources, manage appointments, and improve your sleep wellness journey.",
    images: [
      "/images/2023/09/pexels-photo-6976597.jpeg",
    ],
  },
};

const SignUpPage = () => {
  return (
    <div className="w-full">
      <CreateAccountPage />
    </div>
  );
};

export default SignUpPage;
