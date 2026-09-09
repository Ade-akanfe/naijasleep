import ResetPasswordPage from "@/components/auth/reset-password";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reset Password | NaijaSleep",
  description:
    "Reset your NaijaSleep account password securely. Regain access to your patient dashboard and continue managing your sleep and wellness journey.",
  keywords: [
    "NaijaSleep reset password",
    "reset patient password",
    "NaijaSleep password recovery",
    "sleep clinic account reset",
    "sleep wellness portal password",
    "reset sleep study login",
  ],
  alternates: {
    canonical: "https://naijasleep.com/auth/reset-password",
  },
  openGraph: {
    title: "Reset Password | NaijaSleep",
    description:
      "Securely reset your NaijaSleep account password to access your patient dashboard, appointments, and reports.",
    url: "https://naijasleep.com/auth/reset-password",
    siteName: "NaijaSleep",
    images: [
      {
        url: "/images/2023/09/pexels-photo-6976597.jpeg",
        width: 1200,
        height: 630,
        alt: "NaijaSleep Reset Password Portal",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Reset Password | NaijaSleep",
    description:
      "Forgot your password? Reset it securely to continue managing your sleep wellness care at the NaijaSleep.",
    images: [
      "/images/2023/09/pexels-photo-6976597.jpeg",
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
