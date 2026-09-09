import CreateAccountPage from "@/components/auth/sign-up";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create Account | NaijaSleep",
  description:
    "Create your NaijaSleep patient account to schedule appointments, access sleep study results, and manage your personalized wellness plan securely.",
  keywords: [
    "NaijaSleep account",
    "create patient account",
    "sleep clinic Nigeria signup",
    "sleep wellness registration",
    "telehealth patient portal Nigeria",
    "sleep study signup",
    "CPAP therapy account",
    "register sleep wellness portal",
  ],
  alternates: {
    canonical: "https://naijasleep.com/auth/create-account",
  },
  openGraph: {
    title: "Create Account | NaijaSleep",
    description:
      "Register your NaijaSleep account to manage appointments, view reports, and access expert sleep and wellness resources.",
    url: "https://naijasleep.com/auth/create-account",
    siteName: "NaijaSleep",
    images: [
      {
        url: "/images/2023/09/pexels-photo-6976597.jpeg",
        width: 1200,
        height: 630,
        alt: "NaijaSleep Create Account Portal",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Create Account | NaijaSleep",
    description:
      "Sign up for your NaijaSleep account to access patient resources, manage appointments, and improve your sleep wellness journey.",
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
