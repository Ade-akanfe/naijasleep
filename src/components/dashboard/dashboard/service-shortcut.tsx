"use client";

import { Card, CardContent } from "@/components/ui/card";
import { useRouter } from "next/navigation";

const services = [
  { name: "Consultation", path: "/book?service=consultation" },
  { name: "Wellness Coaching", path: "/book?service=wellness" },
  { name: "Sleep Study", path: "/book?service=sleep-study" },
  { name: "Custom Request", path: "/book?service=custom" },
];

export default function ServiceShortcuts() {
  const router = useRouter();

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {services.map((s) => (
        <Card
          key={s.name}
          className="cursor-pointer hover:shadow-md transition"
          onClick={() => router.push(s.path)}
        >
          <CardContent className="p-4 text-center">
            <p className="font-semibold">{s.name}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
