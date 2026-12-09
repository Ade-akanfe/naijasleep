"use client";

import { useState, useEffect } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { createClient } from "@/utils/supabase/client";
import { toast } from "sonner";
import { Loader } from "lucide-react";
import { ProfileUser } from "@/types/user-type";

interface BookingTimeSlot {
  start_time?: string;
  id?: string;
  clinic_type?: string;
}

export default function BookingPageComponent() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [selectedReason, setSelectedReason] = useState<string>(""); // NEW
  const [customReason, setCustomReason] = useState<string>(""); // NEW

  const [user, setUser] = useState<string | null>(null);
  const [isBooking, setIsBooking] = useState(false);
  const [loadingTimes, setLoadingTimes] = useState(false);
  const [availableTimeSlots, setAvailableTimeSlots] = useState<
    BookingTimeSlot[]
  >([]);
  const [selectedSlot, setSelectedSlot] = useState<BookingTimeSlot | null>(
    null,
  );

  const [clientMessage, setClientMessage] = useState<string>(""); // NEW

  const supabase = createClient();

  const fetchAvailableSlots = async () => {
    setLoadingTimes(true);
    const dateStr = format(selectedDate!, "yyyy-MM-dd");

    const { data: bookedSlots, error } = await supabase
      .from("calendar_slots")
      .select("id, start_time, clinic_type")
      .gte("start_time", `${dateStr}T00:00:00`)
      .lt("start_time", `${dateStr}T23:59:59`)
      .is("booked_by", null);

    if (error) {
      toast.error("Failed to fetch available slots");
      setLoadingTimes(false);
      return;
    }

    setAvailableTimeSlots(bookedSlots);
    setLoadingTimes(false);
  };

  useEffect(() => {
    if (!selectedDate) return;
    fetchAvailableSlots();
  }, [selectedDate]);

  // const handleBooking = async () => {
  //   if (!selectedDate || !selectedTime || !selectedSlot || !user) return;

  //   if (
  //     !selectedReason ||
  //     (selectedReason === "custom" && !customReason.trim())
  //   ) {
  //     toast.error("Please select a booking reason");
  //     return;
  //   }

  //   const { data: availableData } = await supabase
  //     .from("calendar_slots")
  //     .select()
  //     .eq("booked_by", user)
  //     .eq("completed", false)
  //     .eq("status", "pending")
  //     .single();

  //   if (availableData) {
  //     toast.warning("You have an active booking");
  //     return;
  //   }

  //   setIsBooking(true);

  //   const reasonToSave =
  //     selectedReason === "custom" ? customReason.trim() : selectedReason;

  //   const { error } = await supabase
  //     .from("calendar_slots")
  //     .update({
  //       booked_by: user,
  //       status: "confirmed",
  //       type: reasonToSave,
  //       client_message: clientMessage.trim(), // NEW
  //     })
  //     .eq("id", selectedSlot?.id)
  //     .single();

  //   if (error) {
  //     toast.error(error.message || "Unable to book date");
  //   } else {
  //     setSelectedDate(undefined);
  //     setSelectedTime(null);
  //     setSelectedReason("");
  //     setCustomReason("");
  //     await fetchAvailableSlots();
  //   }

  //   // Send mail
  //   const response = await fetch("/api/send-booking", {
  //     method: "POST",
  //     body: JSON.stringify({ id: selectedSlot?.id, message: clientMessage }),
  //   });

  //   if (!response.ok) {
  //     const result = await response.json();
  //     toast.error(result.message || "Something went wrong");
  //   }

  //   toast.success("Your booking was successful!");
  //   setIsBooking(false);
  // };

  const handleBooking = async () => {
    if (!selectedDate || !selectedTime || !selectedSlot || !user) return;

    if (
      !selectedReason ||
      (selectedReason === "custom" && !customReason.trim())
    ) {
      toast.error("Please select a booking reason");
      return;
    }

    // 🔹 Check profile completeness
    const { data, error: profileError } = await supabase
      .from("profiles")
      .select(
        "id,full_name, phone, language, state, city, address1, email,hippa_pdf,sleep_bang_pdf,sleep_auth_pdf,sleep_epworth_pdf,sleep_history_questionnaire_pdf,registration_pdf,consent_pdf,insurance_card",
      )
      .eq("id", user)
      .single();

    const profile = data as ProfileUser | null;

    if (profileError || !profile) {
      console.error("Failed to fetch booking profile:", profileError);
      toast.error("Unable to fetch profile. Please try again.");
      return;
    }

    const requiredFields = [
      "full_name",
      "phone",
      "language",
      "state",
      "city",
      "address1",
      "email",
      "hippa_pdf",
      "sleep_bang_pdf",
      "sleep_auth_pdf",
      "sleep_epworth_pdf",
      "sleep_history_questionnaire_pdf",
      "registration_pdf",
      "consent_pdf",
      "insurance_card",
    ];

    const incomplete = requiredFields.some(
      (field) => !profile[field as keyof ProfileUser],
    );

    if (incomplete) {
      toast.error(
        "Please complete your profile before booking an appointment.",
      );
      return;
    }

    let hasSavedCard = false;
    try {
      const cardResponse = await fetch("/api/paystack/card", {
        cache: "no-store",
      });
      const cardResult = await cardResponse.json();
      if (!cardResponse.ok) {
        throw new Error(cardResult.error || "Failed to verify saved card");
      }
      const paymentMethods = Array.isArray(cardResult.cards)
        ? cardResult.cards
        : [];
      hasSavedCard = paymentMethods.some(
        (method: { reusable?: boolean; last4?: string | null }) =>
          method.reusable === true && /^\d{4}$/.test(method.last4 || ""),
      );
    } catch (error) {
      console.error("Failed to verify saved booking card:", error);
      toast.error("Unable to verify your saved card. Please try again.");
      return;
    }

    if (!hasSavedCard) {
      toast.error("Please add a payment card before booking an appointment.");
      return;
    }

    // 🔹 Check if they already have an active booking
    const { data: availableData } = await supabase
      .from("calendar_slots")
      .select()
      .eq("booked_by", user)
      .eq("completed", false)
      .eq("status", "pending")
      .single();

    if (availableData) {
      toast.warning("You have an active booking");
      return;
    }

    setIsBooking(true);

    const reasonToSave =
      selectedReason === "custom" ? customReason.trim() : selectedReason;

    const { error } = await supabase
      .from("calendar_slots")
      .update({
        booked_by: user,
        status: "confirmed",
        type: reasonToSave,
        client_message: clientMessage.trim(),
      })
      .eq("id", selectedSlot?.id)
      .single();

    if (error) {
      toast.error(error.message || "Unable to book date");
    } else {
      setSelectedDate(undefined);
      setSelectedTime(null);
      setSelectedReason("");
      setCustomReason("");
      await fetchAvailableSlots();
    }

    // 🔹 Send mail
    const response = await fetch("/api/send-booking", {
      method: "POST",
      body: JSON.stringify({ id: selectedSlot?.id, message: clientMessage }),
    });

    if (!response.ok) {
      const result = await response.json();
      toast.error(result.message || "Something went wrong");
    }

    toast.success("Your booking was successful!");
    setIsBooking(false);
  };

  useEffect(() => {
    const fetchUser = async () => {
      const { data } = await supabase.auth.getUser();
      setUser(data?.user?.id || null);
    };
    fetchUser();
  }, []);

  const getClinicType = (type: string) => {
    switch (type) {
      case "clinic":
        return " block bg-blue-100 text-blue-800 px-2";
      case "telemedicine":
        return "block bg-emerald-100 text-emerald-800 px-2";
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
      <h1 className="text-3xl font-bold text-emerald-700 mb-6">
        Book an Appointment
      </h1>

      <div className="bg-white rounded-xl shadow-md p-6 w-full max-w-xl">
        <h2 className="text-xl mb-4 font-semibold text-gray-800 text-center">
          Select a Date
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
                        ? "bg-emerald-600 text-white border-emerald-600"
                        : "bg-white text-gray-700 border-gray-300"
                    }`}
                  >
                    {format(new Date(slot.start_time!), "hh:mm a")}
                    {slot?.clinic_type ? (
                      <span className={getClinicType(slot.clinic_type)}>
                        {SwitchWords(slot.clinic_type)}
                      </span>
                    ) : (
                      <span className="bg-gray-100 text-gray-800 px-2">
                        Loading...
                      </span>
                    )}
                  </div>
                ))
              )}
            </div>

            {/* Booking reason dropdown */}
            <h2 className="mt-6 text-lg font-medium text-gray-700">
              Reason for Booking
            </h2>
            <select
              value={selectedReason}
              onChange={(e) => setSelectedReason(e.target.value)}
              className="w-full mt-2 p-2 border rounded-lg"
            >
              <option value="">-- Select a reason --</option>
              <option value="consultation">Consultation</option>
              <option value="wellness_coach">Wellness Coach</option>
              <option value="sleep_study">Sleep Study</option>
              <option value="custom">Custom</option>
            </select>

            {selectedReason === "custom" && (
              <input
                type="text"
                value={customReason}
                onChange={(e) => setCustomReason(e.target.value)}
                placeholder="Enter your reason"
                className="w-full mt-3 p-2 border rounded-lg"
              />
            )}
            {/* Always show message input after selecting reason */}
            {selectedReason && (
              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Enter a message to send to Dr
                </label>
                <textarea
                  value={clientMessage}
                  onChange={(e) => setClientMessage(e.target.value)}
                  placeholder="Type your message..."
                  rows={3}
                  className="w-full p-2 border rounded-lg resize-none"
                />
              </div>
            )}
          </>
        )}

        <Button
          className="mt-8 w-full bg-emerald-700 hover:bg-emerald-800 text-white font-semibold disabled:bg-emerald-400 disabled:hover:bg-emerald-500 disabled:cursor-not-allowed cursor-pointer "
          disabled={
            !selectedDate || !selectedTime || isBooking || !selectedReason
          }
          onClick={handleBooking}
        >
          {isBooking ? "Booking..." : "Confirm Booking"}
        </Button>
      </div>
    </div>
  );
}
