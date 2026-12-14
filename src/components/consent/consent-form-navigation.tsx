"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function ConsentFormNavigation({
  title,
}: {
  title: string;
}) {
  return (
    <div className="mb-6 flex flex-col gap-3 rounded-xl border border-emerald-100 bg-emerald-50/70 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm font-semibold text-emerald-950">{title}</p>
      <Link
        href="/dashboard"
        className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-lg border border-emerald-200 bg-white px-4 py-2 text-sm font-semibold text-emerald-800 transition-colors hover:border-emerald-400 hover:bg-emerald-100 sm:w-auto"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Dashboard
      </Link>
    </div>
  );
}
