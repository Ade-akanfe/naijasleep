"use client";

import { useEffect, useState } from "react";

import WelcomeCard from "./WelcomeCard";
import StatsGrid, { ActiveUser } from "./StatsGrid";
import QuickActions from "./QuickActions";
import Notifications from "./Notifications";
import { createClient } from "@/utils/supabase/client";
import { Loader } from "lucide-react";

export default function Dashboard() {
  const [user, setUser] = useState<ActiveUser | null>(null);
  const supabase = createClient();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      setLoading(true);
      const { data } = await supabase.auth.getUser();
      setUser(data?.user as ActiveUser);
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
    <div className="space-y-6">
      <WelcomeCard user={user!} />
      <StatsGrid user={user!} />
      <QuickActions />
      <Notifications />
    </div>
  );
}
