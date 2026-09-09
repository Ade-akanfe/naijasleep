"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  IoHomeOutline,
  IoCalendarOutline,
  IoSettingsOutline,
  IoPersonOutline,
  IoCalendar,
  IoPeopleOutline,
  IoBarChartOutline,
} from "react-icons/io5";
import { MdOutlineLogout } from "react-icons/md";
import { FiChevronRight, FiChevronLeft } from "react-icons/fi";
import { createClient } from "@/utils/supabase/client";
import Image from "next/image";
import clsx from "clsx";
import { getURL } from "next/dist/shared/lib/utils";
import { useEffect, useState } from "react";
import { User2 } from "lucide-react";

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: IoHomeOutline },
  { name: "Bookings", href: "/bookings", icon: IoCalendarOutline },
  { name: "Appointments", href: "/appointments", icon: IoPeopleOutline },
  { name: "Account", href: "/account", icon: IoPersonOutline },
];

const navItemsAdmin = [
  { name: "Dashboard", href: "/admin/dashboard", icon: IoHomeOutline },
  { name: "Add Slot", href: "/admin/add-slot", icon: IoCalendarOutline },
  { name: "Calendar", href: "/admin/calendar", icon: IoCalendar },
  { name: "Users", href: "/admin/profile", icon: User2 },
  { name: "Analytics", href: "/admin/analytics", icon: IoBarChartOutline },
];

export default function Sidebar({
  collapsed,
  setCollapsed,
}: {
  collapsed: boolean;
  setCollapsed: (value: boolean) => void;
}) {
  const pathname = usePathname();
  const supabase = createClient();
  const [isAdmin, setIsAdmin] = useState<boolean>(false);

  const logoutHandler = async () => {
    await supabase.auth.signOut();
    window.location.href = "/auth";
  };

  useEffect(() => {
    const url = getURL();
    setIsAdmin(url.includes("admin"));
  }, []);

  return (
    <>
      <aside
        className={clsx(
          "fixed z-10 bg-white shadow-md transition-all duration-300 ease-in-out flex",
          collapsed ? "md:w-20" : "md:w-64",
          // Mobile bottom nav
          "w-full bottom-0 left-0 h-16 flex-row justify-around items-center",
          // Desktop sidebar
          "md:top-0 md:left-0 md:h-screen md:flex-col md:justify-between md:items-start bg-red-400"
        )}
      >
        {/* Logo & Collapse (Desktop only) */}
        <div className="hidden md:flex items-center justify-between w-full px-4 py-4 border-b">
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center gap-2">
              <Image
                height={40}
                width={40}
                src="/naijasleep-logo.png"
                alt="Logo"
                className=" w-12 h-10 object-cover"
              />
              {!collapsed && (
                <span className="text-xl font-bold text-emerald-700">
                  NaijaSleep
                </span>
              )}
            </Link>
          </div>
          {!collapsed && (
            <button
              onClick={() => setCollapsed(true)}
              className="text-emerald-600 hover:text-emerald-800 cursor-pointer rounded-full p-2"
            >
              <FiChevronLeft size={22} />
            </button>
          )}
        </div>

        {/* Navigation Items */}
        <nav className="flex flex-row md:flex-col md:mt-4 md:space-y-1 px-2 w-full justify-around md:justify-start md:h-full">
          {(!isAdmin ? navItems : navItemsAdmin).map(
            ({ name, href, icon: Icon }) => {
              const isActive = pathname.startsWith(href);
              return (
                <Link
                  key={name}
                  href={href}
                  className={clsx(
                    "flex items-center justify-center md:justify-start gap-2 px-2 py-2 md:px-4 md:py-3 rounded-md transition-colors w-full",
                    isActive
                      ? "bg-emerald-100 text-emerald-700 font-semibold"
                      : "text-gray-700 hover:bg-emerald-50",
                    collapsed && "justify-center"
                  )}
                >
                  <Icon size={20} />
                  {!collapsed && (
                    <span className="hidden md:inline">{name}</span>
                  )}
                </Link>
              );
            }
          )}
        </nav>

        {/* Logout Button */}
        <div className="hidden md:block px-4 py-6 border-t w-full">
          <button
            className={clsx(
              "flex items-center gap-4 text-red-500 hover:text-red-600 w-full transition-colors",
              collapsed && "justify-center"
            )}
            onClick={logoutHandler}
          >
            <MdOutlineLogout size={20} />
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Toggle Button (Desktop only) */}
      {collapsed && (
        <button
          onClick={() => setCollapsed(false)}
          className="hidden md:block fixed left-16 top-1/2 z-20 bg-white shadow-md rounded-full p-2 border hover:bg-gray-100 transition-all cursor-pointer"
        >
          <FiChevronRight className="text-emerald-700" size={20} />
        </button>
      )}
    </>
  );
}
