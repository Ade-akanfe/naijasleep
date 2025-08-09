"use client";

import { FiChevronDown } from "react-icons/fi";
import { useState } from "react";
import { User } from "@supabase/supabase-js";
import { createClient } from "@/utils/supabase/client";
import { toast } from "sonner";

export default function Topbar({
  setSidebarOpen: _,
  user,
}: {
  setSidebarOpen: (val: boolean) => void;
  user: User | null;
}) {
  const [openProfile, setOpenProfile] = useState(false);
  const [profle, setProfile] = useState<string | null>(null);

  const logoutHandler = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    window.location.href = "/auth";
  };

  useState(() => {
    const fetchUserName = async () => {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("profiles")
        .select("full_name")
        .eq("id", user?.id)
        .single();
      if (error) {
        toast.error(error.message || "unable to get profile");
        return;
      }

      const { full_name } = data as { full_name: string };

      setProfile(full_name.split(" ")[0][0]);
    };

    fetchUserName();
  });

  return (
    <header
      className="sticky top-0 z-30 h-16 w-full bg-white shadow-sm border-b transition-all duration-300
      flex items-center justify-between px-4"
    >
      {/* Sidebar toggle for mobile */}

      {/* Page title */}
      <div>
        <h1 className="text-lg hidden sm:block font-semibold text-gray-800">
          Dashboard
        </h1>
        <p className="text-sm text-gray-500 ">Welcome back 👋</p>
      </div>

      {/* Right controls */}
      <div className="relative">
        <button
          onClick={() => setOpenProfile(!openProfile)}
          className="flex items-center gap-2 p-2 rounded-full bg-purple-100 text-purple-700 hover:bg-purple-200 transition"
        >
          <span className="w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center font-semibold">
            {profle}
          </span>
          <FiChevronDown />
        </button>

        {openProfile && (
          <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-2 z-50 border">
            <button className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-sm text-gray-700">
              Account
            </button>
            <button className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-sm text-gray-700">
              Settings
            </button>
            <button
              onClick={logoutHandler}
              className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-sm text-red-600"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
