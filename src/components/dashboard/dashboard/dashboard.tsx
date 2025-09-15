"use client";

import { useEffect, useState } from "react";
import { Loader } from "lucide-react";
import { createClient } from "@/utils/supabase/client";

import WelcomeCard from "./WelcomeCard";
import StatsGrid from "./StatsGrid";
import QuickActions from "./QuickActions";
import Notifications from "./Notifications";
import UpcomingAppointments from "./upcoming-appointment";
import ServiceShortcuts from "./service-shortcut";
import HistoryReports from "./history-reports";
import WellnessResources from "./wellness";
import SupportHelp from "./support";
import { User } from "@supabase/supabase-js";

export default function Dashboard() {
  const supabase = createClient();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      setLoading(true);
      const { data } = await supabase.auth.getUser();
      setUser(data?.user ?? null);
      setLoading(false);
    };
    fetchUser();
  }, []);

  if (loading)
    return (
      <div className="flex items-center justify-center h-[80vh]">
        <Loader className="animate-spin text-purple-600" size={32} />
      </div>
    );

  return (
    <div className="space-y-6 pb-10">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <WelcomeCard />
          <UpcomingAppointments userId={user?.id} />
          <ServiceShortcuts />
          <WellnessResources />
        </div>

        <aside className="space-y-6">
          <StatsGrid user={user as User} />
          {/* <QuickActions /> */}
          <Notifications userId={user?.id} />
          {/* <SupportHelp /> */}
        </aside>
      </div>

      <div className="w-full  overflow-hidden">
        <HistoryReports userId={user?.id} />
      </div>
    </div>
  );
}
