import CreateAccountPage from "@/components/auth/sign-up";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create Account | Sleep and Wellness Institute of Texas",
  description:
    "Create your Sleep and Wellness Institute of Texas patient account to schedule appointments, access sleep study results, and manage your personalized wellness plan securely.",
  keywords: [
    "Sleep and Wellness Institute of Texas account",
    "create patient account",
    "sleep clinic Texas signup",
    "sleep wellness registration",
    "SWI Texas account",
    "sleep study signup",
    "CPAP therapy account",
    "register sleep wellness portal",
  ],
  alternates: {
    canonical: "https://switexas.com/auth/create-account",
  },
  openGraph: {
    title: "Create Account | Sleep and Wellness Institute of Texas",
    description:
      "Register your Sleep and Wellness Institute of Texas account to manage appointments, view reports, and access expert sleep and wellness resources.",
    url: "https://switexas.com/auth/create-account",
    siteName: "Sleep and Wellness Institute of Texas",
    images: [
      {
        url: "https://switexas.com/wp-content/uploads/2023/09/pexels-photo-6976597.jpeg",
        width: 1200,
        height: 630,
        alt: "Sleep and Wellness Institute of Texas Create Account Portal",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Create Account | Sleep and Wellness Institute of Texas",
    description:
      "Sign up for your Sleep and Wellness Institute of Texas account to access patient resources, manage appointments, and improve your sleep wellness journey.",
    images: [
      "https://switexas.com/wp-content/uploads/2023/09/pexels-photo-6976597.jpeg",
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
