// "use client";

// import { useState, useEffect } from "react";
// import { Calendar } from "@/components/ui/calendar";
// import { Button } from "@/components/ui/button";
// import { format, isBefore, startOfDay } from "date-fns";
// import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
// import { toast } from "sonner";
// import { Loader } from "lucide-react";
// import { createClient } from "@/utils/supabase/client";

// interface BookingTimeSlot {
//   // Assuming you pass the user ID as a prop
//   start_time?: string;
//   id?: string;
// }

// export default function BookingPageComponent() {
//   const [selectedDate, setSelectedDate] = useState<Date | undefined>();
//   const [selectedTime, setSelectedTime] = useState<string | null>(null);
//   const [user, setUser] = useState<string | null>(null); // Replace with your user type

//   const [isBooking, setIsBooking] = useState(false);
//   const [loadingTimes, setLoadingTimes] = useState(false);
//   const [availableTimeSlots, setAvailableTimeSlots] = useState<
//     BookingTimeSlot[]
//   >([]);
//   const [selectedSlot, setSelectedSlot] = useState<BookingTimeSlot | null>(
//     null
//   );

//   const supabase = createClient();

//   const fetchAvailableSlots = async () => {
//     setLoadingTimes(true);
//     const dateStr = format(selectedDate!, "yyyy-MM-dd");

//     const { data: bookedSlots, error } = await supabase
//       .from("calendar_slots")
//       .select("id, start_time")
//       .gte("start_time", `${dateStr}T00:00:00`)
//       .lt("start_time", `${dateStr}T23:59:59`)
//       .is("booked_by", null);

//     if (error) {
//       console.error(error);
//       toast.error("Failed to fetch available slots");
//       setLoadingTimes(false);
//       return;
//     }

//     // Generate all 30-minute intervals (48 slots)

//     setAvailableTimeSlots(bookedSlots);
//     setLoadingTimes(false);
//   };
//   // Load time slots when date is selected
//   useEffect(() => {
//     if (!selectedDate) return;

//     fetchAvailableSlots();
//   }, [selectedDate]);

//   const handleBooking = async () => {
//     if (!selectedDate || !selectedTime || !selectedSlot || !user) return;

//     const { data: availableData, error: availableError } = await supabase
//       .from("calendar_slots")
//       .select()
//       .eq("booked_by", user)
//       .eq("completed", false)
//       .eq("status", "pending")
//       .single();

//     if (availableData) {
//       toast.warning("You have an active Booking");
//       return;
//     }

//     setIsBooking(true);

//     const { data, error } = await supabase
//       .from("calendar_slots")
//       .update({ booked_by: user, status: "confirmed" })
//       .eq("id", selectedSlot?.id)
//       .single();

//     if (error) {
//       toast.error(error.message || "unable to book date");
//     } else {
//       console.log("Booking successful:", data);
//       toast.success("Your booking was successful!");
//       // optionally reset selections
//       setSelectedDate(undefined);
//       setSelectedTime(null);
//       await fetchAvailableSlots();
//     }
//     // send mail to both party
//     const response = await fetch("/api/send-booking", {
//       method: "POST",
//       body: JSON.stringify({
//         id: selectedSlot?.id,
//       }),
//     });

//     const result = await response.json();
//     if (!response.ok) {
//       toast.error(result.message || "something went wrong");
//       return;
//     }
//     console.log(result);

//     setIsBooking(false);
//   };

//   useEffect(() => {
//     const fetchUser = async () => {
//       const { data } = await supabase.auth.getUser();
//       setUser(data?.user?.id || null);
//     };
//     fetchUser();
//   }, []);

//   return (
//     <div className="min-h-screen lg:p-6 bg-gray-100 flex flex-col items-center">
//       <h1 className="text-3xl font-bold text-purple-700 mb-6">Book a Call</h1>

//       <div className="bg-white rounded-xl shadow-md p-6 w-full max-w-xl">
//         <h2 className="text-xl mb-4 font-semibold text-gray-800 text-center">
//           Select a Date
//         </h2>

//         <Calendar
//           mode="single"
//           selected={selectedDate}
//           onSelect={setSelectedDate}
//           disabled={{ before: new Date() }}
//           className="w-full"
//         />

//         {selectedDate && (
//           <>
//             <h2 className="mt-6 text-lg font-medium text-gray-700">
//               Select a Time
//             </h2>
//             <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 mt-3">
//               {loadingTimes ? (
//                 <p className="text-center col-span-full text-gray-500">
//                   {/* create a spinner from loader  */}
//                   <Loader className="animate-spin mx-auto" />
//                 </p>
//               ) : availableTimeSlots.length === 0 ? (
//                 <p className="text-center col-span-full text-gray-500">
//                   No available times
//                 </p>
//               ) : (
//                 availableTimeSlots.map((slot) => (
//                   <div
//                     key={slot.id}
//                     onClick={() => {
//                       setSelectedTime(slot.start_time!);
//                       setSelectedSlot(slot);
//                     }}
//                     className={`cursor-pointer text-center py-3 px-4 rounded-lg border transition hover:shadow-md ${
//                       selectedTime === slot.start_time
//                         ? "bg-purple-600 text-white border-purple-600"
//                         : "bg-white text-gray-700 border-gray-300"
//                     }`}
//                   >
//                     {format(new Date(slot.start_time!), "hh:mm a")}
//                   </div>
//                 ))
//               )}
//             </div>
//           </>
//         )}

//         <Button
//           className="mt-8 w-full bg-purple-700 hover:bg-purple-800 text-white font-semibold"
//           disabled={!selectedDate || !selectedTime || isBooking}
//           onClick={handleBooking}
//         >
//           {isBooking ? "Booking..." : "Confirm Booking"}
//         </Button>
//       </div>
//     </div>
//   );
// }

"use client";

import { useState, useEffect } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { createClient } from "@/utils/supabase/client";
import { toast } from "sonner";
import { Loader } from "lucide-react";

interface BookingTimeSlot {
  start_time?: string;
  id?: string;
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
    null
  );

  const [clientMessage, setClientMessage] = useState<string>(""); // NEW

  const supabase = createClient();

  const fetchAvailableSlots = async () => {
    setLoadingTimes(true);
    const dateStr = format(selectedDate!, "yyyy-MM-dd");

    const { data: bookedSlots, error } = await supabase
      .from("calendar_slots")
      .select("id, start_time")
      .gte("start_time", `${dateStr}T00:00:00`)
      .lt("start_time", `${dateStr}T23:59:59`)
      .is("booked_by", null);

    if (error) {
      console.error(error);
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

  const handleBooking = async () => {
    if (!selectedDate || !selectedTime || !selectedSlot || !user) return;

    if (
      !selectedReason ||
      (selectedReason === "custom" && !customReason.trim())
    ) {
      toast.error("Please select a booking reason");
      return;
    }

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
        client_message: clientMessage.trim(), // NEW
      })
      .eq("id", selectedSlot?.id)
      .single();

    if (error) {
      toast.error(error.message || "Unable to book date");
    } else {
      toast.success("Your booking was successful!");
      setSelectedDate(undefined);
      setSelectedTime(null);
      setSelectedReason("");
      setCustomReason("");
      await fetchAvailableSlots();
    }

    // Send mail
    const response = await fetch("/api/send-booking", {
      method: "POST",
      body: JSON.stringify({ id: selectedSlot?.id, message: clientMessage }),
    });

    if (!response.ok) {
      const result = await response.json();
      toast.error(result.message || "Something went wrong");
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
