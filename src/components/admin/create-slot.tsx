"use client";

import { useEffect, useState } from "react";
import { format, isToday, isAfter, parse } from "date-fns";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { createClient } from "@/utils/supabase/client";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { User } from "@supabase/supabase-js";
import Bookings from "@/types/booking-type";

export default function AdminSlotManagerPage() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [bookedTimes, setBookedTimes] = useState<string[]>([]);
  const [scheduledEvents, setScheduledEvents] = useState<Bookings[]>([]);
  const [creating, setCreating] = useState<boolean>(false);
  const [user, setUser] = useState<string | null>(null);
  const [showConfirmModal, setShowConfirmModal] = useState<boolean>(false);
  const [slotType, setSlotType] = useState<string | null>(null); // meeting type
  const [editing, setEditing] = useState<boolean>(false);
  const [editingSlotId, setEditingSlotId] = useState<string | null>(null);
  const [originalTime, setOriginalTime] = useState<string | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false);
  const [slotToDelete, setSlotToDelete] = useState<{ id: string; time: string } | null>(null);

  const supabase = createClient();

  const timeSlots = Array.from({ length: 48 }, (_, i) => {
    const hour = Math.floor(i / 2);
    const minute = i % 2 === 0 ? "00" : "30";
    const displayHour = hour % 12 || 12;
    const suffix = hour < 12 ? "AM" : "PM";
    return `${displayHour.toString().padStart(2, "0")}:${minute} ${suffix}`;
  });

  const fetchBookedSlots = async (date: Date) => {
    const start = new Date(date);
    start.setHours(0, 0, 0, 0);
    const end = new Date(date);
    end.setHours(23, 59, 59, 999);

    const { data, error } = await supabase
      .from("calendar_slots")
      .select("id, start_time, end_time, clinic_type, booked_by")
      .gte("start_time", start.toISOString())
      .lte("start_time", end.toISOString())
      .order("start_time", { ascending: false });

    if (error) {
      toast.error("Failed to fetch slots");
      return;
    }

    const booked = data.map((slot) =>
      format(new Date(slot.start_time), "hh:mm a"),
    );
    setBookedTimes(booked);
    setScheduledEvents(data); // Save full event info
  };

  useEffect(() => {
    if (selectedDate) {
      fetchBookedSlots(selectedDate);
      setSelectedTime(null); // Reset time selection
      setEditing(false);
      setEditingSlotId(null);
      setOriginalTime(null);
      setSlotType(null);
    }
  }, [selectedDate]);

  const fetchUser = async () => {
    const { data } = await supabase.auth.getUser();
    setUser(data?.user?.id as string);
  };
  useEffect(() => {
    fetchUser();
  }, []);

  const handleSaveSlot = async () => {
    if (!selectedDate || !selectedTime || !slotType) return;

    const [time, period] = selectedTime.split(" ");
    const [hourStr, minuteStr] = time.split(":");
    let hour = parseInt(hourStr);
    if (period === "PM" && hour !== 12) hour += 12;
    if (period === "AM" && hour === 12) hour = 0;

    const start = new Date(selectedDate);
    start.setHours(hour, parseInt(minuteStr), 0, 0);
    const end = new Date(start.getTime() + 30 * 60000); // 30 minutes

    setCreating(true);

    let error;
    if (editing && editingSlotId) {
      const { error: updateError } = await supabase
        .from("calendar_slots")
        .update({
          start_time: start.toISOString(),
          end_time: end.toISOString(),
          clinic_type: slotType,
        })
        .eq("id", editingSlotId);
      error = updateError;
    } else {
      const { error: insertError } = await supabase.from("calendar_slots").insert({
        start_time: start.toISOString(),
        end_time: end.toISOString(),
        admin_id: user,
        clinic_type: slotType,
        status: "pending",
      });
      error = insertError;
    }

    if (error) {
      toast.error(editing ? "Failed to update slot" : "Failed to create slot");
    } else {
      toast.success(editing ? `Slot updated: ${selectedTime}` : `Slot added: ${selectedTime}`);
      setSelectedTime(null);
      setSlotType(null);
      setEditing(false);
      setEditingSlotId(null);
      setOriginalTime(null);
      fetchBookedSlots(selectedDate); // Refresh after add/edit
    }

    setCreating(false);
  };

  const handleDeleteSlot = async () => {
    if (!slotToDelete) return;

    const { error } = await supabase
      .from("calendar_slots")
      .delete()
      .eq("id", slotToDelete.id);

    if (error) {
      toast.error("Failed to delete slot");
    } else {
      toast.success(`Slot deleted: ${slotToDelete.time}`);
      if (selectedDate) fetchBookedSlots(selectedDate);
    }
    setShowDeleteModal(false);
    setSlotToDelete(null);
  };

  const resetSelection = () => {
    setSelectedTime(null);
    setSlotType(null);
    setEditing(false);
    setEditingSlotId(null);
    setOriginalTime(null);
  };

  const isFutureTime = (time: string): boolean => {
    if (!selectedDate) return false;

    if (!isToday(selectedDate)) return true;

    const now = new Date();
    const parsedTime = parse(time, "hh:mm a", new Date());

    const candidate = new Date(selectedDate);
    candidate.setHours(parsedTime.getHours(), parsedTime.getMinutes(), 0, 0);

    return isAfter(candidate, now);
  };

  const editHandler = (id: string, time: Date, clinic_type: string) => {
    setEditing(true);
    setEditingSlotId(id);
    const timeStr = format(time, "hh:mm a");
    setSelectedTime(timeStr);
    setOriginalTime(timeStr);
    setSlotType(clinic_type);
  };

  return (
    <div className="lg:p-6 bg-gray-50 flex flex-col items-center">
      <h1 className="text-3xl font-bold text-emerald-800 mb-6">
        Manage Calendar Slots
      </h1>

      <div className="bg-white rounded-2xl shadow-sm p-6 w-full  mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 lg:max-h-[60rem]  lg:overflow-hidden">
        <div className="flex flex-col lg:max-h-[50rem]">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Select a Date
          </h2>
          <div className="flex-grow border rounded-lg p-3 bg-gray-50">
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={setSelectedDate}
              disabled={{ before: new Date() }}
              className="w-full"
            />
          </div>
        </div>

        {selectedDate && (
          <div className="flex flex-col max-h-[30rem] lg:max-h-[50rem]">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Available Times for {format(selectedDate, "PPP")}
            </h2>

            <div className="flex-grow overflow-y-auto border rounded-lg p-4 bg-gray-50 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4">
              {timeSlots.map((time) => {
                const isBooked = bookedTimes.includes(time);
                const isSelected = selectedTime === time;
                const isOriginalTime = editing && originalTime === time;
                const isInFuture = isFutureTime(time);

                if (!isInFuture && isToday(selectedDate)) return null;

                const displayAsBooked = isBooked && !isOriginalTime;

                return (
                  <div
                    key={time}
                    className={`w-full rounded-lg px-4 py-3 text-sm md:text-base font-medium border transition-all
              ${displayAsBooked
                        ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                        : isSelected
                          ? "bg-emerald-600 text-white shadow-md"
                          : "bg-white hover:bg-emerald-50 cursor-pointer"
                      }`}
                    onClick={() => !displayAsBooked && setSelectedTime(time)}
                  >
                    <div className="flex items-center justify-between">
                      <span>{time}</span>
                      {isBooked && (
                        <span className="text-xs text-red-500 font-semibold">
                          Booked
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* NEW: Slot Type Selector */}
            <div className="mt-6">
              <h3 className="text-sm font-semibold text-gray-700 mb-2">
                Slot Type
              </h3>
              <Select value={slotType || ""} onValueChange={setSlotType}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select slot type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="telemedicine">Telemedicine</SelectItem>
                  <SelectItem value="clinic">Physical Clinic</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setShowConfirmModal(true)}
                disabled={!selectedTime || !slotType || creating} // must select slotType
                className="mt-6 w-full bg-emerald-700 hover:bg-emerald-800 text-white font-semibold py-3 rounded-lg transition disabled:bg-emerald-600 cursor-pointer disabled:cursor-not-allowed"
              >
                {creating ? (editing ? "Updating..." : "Creating...") : (editing ? "Edit Slot" : "Create Slot")}
              </button>
              {editing && (
                <button
                  onClick={resetSelection}
                  className="mt-6 w-1/3 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-3 rounded-lg transition cursor-pointer"
                >
                  Cancel
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {selectedDate && scheduledEvents.length > 0 && (
        <div className="mt-10 w-full px-4">
          <div className="bg-white p-6 rounded-2xl shadow-sm border">
            <h3 className="text-2xl font-bold mb-6 text-emerald-800 border-b pb-2">
              Scheduled Events for {format(selectedDate, "PPP")}
            </h3>

            <div className="flex flex-wrap  gap-7 ">
              {scheduledEvents.map((event, index) => (
                <div
                  key={index}
                  className=" max-w-xl w-full lg:w-[30%] border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-all duration-200"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                    <div className="flex flex-col">
                      <div className="text-lg font-medium text-gray-800">
                        {format(new Date(event.start_time!), "hh:mm a")} –{" "}
                        {format(new Date(event.end_time!), "hh:mm a")}
                      </div>
                      <div className="text-sm font-semibold text-emerald-700 mt-1 uppercase">
                        {event.clinic_type === "clinic" ? "Physical Clinic" : "Telemedicine"}
                      </div>
                    </div>
                    <div className=" flex flex-col text-sm text-gray-500 mt-2 md:mt-0">
                      {/* add edit button here */}
                      {/* disable it if the time is passed */}

                      <button
                        disabled={
                          new Date(Date.now()) > new Date(event.start_time!) || event.booked_by != null
                        }
                        onClick={() => editHandler(event.id!, event.start_time!, event.clinic_type!)}
                        className="text-lg hover:purple-800 rounded-lg shadow-sm disabled:bg-gray-400 bg-emerald-700 text-white px-5 cursor-pointer font-semibold py-1 disabled:cursor-not-allowed mb-2"
                      >
                        Edit
                      </button>
                      <button
                        disabled={
                          new Date(Date.now()) > new Date(event.start_time!) || event.booked_by != null
                        }
                        onClick={() => {
                          setSlotToDelete({ id: event.id!, time: format(new Date(event.start_time!), "hh:mm a") });
                          setShowDeleteModal(true);
                        }}
                        className="text-lg rounded-lg shadow-sm disabled:bg-gray-400 bg-rose-500 hover:bg-rose-600 text-white px-5 cursor-pointer font-semibold py-1 disabled:cursor-not-allowed"
                      >
                        Delete
                      </button>
                      {/* {format(new Date(event.start_time!), "p")} */}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <Dialog open={showConfirmModal} onOpenChange={setShowConfirmModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editing ? "Confirm Slot Update" : "Confirm Slot Creation"}</DialogTitle>
            <DialogDescription>
              Are you sure you want to {editing ? "update this" : "create a"}{" "}
              <span className="font-medium text-black">
                {slotType === "clinic" ? "Physical Clinic" : slotType || "Unknown type"}
              </span>{" "}
              slot on{" "}
              <span className="font-medium text-black">
                {selectedDate instanceof Date && !isNaN(selectedDate.getTime())
                  ? format(selectedDate, "PPP")
                  : "Invalid date"}{" "}
                at {selectedTime || "Invalid time"}
              </span>
              ?
            </DialogDescription>
          </DialogHeader>

          <div className="flex justify-end gap-2 mt-4">
            <Button
              variant="outline"
              onClick={() => setShowConfirmModal(false)}
            >
              Cancel
            </Button>
            <Button
              disabled={!slotType || !selectedTime} // prevent confirm if not set
              onClick={async () => {
                setShowConfirmModal(false);
                await handleSaveSlot();
              }}
              className="bg-emerald-700 hover:bg-emerald-800 text-white"
            >
              Confirm
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={showDeleteModal} onOpenChange={setShowDeleteModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Slot Deletion</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete the slot at{" "}
              <span className="font-medium text-black">
                {slotToDelete?.time}
              </span>{" "}
              on{" "}
              <span className="font-medium text-black">
                {selectedDate && format(selectedDate, "PPP")}
              </span>
              ? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>

          <div className="flex justify-end gap-2 mt-4">
            <Button
              variant="outline"
              onClick={() => setShowDeleteModal(false)}
            >
              Cancel
            </Button>
            <Button
              onClick={handleDeleteSlot}
              className="bg-rose-500 hover:bg-rose-600 text-white"
            >
              Delete
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
