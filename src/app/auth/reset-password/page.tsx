import ResetPasswordPage from "@/components/auth/reset-password";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reset Password | Center for Sleep and Wellness",
  description:
    "Reset your Center for Sleep and Wellness account password securely. Regain access to your patient dashboard and continue managing your sleep and wellness journey.",
  keywords: [
    "Center for Sleep and Wellness reset password",
    "reset patient password",
    "Center for Sleep and Wellness password recovery",
    "sleep clinic account reset",
    "sleep wellness portal password",
    "reset sleep study login",
  ],
  alternates: {
    canonical: "https://Center for Sleep and Wellness.com/auth/reset-password",
  },
  openGraph: {
    title: "Reset Password | Center for Sleep and Wellness",
    description:
      "Securely reset your Center for Sleep and Wellness account password to access your patient dashboard, appointments, and reports.",
    url: "https://Center for Sleep and Wellness.com/auth/reset-password",
    siteName: "Center for Sleep and Wellness",
    images: [
      {
        url: "/images/2023/09/pexels-photo-6976597.jpeg",
        width: 1200,
        height: 630,
        alt: "Center for Sleep and Wellness Reset Password Portal",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Reset Password | Center for Sleep and Wellness",
    description:
      "Forgot your password? Reset it securely to continue managing your sleep wellness care at the Center for Sleep and Wellness.",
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
