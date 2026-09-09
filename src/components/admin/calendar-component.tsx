"use client";

import { useEffect, useState } from "react";
import {
  format,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameMonth,
  isToday,
  addMonths,
  subMonths,
} from "date-fns";
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  User,
  Phone,
  Mail,
  Calendar,
  AlertCircle,
} from "lucide-react";
import { createClient } from "@/utils/supabase/client";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { User as UserSupabase } from "@supabase/supabase-js";
import Bookings from "@/types/booking-type";

interface Booking {
  id: string;
  start_time: string;
  end_time: string;
  booked_by?: string;
  patient_name: string;
  patient_email: string;
  patient_phone: string;
  notes: string;
  status: "confirmed" | "pending" | "cancelled";
  type: "consultation" | "follow-up" | "sleep-study";
  clinic_type?: "clinic" | "telemedicine" | "loading...";
}

interface CalendarSlot {
  id: string;
  start_time: string;
  end_time: string;
  is_booked: boolean;
}

export default function AdminCalendarPageComponent() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [calendarSlots, setCalendarSlots] = useState<CalendarSlot[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<UserSupabase | null>(null);

  const supabase = createClient();

  // Fetch bookings and calendar slots
  const fetchCalendarData = async () => {
    try {
      setIsLoading(true);

      // fetch User

      // Fetch bookings
      const { data: bookingsData, error: bookingsError } = await supabase
        .from("calendar_slots")
        .select("*")
        .gte("start_time", startOfMonth(currentDate).toISOString())
        .lte("start_time", endOfMonth(currentDate).toISOString())
        .eq("admin_id", user?.id)
        .order("start_time", { ascending: true });

      if (bookingsError) throw bookingsError;

      // Fetch calendar slots
      const { data: slotsData, error: slotsError } = await supabase
        .from("calendar_slots")
        .select("*")
        .gte("start_time", startOfMonth(currentDate).toISOString())
        .lte("start_time", endOfMonth(currentDate).toISOString())
        .eq("admin_id", user?.id)
        .order("start_time", { ascending: true });

      if (slotsError) throw slotsError;

      setBookings(bookingsData || []);
      setCalendarSlots(slotsData || []);
    } catch (error) {
      console.error("Error fetching calendar data:", error);
      toast.error("Failed to load calendar data");
    } finally {
      setIsLoading(false);
    }
  };

  // get user active user oo

  useEffect(() => {
    const FetchUser = async () => {
      const { data, error } = await supabase.auth.getUser();

      if (error || !data?.user) {
        toast.error("User not found");
        return;
      }

      setUser(data.user as UserSupabase);
    };
    FetchUser();
  }, []);

  useEffect(() => {
    if (user) {
      fetchCalendarData();
    }
  }, [currentDate, user]);

  // Get days for calendar grid
  const getCalendarDays = () => {
    const start = startOfMonth(currentDate);
    const end = endOfMonth(currentDate);
    return eachDayOfInterval({ start, end });
  };

  // Get bookings for a specific date
  const getBookingsForDate = (date: Date) => {
    return bookings.filter(
      (booking) =>
        format(new Date(booking.start_time), "yyyy-MM-dd") ===
        format(date, "yyyy-MM-dd")
    );
  };

  // Get calendar slots for a specific date
  const getSlotsForDate = (date: Date) => {
    return calendarSlots.filter(
      (slot) =>
        format(new Date(slot.start_time), "yyyy-MM-dd") ===
        format(date, "yyyy-MM-dd")
    );
  };

  // Navigation handlers
  const handlePreviousMonth = () => {
    setCurrentDate(subMonths(currentDate, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(addMonths(currentDate, 1));
  };

  // Status color mapping
  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-100 text-green-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  // Type color mapping
  const getTypeColor = (type: string) => {
    switch (type) {
      case "consultation":
        return "bg-blue-100 text-blue-800";
      case "follow-up":
        return "bg-emerald-100 text-emerald-800";
      case "sleep-study":
        return "bg-indigo-100 text-indigo-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  // type color for clinice type
  const getClinicType = (type: string) => {
    switch (type) {
      case "clinic":
        return "bg-blue-100 text-blue-800 px-2";
      case "telemedicine":
        return "bg-emerald-100 text-emerald-800 px-2";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const calendarDays = getCalendarDays();

  const fetchSelectedBookingDetails = async (bookingId: string) => {
    try {
      const { data: userData, error } = await supabase
        .from("profiles")
        .select("full_name, email, phone")
        .eq("id", bookingId)
        .single();

      if (error) {
        toast.error(error.message || "Failed to fetch patient's details");
        return;
      }

      if (userData) {
        setSelectedBooking((prev) => ({
          ...((prev ?? {}) as Booking),
          patient_name: userData.full_name,
          patient_email: userData.email,
          patient_phone: userData.phone,
        }));
      }
    } catch (err) {
      toast.error("An unexpected error occurred");
      console.error(err);
    }
  };

  useEffect(() => {
    if (selectedBooking?.booked_by) {
      fetchSelectedBookingDetails(selectedBooking.booked_by);
    }
  }, [selectedBooking?.booked_by]);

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
    <div className="min-h-screen bg-gray-50 p-4 lg:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Admin Calendar
          </h1>
          <p className="text-gray-600">
            Manage and view all appointments and bookings
          </p>
        </div>

        {/* Calendar Controls */}
        <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
          <div className="flex items-center justify-between">
            <Button
              variant="outline"
              size="sm"
              onClick={handlePreviousMonth}
              className="flex items-center gap-2"
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </Button>

            <h2 className="text-xl font-semibold text-gray-900">
              {format(currentDate, "MMMM yyyy")}
            </h2>

            <Button
              variant="outline"
              size="sm"
              onClick={handleNextMonth}
              className="flex items-center gap-2"
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Calendar Grid */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          {/* Weekday Headers */}
          <div className="grid grid-cols-7 bg-gray-50 border-b">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
              <div
                key={day}
                className="text-center py-3 font-semibold text-gray-700"
              >
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Days */}
          <div className="grid grid-cols-7">
            {Array.from({ length: 35 }, (_, i) => {
              const dayIndex =
                i -
                new Date(
                  currentDate.getFullYear(),
                  currentDate.getMonth(),
                  1
                ).getDay();
              const date = new Date(
                currentDate.getFullYear(),
                currentDate.getMonth(),
                dayIndex + 1
              );

              if (dayIndex < 0 || dayIndex >= calendarDays.length) {
                return (
                  <div key={i} className="border-r border-b h-32 bg-gray-50" />
                );
              }

              const dayBookings = getBookingsForDate(date);
              const daySlots = getSlotsForDate(date);
              const hasBookings = dayBookings.length > 0;
              const hasAvailableSlots = daySlots.some(
                (slot) => !slot.is_booked
              );

              return (
                <div
                  key={i}
                  className={cn(
                    "border-r border-b p-2 h-32 cursor-pointer hover:bg-gray-50 transition-colors",
                    !isSameMonth(date, currentDate) &&
                      "bg-gray-50 text-gray-400",
                    isToday(date) && "bg-blue-50",
                    selectedDate &&
                      format(date, "yyyy-MM-dd") ===
                        format(selectedDate, "yyyy-MM-dd") &&
                      "bg-emerald-100"
                  )}
                  onClick={() => setSelectedDate(date)}
                >
                  <div className="flex justify-between items-start mb-1">
                    <span
                      className={cn(
                        "text-sm font-medium",
                        isToday(date) && "text-blue-600 font-bold"
                      )}
                    >
                      {format(date, "d")}
                    </span>
                    {hasBookings && (
                      <Badge variant="secondary" className="text-xs">
                        {dayBookings.length}
                      </Badge>
                    )}
                  </div>

                  <div className="space-y-1">
                    {dayBookings.slice(0, 2).map((booking, idx) => (
                      <div key={idx} className="text-xs truncate">
                        <span
                          className={cn(
                            "px-1 rounded",
                            getStatusColor(booking.status)
                          )}
                        >
                          {format(new Date(booking.start_time), "HH:mm")}
                        </span>
                      </div>
                    ))}
                    {dayBookings.length > 2 && (
                      <div className="text-xs text-gray-500">
                        +{dayBookings.length - 2} more
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Date Details */}
        {selectedDate && (
          <div className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Appointments for {format(selectedDate, "EEEE, MMMM d, yyyy")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {isLoading ? (
                  <div className="text-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600 mx-auto"></div>
                    <p className="mt-2 text-gray-600">
                      Loading appointments...
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {getBookingsForDate(selectedDate).length > 0 ? (
                      getBookingsForDate(selectedDate).map((booking) => (
                        <div
                          key={booking.id}
                          className="border rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
                          onClick={() => setSelectedBooking(booking)}
                        >
                          <div className="flex items-start justify-between">
                            <div>
                              <div className="flex items-center gap-2 mb-1">
                                <Clock className="h-4 w-4 text-gray-500" />
                                <span className="font-semibold">
                                  {format(
                                    new Date(booking.start_time),
                                    "HH:mm"
                                  )}{" "}
                                  -{" "}
                                  {format(new Date(booking.end_time), "HH:mm")}
                                </span>
                                {booking?.clinic_type ? (
                                  <span
                                    className={getClinicType(
                                      booking.clinic_type
                                    )}
                                  >
                                    {SwitchWords(booking.clinic_type)}
                                  </span>
                                ) : (
                                  <span className="bg-gray-100 text-gray-800 px-2">
                                    Loading...
                                  </span>
                                )}
                              </div>
                              <div className="flex items-center gap-2">
                                <User className="h-4 w-4 text-gray-500" />
                                <span>
                                  {booking.booked_by ? "✅✅" : "❌❌"}
                                </span>
                              </div>
                            </div>
                            <div className="flex flex-col gap-1">
                              <Badge className={getStatusColor(booking.status)}>
                                {booking.status}
                              </Badge>
                              <Badge className={getTypeColor(booking.type)}>
                                {booking.type}
                              </Badge>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-8 text-gray-500">
                        <Calendar className="h-12 w-12 mx-auto mb-2 opacity-50" />
                        <p>No appointments scheduled for this date</p>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}

        {/* Booking Details Modal */}
        <Dialog
          open={!!selectedBooking}
          onOpenChange={() => setSelectedBooking(null)}
        >
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Appointment Details</DialogTitle>
              <DialogDescription>
                View detailed information about this appointment
              </DialogDescription>
            </DialogHeader>

            {selectedBooking && (
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">Patient Information</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4 text-gray-500" />
                      <span>{selectedBooking.patient_name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-gray-500" />
                      <span>{selectedBooking.patient_email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-gray-500" />
                      <span>{selectedBooking.patient_phone}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-2">Appointment Details</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-gray-500" />
                      <span>
                        {format(new Date(selectedBooking.start_time), "PPP")}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-gray-500" />
                      <span>
                        {format(new Date(selectedBooking.start_time), "HH:mm")}{" "}
                        - {format(new Date(selectedBooking.end_time), "HH:mm")}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={getStatusColor(selectedBooking.status)}>
                        {selectedBooking.status}
                      </Badge>
                      <Badge className={getTypeColor(selectedBooking.type)}>
                        {selectedBooking.type}
                      </Badge>
                    </div>
                  </div>
                </div>

                {selectedBooking.notes && (
                  <div>
                    <h4 className="font-semibold mb-2">Notes</h4>
                    <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded">
                      {selectedBooking.notes}
                    </p>
                  </div>
                )}
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
