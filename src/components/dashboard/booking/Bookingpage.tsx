// app/booking/page.tsx
"use client";

import { useState, useEffect } from "react";
import { Calendar } from "@/components/ui/calendar"; // or your date picker
import { Button } from "@/components/ui/button";
import { format } from "date-fns";

const mockUnavailableDates = ["2025-08-01", "2025-08-05", "2025-08-10"];
const mockTimeSlots = ["10:00 AM", "12:00 PM", "2:00 PM", "4:00 PM"];

export default function BookingPageComponent() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [unavailableDates, setUnavailableDates] = useState<string[]>([]);
  const [isBooking, setIsBooking] = useState(false);

  useEffect(() => {
    // Replace with supabase fetch if needed
    setUnavailableDates(mockUnavailableDates);
  }, []);

  const handleBooking = async () => {
    if (!selectedDate || !selectedTime) return;
    setIsBooking(true);
    // TODO: Save to Supabase or backend
    setTimeout(() => {
      alert(`Booked for ${format(selectedDate, "PPP")} at ${selectedTime}`);
      setIsBooking(false);
    }, 1000);
  };

  const isDateUnavailable = (date: Date) => {
    const formatted = format(date, "yyyy-MM-dd");
    return unavailableDates.includes(formatted);
  };

  const availableTimeSlots =
    selectedDate && !isDateUnavailable(selectedDate) ? mockTimeSlots : [];

  return (
    <div className="min-h-screen lg:p-6 bg-gray-100 flex flex-col items-center">
      <h1 className="text-3xl font-bold text-purple-700 mb-6">Book a Call</h1>

      <div className="bg-white rounded-xl shadow-md p-6 w-full max-w-xl">
        <h2 className="text-xl mb-4 font-semibold text-gray-800 text-center">
          Select a Date
        </h2>

        <Calendar
          mode="single"
          selected={selectedDate}
          onSelect={setSelectedDate}
          disabled={(date) => isDateUnavailable(date)}
          className="w-full"
        />

        {selectedDate && !isDateUnavailable(selectedDate) && (
          <>
            <h2 className="mt-6 text-lg font-medium text-gray-700">
              Select a Time
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-3">
              {availableTimeSlots.map((time) => (
                <Button
                  key={time}
                  variant={selectedTime === time ? "default" : "outline"}
                  className={`w-full ${
                    selectedTime === time ? "bg-purple-600 text-white" : ""
                  }`}
                  onClick={() => setSelectedTime(time)}
                >
                  {time}
                </Button>
              ))}
            </div>
          </>
        )}

        <Button
          className="mt-8 w-full bg-purple-700 hover:bg-purple-800 text-white font-semibold"
          disabled={!selectedDate || !selectedTime || isBooking}
          onClick={handleBooking}
        >
          {isBooking ? "Booking..." : "Confirm Booking"}
        </Button>
      </div>
    </div>
  );
}
