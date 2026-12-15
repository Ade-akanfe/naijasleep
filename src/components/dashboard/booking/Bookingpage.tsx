"use client";

import { useState, useEffect } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { createClient } from "@/utils/supabase/client";
import { toast } from "sonner";
import {
  CalendarDays,
  Clock3,
  Loader,
  MapPin,
  MessageSquareText,
  Stethoscope,
  Video,
} from "lucide-react";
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

  const bookingOptions = {
    initial_consultation: {
      label: "Initial Consultation",
      price: "₦80,000",
    },
    follow_up_consultation: {
      label: "Follow Up Consultation",
      price: "₦45,000",
    },
    home_sleep_study: {
      label: "Home Sleep Study",
      price: "₦350,000",
    },
    in_lab_sleep_study: {
      label: "In-Lab Sleep Study",
      price: "₦850,000",
    },
    cpap: {
      label: "CPAP",
      price: "Variable",
    },
  } as const;

  const selectedBookingOption =
    selectedReason && selectedReason in bookingOptions
      ? bookingOptions[selectedReason as keyof typeof bookingOptions]
      : null;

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

    if (!selectedReason) {
      toast.error("Please select a booking reason");
      return;
    }

    // 🔹 Check profile completeness
    const { data, error: profileError } = await supabase
      .from("profiles")
      .select(
        "id,full_name, phone, language, state, city, address1, email,hippa_pdf,sleep_bang_pdf,sleep_auth_pdf,sleep_epworth_pdf,sleep_history_questionnaire_pdf,registration_pdf,consent_pdf",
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
      "hippa_pdf",
      "sleep_bang_pdf",
      "sleep_auth_pdf",
      "sleep_epworth_pdf",
      "sleep_history_questionnaire_pdf",
      "registration_pdf",
      "consent_pdf",
    ];

    const incomplete = requiredFields.some(
      (field) => !profile[field as keyof ProfileUser],
    );

    if (incomplete) {
      toast.error(
        "Please complete the required consent forms before booking.",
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
      selectedBookingOption?.label || selectedReason;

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
      await fetchAvailableSlots();
    }

    // 🔹 Send mail
    const response = await fetch("/api/send-booking", {
      method: "POST",
      body: JSON.stringify({ id: selectedSlot?.id, message: clientMessage }),
    });

    if (!response.ok) {
      const result = await response.json();
      toast.success("Your booking was successful.");
      toast.warning(
        result.message ||
          "Your booking was saved, but the confirmation email could not be sent.",
      );
    } else {
      toast.success("Your booking was successful! Confirmation emails sent.");
    }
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
    <div className="space-y-6 pb-10">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">
          Schedule care
        </p>
        <h1 className="mt-1 text-2xl font-bold text-slate-950 sm:text-3xl">
          Book an Appointment
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-500">
          Choose an available date and time, then tell us why you are visiting.
        </p>
      </div>

      <div className="mx-auto grid max-w-5xl gap-5 lg:grid-cols-[minmax(0,620px)_320px]">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="mb-5 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
              <CalendarDays className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-bold text-slate-950">Select a date</h2>
              <p className="text-sm text-slate-500">Available days are shown on the calendar</p>
            </div>
          </div>

          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={(date) => {
              setSelectedDate(date);
              setSelectedTime(null);
              setSelectedSlot(null);
            }}
            disabled={{ before: new Date() }}
            className="mx-auto w-full rounded-xl border border-slate-200"
          />

          {selectedDate && (
            <div className="mt-6 border-t border-slate-100 pt-6">
              <div className="mb-3 flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                  <Clock3 className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="font-bold text-slate-950">Select a time</h2>
                  <p className="text-xs text-slate-500">
                    {format(selectedDate, "EEEE, MMMM d")}
                  </p>
                </div>
              </div>

              {loadingTimes ? (
                <div className="flex h-24 items-center justify-center">
                  <Loader className="animate-spin text-emerald-600" />
                </div>
              ) : availableTimeSlots.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-8 text-center text-sm text-slate-500">
                  No available times for this date.
                </div>
              ) : (
                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                  {availableTimeSlots.map((slot) => {
                    const selected = selectedTime === slot.start_time;
                    const clinicType = slot.clinic_type || "";
                    return (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={() => {
                          setSelectedTime(slot.start_time!);
                          setSelectedSlot(slot);
                        }}
                        className={`rounded-xl border p-3 text-left transition ${
                          selected
                            ? "border-emerald-600 bg-emerald-50 ring-2 ring-emerald-100"
                            : "border-slate-200 bg-white hover:border-emerald-300 hover:bg-emerald-50/40"
                        }`}
                      >
                        <span className="block text-sm font-bold text-slate-950">
                          {format(new Date(slot.start_time!), "hh:mm a")}
                        </span>
                        <span className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                          {clinicType === "telemedicine" ? (
                            <Video className="h-3.5 w-3.5 text-emerald-700" />
                          ) : (
                            <MapPin className="h-3.5 w-3.5 text-emerald-700" />
                          )}
                          {SwitchWords(clinicType)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>

        <aside className="h-fit space-y-5 lg:sticky lg:top-24">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="font-bold text-slate-950">Booking details</h2>

            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 px-3 py-3 text-sm">
                <span className="text-slate-500">Date</span>
                <span className="font-bold text-slate-900">
                  {selectedDate ? format(selectedDate, "MMM d, yyyy") : "Not selected"}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 px-3 py-3 text-sm">
                <span className="text-slate-500">Time</span>
                <span className="font-bold text-slate-900">
                  {selectedTime
                    ? format(new Date(selectedTime), "hh:mm a")
                    : "Not selected"}
                </span>
              </div>
            </div>

            <div className="mt-5">
              <label className="mb-1.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-slate-600">
                <Stethoscope className="h-4 w-4 text-emerald-700" />
                Reason for booking
              </label>
              <select
                value={selectedReason}
                onChange={(e) => setSelectedReason(e.target.value)}
                className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              >
                <option value="">Select a reason</option>
                {Object.entries(bookingOptions).map(([value, option]) => (
                  <option key={value} value={value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            {selectedBookingOption && (
              <div className="mt-3 flex items-center justify-between rounded-xl border border-sky-100 bg-sky-50 px-3 py-3">
                <span className="text-sm text-slate-600">Selected service</span>
                <span className="text-base font-black text-sky-700">
                  {selectedBookingOption.price}
                </span>
              </div>
            )}

            {selectedReason && (
              <div className="mt-4">
                <label className="mb-1.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-slate-600">
                  <MessageSquareText className="h-4 w-4 text-emerald-700" />
                  Message for the doctor
                </label>
                <textarea
                  value={clientMessage}
                  onChange={(e) => setClientMessage(e.target.value)}
                  placeholder="Add any helpful details..."
                  rows={4}
                  className="w-full resize-none rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                />
              </div>
            )}

            <Button
              className="mt-5 h-11 w-full bg-sky-600 text-sm font-bold text-white hover:bg-sky-700 disabled:bg-slate-300"
              disabled={
                !selectedDate ||
                !selectedTime ||
                isBooking ||
                !selectedReason
              }
              onClick={handleBooking}
            >
              {isBooking ? (
                <>
                  <Loader className="mr-2 h-4 w-4 animate-spin" />
                  Booking...
                </>
              ) : (
                "Confirm Booking"
              )}
            </Button>
          </div>
        </aside>
      </div>
    </div>
  );
}
