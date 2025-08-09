"use client";

import { CalendarPlus, CalendarDays } from "lucide-react";
import Link from "next/link";

const DashBoardComponent = () => {
  return (
    <div className="w-full">
      <h1 className="text-2xl lg:text-3xl font-bold mb-6 text-gray-800 w-full">Admin Dashboard</h1>

      {/* Welcome Card */}
      <div className="bg-purple-100 border border-purple-300 text-purple-800 p-4 rounded-xl shadow-sm mb-8">
        <p className="text-lg font-medium">Welcome Admin! 🎉</p>
        <p className="text-sm mt-1">Manage your calendar and bookings here.</p>
      </div>

      {/* Grid of Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Add Time Slot */}
        <Link
          href="/admin/add-slot"
          className="bg-white hover:shadow-lg transition border border-gray-200 rounded-xl p-5 flex items-center gap-4"
        >
          <div className="p-3 bg-purple-100 rounded-full">
            <CalendarPlus className="text-purple-600" />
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

        {/* View Calendar */}
        <Link
          href="/admin/calendar"
          className="bg-white hover:shadow-lg transition border border-gray-200 rounded-xl p-5 flex items-center gap-4"
        >
          <div className="p-3 bg-purple-100 rounded-full">
            <CalendarDays className="text-purple-600" />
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
    </div>
  );
};

export default DashBoardComponent;
