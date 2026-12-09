"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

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
    <Card>
      <CardHeader>
        <CardTitle>Wellness Resources</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2">
          {resources.map((r) => (
            <li key={r.href}>
              <Link
                href={r.href}
                className="text-sm font-medium hover:underline"
                target="_blank"
              >
                {r.title}
              </Link>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

