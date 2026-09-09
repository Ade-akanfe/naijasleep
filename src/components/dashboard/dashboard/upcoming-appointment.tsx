"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import Bookings from "@/types/booking-type";
import { IoCalendarOutline } from "react-icons/io5";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function UpcomingAppointments({ userId }: { userId?: string }) {
  const supabase = createClient();
  const [appointment, setAppointment] = useState<Bookings | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // Fetch next confirmed appointment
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
        .eq("completed", false)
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
    if (!appointment || !appointment.start_time) return;

    try {
      const startTime = new Date(appointment.start_time);
      const now = new Date();
      const diffInHours =
        (startTime.getTime() - now.getTime()) / (1000 * 60 * 60);

      let updateData: Bookings = { status: "cancelled" };
      let isReleasing = false;

      if (diffInHours >= 24) {
        updateData = { booked_by: "", status: "pending" };
        isReleasing = true;
      }

      // Update appointment status to cancelled or pending
      const { error } = await supabase
        .from("calendar_slots")
        .update(updateData)
        .eq("id", id);

      if (error) throw error;

      // Send cancellation request to API (for emails)
      const response = await fetch("/api/cancel", {
        method: "POST",
        body: JSON.stringify({ id, message: "" }), // No custom message in this view yet
      });

      if (!response.ok) {
        console.error("Failed to send cancellation email");
      }

      toast.success(
        isReleasing
          ? "Appointment cancelled and slot released"
          : "Appointment cancelled successfully"
      );
      setAppointment(null); // Clear the current appointment
    } catch (err) {
      console.error(err);
      toast.error("Failed to cancel appointment");
    }
  };

  const SwitchWords = (type: string) => {
    switch (type) {
      case "clinic":
        return "Physical Clinic";
      case "telemedicine":
        return "Telemedicine";
      default:
        return "loading...";
    }
  };

  // Loading state
  if (loading)
    return (
      <Card className="animate-pulse border-gray-200">
        <CardHeader>
          <CardTitle>Upcoming Appointment</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-400">Loading…</p>
        </CardContent>
      </Card>
    );

  // No upcoming appointment
  if (!appointment)
    return (
      <Card className="bg-gray-50 border-gray-200">
        <CardHeader>
          <CardTitle>Upcoming Appointment</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-gray-500">No upcoming appointments.</p>
          <Button
            size="sm"
            className="bg-blue-600 hover:bg-blue-700 text-white"
            onClick={() => {
              router.push("/bookings");
            }}
          >
            Book an appointment
          </Button>
        </CardContent>
      </Card>
    );

  // Single upcoming appointment view
  return (
    <Card className="border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-300">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg text-gray-700 font-semibold">
          <IoCalendarOutline className="w-5 h-5 text-blue-600" />
          Upcoming Appointment
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex justify-between items-start">
          {/* Left: Appointment details */}
          <div className="space-y-2">
            {/* Service Name */}
            <p className="text-xl font-bold text-gray-900">
              {appointment.type?.toUpperCase()},{" "}
              {SwitchWords(appointment.clinic_type!)}
            </p>

            {/* Appointment Date & Time */}
            <p className="text-sm text-gray-500">
              {new Date(appointment.start_time!).toLocaleString(undefined, {
                weekday: "short",
                year: "numeric",
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}
              {" - "}
              {new Date(appointment.end_time!).toLocaleTimeString(undefined, {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>

            {/* Status */}
            <p className="text-sm">
              <span className="font-semibold">Status: </span>
              {appointment.completed ? (
                <span className="text-green-600">✅ Completed</span>
              ) : (
                <span className="text-orange-500">⏳ Pending</span>
              )}
            </p>

            {/* Notes */}
            {appointment.client_message && (
              <p className="text-sm text-gray-700">
                <span className="font-semibold">Notes: </span>
                {appointment.client_message}
              </p>
            )}
          </div>

          {/* Right: Vertical action buttons */}
          <div className="flex flex-col gap-2 ml-4">
            <Link
              href={`/bookings/reschedule?id=${appointment.id}`}
              className="bg-emerald-600 hover:bg-pruple-700 text-white px-4 font-semibold cursor-pointer rounded-sm py-2"
            >
              Reschedule
            </Link>
            <Button
              size="sm"
              variant="destructive"
              className="px-4 cursor-pointer font-semibold py-2"
              onClick={() => cancelAppointment(appointment.id!)}
            >
              Cancel
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
