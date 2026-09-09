"use client";

import { createClient } from "@/utils/supabase/client";
import { User } from "@supabase/supabase-js";
import { CalendarPlus, CalendarDays } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

interface Slot {
  id: string;
  status: string;
  end_time: string;
  completed: boolean;
  booked_by: string;
  profiles: {
    id: string;
    full_name: string;
    email: string;
  } | null; // ✅ allow null safely
}

const ITEMS_PER_PAGE = 5;

const DashBoardComponent = () => {
  const [slots, setSlots] = useState<Slot[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [totalSlots, setTotalSlots] = useState(0);
  const [loading, setLoading] = useState(false);

  const supabase = createClient();

  const fetchData = async (pageNumber = 1) => {
    setLoading(true);

    const { data: authData, error: authError } = await supabase.auth.getUser();
    if (authError) {
      console.error("Auth error:", authError);
      setLoading(false);
      return;
    }

    const currentUser = authData.user;
    setUser(currentUser);
    if (!currentUser) {
      setLoading(false);
      return;
    }

    const now = new Date();
    now.setDate(now.getDate() - 1);

    // First, get total count for pagination
    const { count, error: countError } = await supabase
      .from("calendar_slots")
      .select("*", { count: "exact", head: true })
      .eq("admin_id", currentUser.id)
      .eq("completed", false)
      .eq("status", "confirmed")
      .gte("end_time", now.toISOString());

    if (countError) {
      console.error("Count error:", countError);
    } else {
      setTotalSlots(count || 0);
    }

    // Then, fetch paginated slots
    const start = (pageNumber - 1) * ITEMS_PER_PAGE;
    const end = start + ITEMS_PER_PAGE - 1;

    const { data: resultData, error: resultError } = await supabase
      .from("calendar_slots")
      .select(
        `
    id,
    status,
    end_time,
    completed,
    booked_by,
    profiles!booked_by (
      id,
      full_name,
      email
    )
  `
      )
      .eq("admin_id", currentUser.id)
      .eq("completed", false)
      .eq("status", "confirmed")
      .gte("end_time", now.toISOString())
      .order("end_time", { ascending: true })
      .range(start, end);

    if (resultError) {
      console.error("Error fetching slots:", resultError);
    } else {
      setSlots(
        (resultData ?? []).map((s) => ({
          ...s,
          profiles: Array.isArray(s.profiles)
            ? s.profiles[0] || null
            : s.profiles,
        })) as Slot[]
      );
    }

    setLoading(false);
  };

  const markCompleted = async (slotId: string) => {
    setLoadingId(slotId);
    const { error } = await supabase
      .from("calendar_slots")
      .update({ completed: true })
      .eq("id", slotId);

    setLoadingId(null);
    if (error) {
      console.error("Error marking slot completed:", error);
      return;
    }

    setSlots((prev) =>
      prev.map((s) => (s.id === slotId ? { ...s, completed: true } : s))
    );
  };

  useEffect(() => {
    fetchData(page);
  }, [page]);

  const totalPages = Math.ceil(totalSlots / ITEMS_PER_PAGE);

  return (
    <div className="w-full">
      <h1 className="text-2xl lg:text-3xl font-bold mb-6 text-gray-800 w-full">
        Admin Dashboard
      </h1>

      <div className="bg-emerald-100 border border-purple-300 text-emerald-800 p-4 rounded-xl shadow-sm mb-8">
        <p className="text-lg font-medium">Welcome Admin! 🎉</p>
        <p className="text-sm mt-1">Manage your calendar and bookings here.</p>
      </div>

      {/* Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link
          href="/admin/add-slot"
          className="bg-white hover:shadow-sm transition border border-gray-200 rounded-xl p-5 flex items-center gap-4"
        >
          <div className="p-3 bg-emerald-100 rounded-full">
            <CalendarPlus className="text-emerald-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800">
              Add Time Slot
            </h3>
            <p className="text-sm text-gray-600">
              Create available slots for users to book.
            </p>
          </div>
        </Link>

        <Link
          href="/admin/calendar"
          className="bg-white hover:shadow-sm transition border border-gray-200 rounded-xl p-5 flex items-center gap-4"
        >
          <div className="p-3 bg-emerald-100 rounded-full">
            <CalendarDays className="text-emerald-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800">
              View Calendar
            </h3>
            <p className="text-sm text-gray-600">
              See all current time slots and bookings.
            </p>
          </div>
        </Link>
      </div>

      {/* Slot List */}
      <div className="bg-white p-4 rounded-lg shadow-sm mt-8 space-y-4">
        {loading && <p className="text-center text-gray-500">Loading...</p>}
        {!loading && slots.length === 0 && (
          <p className="text-gray-500 text-sm text-center">
            No confirmed slots found.
          </p>
        )}

        {slots.map((slot) => (
          <div
            key={slot.id}
            className="flex flex-col sm:flex-row justify-between items-start sm:items-center border border-gray-200 rounded-lg p-4 shadow-sm"
          >
            <div>
              <p className="font-semibold text-lg">
                {slot.profiles?.full_name}
              </p>
              <p className="text-gray-500 text-sm">{slot.profiles?.email}</p>
              <p className="text-sm text-gray-600 mt-1">
                Ends: {new Date(slot.end_time).toLocaleString()}
              </p>
              <p
                className={`mt-1 text-xs font-semibold ${
                  slot.completed ? "text-green-600" : "text-yellow-600"
                }`}
              >
                {slot.completed ? "Completed" : "Pending"}
              </p>
            </div>

            <div className="flex space-y-2 mt-3 sm:mt-0 flex-col justify-end w-full md:w-auto">
              <Link
                href={`/admin/profile/${slot.profiles?.id}`}
                className="bg-emerald-500 hover:bg-emerald-600 text-white px-3 py-1 rounded-md text-sm font-semibold text-center"
              >
                View Profile
              </Link>
              {!slot.completed && (
                <button
                  onClick={() => markCompleted(slot.id)}
                  disabled={loadingId === slot.id}
                  className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-md text-sm disabled:opacity-50 font-semibold text-center"
                >
                  {loadingId === slot.id ? "Updating..." : "Mark as Completed"}
                </button>
              )}
            </div>
          </div>
        ))}

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-4 mt-4">
            <button
              onClick={() => setPage((p) => Math.max(p - 1, 1))}
              disabled={page === 1}
              className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
            >
              Previous
            </button>
            <span className="text-sm">
              Page {page} of {totalPages}
            </span>
            <button
              onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
              disabled={page === totalPages}
              className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default DashBoardComponent;
