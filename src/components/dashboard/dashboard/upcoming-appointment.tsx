"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import Bookings from "@/types/booking-type";

export default function UpcomingAppointments({ userId }: { userId?: string }) {
  const supabase = createClient();
  const [appointment, setAppointment] = useState<Bookings | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) return;
    const fetchNext = async () => {
      setLoading(true);
      const now = new Date().toISOString();
      const { data, error } = await supabase
        .from("calendar_slots")
        .select("*")
        .eq("booked_by", userId)
        .eq("status", "confirmed")
        .gte("start_time", now)
        .order("start_time", { ascending: true })
        .limit(1);
      if (error) console.error(error);
      setAppointment(data?.[0] ?? null);
      setLoading(false);
    };
    fetchNext();
  }, [userId]);

  const cancelAppointment = async (id: string) => {
    // remove yourself from booking kinni

    console.log(id);
  };

  if (loading)
    return (
      <Card>
        <CardHeader>
          <CardTitle>Upcoming Appointment</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Loading…</p>
        </CardContent>
      </Card>
    );

  if (!appointment)
    return (
      <Card>
        <CardHeader>
          <CardTitle>Upcoming Appointment</CardTitle>
        </CardHeader>
        <CardContent>
          <p>No upcoming appointments.</p>
          <div className="mt-3">
            <Button onClick={() => window.location.assign("/book")}>
              Book an appointment
            </Button>
          </div>
        </CardContent>
      </Card>
    );

  return (
    <Card>
      <CardHeader>
        <CardTitle>Upcoming Appointment</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Service name */}
        <p className="text-lg font-semibold text-gray-900">
          {appointment.service}
        </p>

        {/* Appointment date */}
        <p className="text-sm text-gray-500">
          {new Date(appointment.start_time!).toLocaleString(undefined, {
            weekday: "short",
            year: "numeric",
            month: "short",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          })}
        </p>

        {/* Action buttons */}
        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            className="px-4"
            onClick={() =>
              window.location.assign(`/book/reschedule?id=${appointment.id}`)
            }
          >
            Reschedule
          </Button>
          <Button
            size="sm"
            variant="destructive"
            className="px-4 cursor-pointer"
            onClick={() => cancelAppointment(appointment.id!)}
          >
            Cancel
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
