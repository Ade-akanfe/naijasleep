// app/not-found.tsx
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeftCircleIcon, Home } from "lucide-react";
import HomeHeader from "@/components/homepage/header";

export default function NotFound() {
  const router = useRouter();

  return (
    <div className="flex flex-col">
      <HomeHeader />
      <div className="flex flex-col items-center justify-center min-h-[90vh] bg-gray-100 px-4">
        <h1 className="text-6xl font-bold text-emerald-700 mb-4">404</h1>
        <p className="text-lg text-gray-600 mb-8 text-center">
          Oops! The page you’re looking for doesn’t exist.
        </p>

        <div className="flex flex-wrap gap-5">
          {/* Go Home */}
          <Link
            href="/"
            className="flex items-center gap-2 bg-emerald-700 hover:bg-emerald-800 font-semibold text-xl cursor-pointer text-gray-100 p-3 rounded-md"
          >
            <Home size={30} /> Go Home
          </Link>

          {/* Go Back */}
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 bg-emerald-700 hover:bg-emerald-800 font-semibold text-xl cursor-pointer text-gray-100 p-3 rounded-md"
          >
            <ArrowLeftCircleIcon size={30} /> Go Back
          </button>
        </div>
      </div>
    </div>
  );
}
