"use client";

import { Card, CardContent } from "@/components/ui/card";
import { useRouter } from "next/navigation";

const services = [
  { name: "Consultation", path: "/bookings?service=consultation" },
  { name: "Wellness Coaching", path: "/bookings?service=wellness" },
  { name: "Sleep Study", path: "/bookings?service=sleep-study" },
  { name: "Custom Request", path: "/bookings?service=custom" },
];

export default function ServiceShortcuts() {
  const router = useRouter();

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {services.map((s) => (
        <Card
          key={s.name}
          className="cursor-pointer hover:shadow-md transition"
        >
          <CardContent className="p-4 text-center">
            <p className="font-semibold">{s.name}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
