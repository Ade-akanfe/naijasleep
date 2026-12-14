"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ExternalLink } from "lucide-react";

const resources = [
  {
    title: "Sleep hygiene tips",
    href: "/document/Center for Sleep and Wellness-Sleep-Hygiene-Leaflet.pdf",
  },
  {
    title: "Patient Instruction – Sleep Study",
    href: "/document/patient-instruction-sleep-study.pdf",
  },
  {
    title: "Patient Sleep Study Checklist",
    href: "/document/patient-sleep-study-checklist.pdf",
  },
  { title: "Sleep Hygiene", href: "/document/sleep-hygiene.pdf" },
];

export default function WellnessResources() {
  return (
    <Card className="border-slate-200 shadow-sm">
      <CardHeader>
        <CardTitle>Wellness Resources</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="grid gap-2 sm:grid-cols-2">
          {resources.map((r) => (
            <li key={r.href}>
              <Link
                href={r.href}
                className="group flex items-center justify-between rounded-lg border border-slate-200 px-3 py-3 text-sm font-semibold text-slate-700 transition hover:border-emerald-200 hover:bg-emerald-50/50 hover:text-emerald-800"
                target="_blank"
              >
                {r.title}
                <ExternalLink className="h-4 w-4 text-slate-400 group-hover:text-emerald-700" />
              </Link>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

