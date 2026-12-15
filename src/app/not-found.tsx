"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Compass, Home } from "lucide-react";
import HomeHeader from "@/components/homepage/header";

export default function NotFound() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-slate-50">
      <HomeHeader />
      <main className="relative flex min-h-[calc(100vh-72px)] items-center justify-center overflow-hidden px-4 py-16">
        <div className="absolute left-1/2 top-10 h-72 w-72 -translate-x-1/2 rounded-full bg-emerald-100/70 blur-3xl" />
        <div className="relative w-full max-w-2xl text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl border border-emerald-100 bg-white shadow-xl shadow-emerald-900/10">
            <Compass className="h-10 w-10 text-emerald-700" />
          </div>

          <p className="mt-7 text-xs font-bold uppercase tracking-[0.28em] text-emerald-700">
            Page not found
          </p>
          <h1 className="mt-3 text-7xl font-black tracking-tight text-slate-950 sm:text-8xl">
            404
          </h1>
          <h2 className="mt-3 text-xl font-bold text-slate-800 sm:text-2xl">
            We could not find that page
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500 sm:text-base">
            The link may be outdated, or the page may have moved. You can return
            home or go back to the previous page.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-emerald-700 px-6 text-sm font-bold text-white shadow-lg shadow-emerald-900/15 transition hover:-translate-y-0.5 hover:bg-emerald-800"
            >
              <Home className="h-4 w-4" />
              Go home
            </Link>
            <button
              type="button"
              onClick={() => router.back()}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 text-sm font-bold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-200 hover:text-emerald-700"
            >
              <ArrowLeft className="h-4 w-4" />
              Go back
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
