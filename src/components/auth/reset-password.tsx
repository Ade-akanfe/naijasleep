"use client";

import { Suspense } from "react";
import { motion } from "framer-motion";
import ResetPasswordPageHelper from "./reset-password-helper";

export default function ResetPasswordPage() {
  return (
    <Suspense
      fallback={
        <div className="h-[80vh] bg-gray-100 flex items-center justify-center">
          <motion.img
            src="/naijasleep-logo.png"
            alt="Loading..."
            className="w-24 h-24 mix-blend-multiply"
            animate={{
              opacity: [0.4, 1, 0.4],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>
      }
    >
      <ResetPasswordPageHelper />
    </Suspense>
  );
}
