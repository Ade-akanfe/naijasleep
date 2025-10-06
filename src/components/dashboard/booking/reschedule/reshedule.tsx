"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { createClient } from "@/utils/supabase/client";
import { toast } from "sonner";
import { Loader } from "lucide-react";
import Bookings from "@/types/booking-type";
import { useRouter } from "next/navigation";

interface BookingTimeSlot {
  start_time?: string;
  id?: string;
  clinic_type?: string;
}

export default function ReschedulePageComponent() {
  const supabase = createClient();
  const searchParams = useSearchParams();
  const appointmentId = searchParams.get("id");

  const [currentAppointment, setCurrentAppointment] = useState<Bookings | null>(
    null
  );
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<BookingTimeSlot | null>(
    null
  );
  const [availableTimeSlots, setAvailableTimeSlots] = useState<
    BookingTimeSlot[]
  >([]);
  const [loadingTimes, setLoadingTimes] = useState(false);
  const [isRescheduling, setIsRescheduling] = useState(false);
  const [clientMessage, setClientMessage] = useState("");
  const router = useRouter();

  const [user, setUser] = useState<string | null>(null);

  // Fetch user
  useEffect(() => {
    const fetchUser = async () => {
      const { data } = await supabase.auth.getUser();
      setUser(data?.user?.id || null);
    };
    fetchUser();
  }, []);

  // Fetch current appointment
  useEffect(() => {
    if (!appointmentId) return;

    const fetchAppointment = async () => {
      const { data, error } = await supabase
        .from("calendar_slots")
        .select("*")
        .eq("id", appointmentId)
        .single();

      if (error) {
        console.error(error);
        toast.error("Failed to fetch appointment");
        return;
      }

      setCurrentAppointment(data);
      setSelectedDate(data.start_time ? new Date(data.start_time) : undefined);
      setSelectedTime(data.start_time || null);
      setClientMessage(data.client_message);
    };

    fetchAppointment();
  }, [appointmentId]);

  // Fetch available slots for selected date
  const fetchAvailableSlots = async () => {
    if (!selectedDate) return;

    setLoadingTimes(true);
    const dateStr = format(selectedDate, "yyyy-MM-dd");

    const { data: slots, error } = await supabase
      .from("calendar_slots")
      .select("id, start_time, clinic_type")
      .gte("start_time", `${dateStr}T00:00:00`)
      .lt("start_time", `${dateStr}T23:59:59`)
      .is("booked_by", null);

    if (error) {
      toast.error("Failed to fetch available slots");
      console.error(error);
      setLoadingTimes(false);
      return;
    }

    setAvailableTimeSlots(slots || []);
    setLoadingTimes(false);
  };

  useEffect(() => {
    if (selectedDate) fetchAvailableSlots();
  }, [selectedDate]);

  const handleReschedule = async () => {
    if (!user || !selectedSlot || !currentAppointment) return;

    setIsRescheduling(true);

    try {
      // 1️⃣ Clear old slot
      const { error: oldError } = await supabase
        .from("calendar_slots")
        .update({ booked_by: null, status: "available" })
        .eq("id", currentAppointment.id);

      if (oldError) throw oldError;

      // 2️⃣ Assign new slot
      const { error: newError } = await supabase
        .from("calendar_slots")
        .update({
          booked_by: user,
          status: "confirmed",
          client_message: clientMessage.trim(),
        })
        .eq("id", selectedSlot.id);

      if (newError) throw newError;

      const response = await fetch("/api/send-reschedule-email", {
        method: "POST",
        body: JSON.stringify({ id: selectedSlot?.id, message: clientMessage }),
      });

      if (!response.ok) {
        const result = await response.json();
        toast.error(result.message || "Something went wrong");
      }

      toast.success("Appointment rescheduled successfully!");
      setCurrentAppointment(null); // optionally redirect or clear
      router.push("/dashboard");
    } catch (err: unknown) {
      console.error(err);
      const errMessage =
        typeof err === "object" && err !== null && "message" in err
          ? err.message
          : "Failed to reschedule";
      toast.error(errMessage as string);
    }

    setIsRescheduling(false);
  };

  if (!currentAppointment) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600">
        <Loader className="animate-spin" />
      </div>
    );
  }

  const getClinicType = (type: string) => {
    switch (type) {
      case "clinic":
        return " block bg-blue-100 text-blue-800 px-2";
      case "telemedicine":
        return "block bg-purple-100 text-purple-800 px-2";
      default:
        return "bg-gray-100 text-gray-800";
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

  return (
    <div className="min-h-screen lg:p-6 bg-gray-100 flex flex-col items-center">
      <h1 className="text-3xl font-bold text-purple-700 mb-6">
        Reschedule Appointment
      </h1>

      <div className="bg-white rounded-xl shadow-md p-6 w-full max-w-xl">
        <h2 className="text-xl mb-4 font-semibold text-gray-800 text-center">
          Select a New Date
        </h2>

        <Calendar
          mode="single"
          selected={selectedDate}
          onSelect={setSelectedDate}
          disabled={{ before: new Date() }}
          className="w-full"
        />

        {selectedDate && (
          <>
            <h2 className="mt-6 text-lg font-medium text-gray-700">
              Select a Time
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 mt-3">
              {loadingTimes ? (
                <p className="text-center col-span-full text-gray-500">
                  <Loader className="animate-spin mx-auto" />
                </p>
              ) : availableTimeSlots.length === 0 ? (
                <p className="text-center col-span-full text-gray-500">
                  No available times
                </p>
              ) : (
                availableTimeSlots.map((slot) => (
                  <div
                    key={slot.id}
                    onClick={() => {
                      setSelectedTime(slot.start_time!);
                      setSelectedSlot(slot);
                    }}
                    className={`cursor-pointer text-center py-3 px-4 rounded-lg border transition hover:shadow-md ${
                      selectedTime === slot.start_time
                        ? "bg-purple-600 text-white border-purple-600"
                        : "bg-white text-gray-700 border-gray-300"
                    }`}
                  >
                    {format(new Date(slot.start_time!), "hh:mm a")}
                    <span
                      className={getClinicType(
                        slot?.clinic_type ?? "loading..."
                      )}
                    >
                      {SwitchWords(slot?.clinic_type ?? "loading...")}
                    </span>
                  </div>
                ))
              )}
            </div>

            {/* Message to Dr */}
            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Enter a message (optional)
              </label>
              <textarea
                value={clientMessage}
                onChange={(e) => setClientMessage(e.target.value)}
                placeholder="Type your message to send to Doctor ...."
                rows={3}
                className="w-full p-2 border rounded-lg resize-none"
              />
            </div>
          </>
        )}

        <Button
          className="mt-8 w-full bg-purple-700 hover:bg-purple-800 text-white font-semibold"
          disabled={!selectedDate || !selectedTime || isRescheduling}
          onClick={handleReschedule}
        >
          {isRescheduling ? "Rescheduling..." : "Confirm Reschedule"}
        </Button>
      </div>
    </div>
  );
}
