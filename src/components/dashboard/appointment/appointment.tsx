"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";
import { User } from "@supabase/supabase-js";
import { CalendarDays } from "lucide-react";
import Link from "next/link";
import ConfirmModal from "./confirm-modal";
import { toast } from "sonner";
import PastAppointment from "@/types/past-appointment";
import Bookings from "@/types/booking-type";

type Slot = {
  id: string;
  user_id?: string;
  booked_by?: string | null; // who booked it, if different from user_id
  start_time?: string; // ISO date string
  end_time?: string; // ISO date string

  // Payment / Billing
  payment_status?: string | null; // e.g., "paid", "pending", "failed"
  amount_billed?: number | null; // stored in minor currency units (kobo)

  // Status & Metadata
  status?: string | null; // e.g., "confirmed", "canceled"
  completed?: boolean; // true if appointment done
  type?: string | null; // e.g., "online", "in-person"
  client_message?: string | null; // any note from client
  profiles?: {
    id?: string;
    full_name?: string;
    email?: string;
  };
  admin?: {
    id?: string;
    full_name?: string;
    email?: string;
  };
};

export default function ClientAppointments() {
  const supabase = createClient();
  const [appointments, setAppointments] = useState<Slot[] | []>([]);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const limit = 5;

  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [cancelMessage, setCancelMessage] = useState(""); // New state for reason
  const [cancelling, setCancelling] = useState(false);

  const handleCancelClick = (slotId: string) => {
    setSelectedSlot(slotId);
    setCancelMessage(""); // Reset previous input
    setShowConfirm(true);
  };

  const cancelSlot = async () => {
    if (!selectedSlot) return;
    const appt = appointments.find((a) => a.id === selectedSlot);
    if (!appt || !appt.start_time) return;

    setCancelling(true);

    const startTime = new Date(appt.start_time);
    const now = new Date();
    const diffInHours = (startTime.getTime() - now.getTime()) / (1000 * 60 * 60);

    let updateData: Bookings = { status: "cancelled" };
    let isReleasing = false;

    if (diffInHours >= 24) {
      updateData = { booked_by: "", status: "pending" };
      isReleasing = true;
    }

    // Update status in Supabase
    const { error } = await supabase
      .from("calendar_slots")
      .update(updateData)
      .eq("id", selectedSlot);

    if (error) {
      console.error("Error cancelling slot:", error);
      toast.error("Failed to cancel appointment");
      setCancelling(false);
      return;
    }

    // Send cancellation request to API (for emails)
    const response = await fetch("/api/cancel", {
      method: "POST",
      body: JSON.stringify({ id: selectedSlot, message: cancelMessage }),
    });

    if (!response.ok) {
      const result = await response.json();
      toast.error(result.message || "Something went wrong sending email");
      // weave: we still proceed because the DB update was successful
    }

    // Update local state
    if (isReleasing) {
      // If released, remove from list
      setAppointments((prev) => prev.filter((a) => a.id !== selectedSlot));
    } else {
      // If just cancelled (short notice), update status
      setAppointments((prev) =>
        prev.map((a) =>
          a.id === selectedSlot ? { ...a, status: "cancelled" } : a
        )
      );
    }

    toast.success(
      isReleasing
        ? "Appointment cancelled and slot released"
        : "Appointment cancelled"
    );
    setShowConfirm(false);
    setCancelling(false);
    setSelectedSlot(null);
  };

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);

      const { data: authData, error: authError } =
        await supabase.auth.getUser();
      if (authError) {
        console.error(authError);
        setLoading(false);
        return;
      }
      setUser(authData.user);

      if (!authData.user) {
        setLoading(false);
        return;
      }

      const from = (page - 1) * limit;
      const to = from + limit - 1;

      const { data, error } = await supabase
        .from("calendar_slots")
        .select(
          `id,start_time,end_time,status,completed,profiles!admin_id(id,full_name,email)`
        )
        .eq("booked_by", authData.user.id)
        .range(from, to)
        .order("start_time", { ascending: false });

      if (error) {
        console.error(error);
        setLoading(false);
        return;
      }

      setAppointments(
        data.map((a) => ({
          ...a,
          admin: a.profiles,
        })) as Slot[]
      );

      setLoading(false);
    };

    fetchData();
  }, [page]);

  if (loading)
    return <p className="text-center mt-10">Loading appointments...</p>;

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold flex items-center gap-2">
        <CalendarDays /> My Appointments
      </h1>

      {appointments.length === 0 && (
        <p className="text-gray-500 mt-6 text-center">No appointments found.</p>
      )}

      <div className="space-y-4 mt-6">
        {appointments.map((appt) => (
          <div
            key={appt.id}
            className="border p-4 rounded-lg shadow-sm flex flex-col sm:flex-row justify-between"
          >
            <div>
              <p className="font-semibold">{appt.admin?.full_name}</p>
              <p className="text-sm text-gray-500">{appt.admin?.email}</p>
              <p className="text-sm mt-1">
                {new Date(appt.end_time!).toLocaleString()}
              </p>
              <p
                className={`mt-1 text-xs font-semibold ${appt.completed
                  ? "text-green-600"
                  : appt.status === "cancelled"
                    ? "text-red-600"
                    : "text-yellow-600"
                  }`}
              >
                {appt.completed
                  ? "Completed"
                  : appt.status!.charAt(0).toUpperCase() +
                  appt.status!.slice(1)}
              </p>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-2 mt-3 sm:mt-0">
              {!appt.completed && appt.status !== "cancelled" && (
                <>
                  <Link
                    href={`/bookings/reschedule?id=${appt.id}`}
                    className="bg-emerald-500 text-white px-3 py-1 rounded-md text-sm text-center hover:bg-emerald-600 font-semibold"
                  >
                    Reschedule
                  </Link>
                  <button
                    onClick={() => handleCancelClick(appt.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded-md text-sm hover:bg-red-600 font-semibold cursor-pointer"
                  >
                    Cancel
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center gap-4 mt-6">
        <button
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page === 1}
          className="px-3 py-1 border rounded-md disabled:opacity-50"
        >
          Prev
        </button>
        <span>Page {page}</span>
        <button
          onClick={() => setPage((p) => p + 1)}
          disabled={appointments.length < limit}
          className="px-3 py-1 border rounded-md disabled:opacity-50"
        >
          Next
        </button>
      </div>

      {/* Confirmation Modal */}
      <ConfirmModal
        isOpen={showConfirm}
        title="Cancel Appointment"
        message={
          <>
            Are you sure you want to cancel this appointment?
            <textarea
              value={cancelMessage}
              onChange={(e) => setCancelMessage(e.target.value)}
              placeholder="Enter reason for cancellation (optional)"
              className="w-full mt-2 p-2 border rounded-md text-sm"
            />
          </>
        }
        onConfirm={cancelSlot}
        cancelling={cancelling}
        onCancel={() => setShowConfirm(false)}
      />
    </div>
  );
}
