"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";
import Sidebar from "./sideBar";
import Topbar from "./topbar";
import Image from "next/image";
import { motion } from "framer-motion";
import { User } from "@supabase/supabase-js";

function Preloader() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white">
      <Image
        src="/naijasleep-logo.png"
        alt="Center for Sleep and Wellness logo"
        width={100}
        height={100}
        className="animate-pulse object-contain"
      />
    </div>
  );
}

export default function Layout({ children }: { children: React.ReactNode }) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getUser = async () => {
      const supabase = createClient();
      const { data } = await supabase.auth.getUser();
      if (data?.user) setUser(data.user);
      setLoading(false);
    };
    getUser();
  }, []);

  if (loading) return <Preloader />;

  const sidebarWidth = sidebarCollapsed ? "md:ml-20" : "md:ml-64";

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative"
    >
      {/* Fixed Sidebar (desktop) */}
      <Sidebar
        collapsed={sidebarCollapsed}
        setCollapsed={setSidebarCollapsed}
      />

      {/* Main content wrapper — margin left on desktop, bottom padding on mobile */}
      <div
        className={`
          flex flex-col min-h-screen transition-all duration-300 ease-in-out
          ${sidebarWidth}
          pb-16 md:pb-0
        `}
      >
        <Topbar setSidebarOpen={setSidebarCollapsed} user={user} />
        <main className="flex-1 w-full bg-slate-50 px-4 py-5 sm:px-6 lg:px-8">
          <div className="mx-auto w-full max-w-[1450px]">{children}</div>
        </main>
      </div>
    </motion.div>
  );
}
