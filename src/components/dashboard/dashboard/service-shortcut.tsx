"use client";

import { Card, CardContent } from "@/components/ui/card";
import { useRouter } from "next/navigation";
import { CalendarHeart, ClipboardPlus, MoonStar, MessageSquareText } from "lucide-react";

const services = [
  { name: "Consultation", path: "/bookings?service=consultation", icon: CalendarHeart },
  { name: "Wellness Coaching", path: "/bookings?service=wellness", icon: MessageSquareText },
  { name: "Sleep Study", path: "/bookings?service=sleep-study", icon: MoonStar },
  { name: "Custom Request", path: "/bookings?service=custom", icon: ClipboardPlus },
];

export default function ServiceShortcuts() {
  const router = useRouter();

  return (
    <div>
      <div className="mb-3">
        <h2 className="text-lg font-bold text-slate-900">Book by service</h2>
        <p className="text-sm text-slate-500">Choose the care you need</p>
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {services.map(({ name, path, icon: Icon }) => (
        <Card
          key={name}
          role="button"
          tabIndex={0}
          onClick={() => router.push(path)}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") router.push(path);
          }}
          className="cursor-pointer border-slate-200 transition hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-md"
        >
          <CardContent className="flex min-h-28 flex-col items-center justify-center p-4 text-center">
            <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
              <Icon className="h-5 w-5" />
            </span>
            <p className="text-sm font-bold text-slate-800">{name}</p>
          </CardContent>
        </Card>
      ))}
      </div>
    </div>
  );
}
