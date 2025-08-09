"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const resources = [
  { title: "Sleep hygiene tips", href: "/resources/sleep-hygiene" },
  { title: "Nutrition for better sleep", href: "/resources/nutrition" },
  { title: "Beginner exercise plan", href: "/resources/exercise" },
  { title: "Stress management", href: "/resources/stress" },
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
              <Link href={r.href} className="text-sm font-medium hover:underline">
                {r.title}
              </Link>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
