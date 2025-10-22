import ResetPasswordPage from "@/components/auth/reset-password";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reset Password | Sleep and Wellness Institute of Texas",
  description:
    "Reset your Sleep and Wellness Institute of Texas account password securely. Regain access to your patient dashboard and continue managing your sleep and wellness journey.",
  keywords: [
    "Sleep and Wellness Institute of Texas reset password",
    "reset patient password",
    "SWITexas password recovery",
    "sleep clinic account reset",
    "sleep wellness portal password",
    "reset sleep study login",
  ],
  alternates: {
    canonical: "https://switexas.com/auth/reset-password",
  },
  openGraph: {
    title: "Reset Password | Sleep and Wellness Institute of Texas",
    description:
      "Securely reset your Sleep and Wellness Institute of Texas account password to access your patient dashboard, appointments, and reports.",
    url: "https://switexas.com/auth/reset-password",
    siteName: "Sleep and Wellness Institute of Texas",
    images: [
      {
        url: "https://switexas.com/wp-content/uploads/2023/09/pexels-photo-6976597.jpeg",
        width: 1200,
        height: 630,
        alt: "Sleep and Wellness Institute of Texas Reset Password Portal",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Reset Password | Sleep and Wellness Institute of Texas",
    description:
      "Forgot your password? Reset it securely to continue managing your sleep wellness care at the Sleep and Wellness Institute of Texas.",
    images: [
      "https://switexas.com/wp-content/uploads/2023/09/pexels-photo-6976597.jpeg",
    ],
  },
};



const ForgotPasswordPage = () => {
  return (
    <div className="w-full">
      <ResetPasswordPage />
    </div>
  );
};
export default ForgotPasswordPage;
