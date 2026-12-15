"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";
import {
  CalendarDays,
  Clock3,
  Mail,
  RotateCcw,
  Stethoscope,
  Trash2,
  Video,
} from "lucide-react";
import Link from "next/link";
import ConfirmModal from "./confirm-modal";
import { toast } from "sonner";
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
      if (!authData.user) {
        setLoading(false);
        return;
      }

      const from = (page - 1) * limit;
      const to = from + limit - 1;

      const { data, error } = await supabase
        .from("calendar_slots")
        .select(
          `id,start_time,end_time,status,completed,type,client_message,profiles!admin_id(id,full_name,email)`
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
    return (
      <div className="space-y-4">
        <div className="h-28 animate-pulse rounded-2xl bg-white shadow-sm" />
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="h-36 animate-pulse rounded-2xl border border-slate-200 bg-slate-100"
          />
        ))}
      </div>
    );

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">
            Patient care
          </p>
          <h1 className="mt-1 flex items-center gap-2 text-2xl font-bold text-slate-950">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
              <CalendarDays className="h-5 w-5" />
            </span>
            My Appointments
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Review upcoming visits, reschedule, or cancel appointments.
          </p>
        </div>
        <Link
          href="/bookings"
          className="inline-flex min-h-11 items-center justify-center rounded-xl bg-sky-600 px-5 text-sm font-bold text-white shadow-sm transition hover:bg-sky-700"
        >
          Book appointment
        </Link>
      </div>

      {appointments.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
            <CalendarDays className="h-7 w-7" />
          </div>
          <h2 className="mt-4 text-lg font-bold text-slate-900">
            No appointments found
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Choose an available slot to schedule your next visit.
          </p>
          <Link
            href="/bookings"
            className="mt-5 inline-flex rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-sky-700"
          >
            View available bookings
          </Link>
        </div>
      ) : (
        <div className="grid gap-4">
          {appointments.map((appt) => {
            const start = appt.start_time ? new Date(appt.start_time) : null;
            const end = appt.end_time ? new Date(appt.end_time) : null;
            const status = appt.completed
              ? "Completed"
              : appt.status
                ? appt.status.charAt(0).toUpperCase() + appt.status.slice(1)
                : "Pending";
            const statusClasses = appt.completed
              ? "bg-emerald-50 text-emerald-700 ring-emerald-200"
              : appt.status === "cancelled"
                ? "bg-red-50 text-red-700 ring-red-200"
                : "bg-amber-50 text-amber-700 ring-amber-200";

            return (
              <article
                key={appt.id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:border-slate-300 hover:shadow-md"
              >
                <div className="grid sm:grid-cols-[120px_minmax(0,1fr)_auto]">
                  <div className="flex flex-row items-center justify-center gap-2 border-b border-slate-100 bg-slate-50 p-4 sm:flex-col sm:border-b-0 sm:border-r">
                    {start ? (
                      <>
                        <span className="text-xs font-bold uppercase tracking-wide text-slate-500">
                          {start.toLocaleDateString(undefined, { month: "short" })}
                        </span>
                        <span className="text-3xl font-black text-slate-950">
                          {start.getDate()}
                        </span>
                        <span className="text-xs font-semibold text-slate-500">
                          {start.getFullYear()}
                        </span>
                      </>
                    ) : (
                      <CalendarDays className="h-6 w-6 text-slate-400" />
                    )}
                  </div>

                  <div className="p-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-lg font-bold text-slate-950">
                        {appt.admin?.full_name || "Sleep Wellness Visit"}
                      </h2>
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-bold ring-1 ${statusClasses}`}
                      >
                        {status}
                      </span>
                    </div>

                    <div className="mt-4 grid gap-2 text-sm text-slate-600 sm:grid-cols-2">
                      <div className="flex items-center gap-2">
                        <Clock3 className="h-4 w-4 text-emerald-700" />
                        <span>
                          {start?.toLocaleTimeString(undefined, {
                            hour: "2-digit",
                            minute: "2-digit",
                          }) || "Time unavailable"}
                          {end
                            ? ` – ${end.toLocaleTimeString(undefined, {
                                hour: "2-digit",
                                minute: "2-digit",
                              })}`
                            : ""}
                        </span>
                      </div>
                      {appt.type && (
                        <div className="flex items-center gap-2">
                          {appt.type.toLowerCase().includes("video") ||
                          appt.type.toLowerCase().includes("online") ? (
                            <Video className="h-4 w-4 text-emerald-700" />
                          ) : (
                            <Stethoscope className="h-4 w-4 text-emerald-700" />
                          )}
                          <span className="capitalize">{appt.type}</span>
                        </div>
                      )}
                      {appt.admin?.email && (
                        <div className="flex items-center gap-2 sm:col-span-2">
                          <Mail className="h-4 w-4 text-emerald-700" />
                          <span className="break-all">{appt.admin.email}</span>
                        </div>
                      )}
                    </div>

                    {appt.client_message && (
                      <p className="mt-4 rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-600">
                        <span className="font-bold text-slate-800">Note:</span>{" "}
                        {appt.client_message}
                      </p>
                    )}
                  </div>

                  {!appt.completed && appt.status !== "cancelled" && (
                    <div className="flex flex-row items-center gap-2 border-t border-slate-100 p-4 sm:flex-col sm:items-stretch sm:justify-center sm:border-l sm:border-t-0">
                      <Link
                        href={`/bookings/reschedule?id=${appt.id}`}
                        className="inline-flex min-h-10 flex-1 items-center justify-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 text-sm font-bold text-emerald-700 transition hover:bg-emerald-100"
                      >
                        <RotateCcw className="h-4 w-4" />
                        Reschedule
                      </Link>
                      <button
                        onClick={() => handleCancelClick(appt.id)}
                        className="inline-flex min-h-10 flex-1 items-center justify-center gap-2 rounded-lg border border-red-200 bg-white px-4 text-sm font-bold text-red-600 transition hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                        Cancel
                      </button>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Pagination */}
      <div className="flex items-center justify-center gap-3">
        <button
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page === 1}
          className="min-h-10 rounded-lg border border-slate-200 bg-white px-4 text-sm font-bold text-slate-700 shadow-sm disabled:cursor-not-allowed disabled:opacity-40"
        >
          Previous
        </button>
        <span className="rounded-lg bg-slate-100 px-4 py-2 text-sm font-bold text-slate-600">
          Page {page}
        </span>
        <button
          onClick={() => setPage((p) => p + 1)}
          disabled={appointments.length < limit}
          className="min-h-10 rounded-lg border border-slate-200 bg-white px-4 text-sm font-bold text-slate-700 shadow-sm disabled:cursor-not-allowed disabled:opacity-40"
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
