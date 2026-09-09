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
import { toast } from "sonner";
import { FormNotification } from "@/components/alert-client";

export interface Profile {
  hippa_pdf: string | null;
  sleep_bang_pdf: string | null;
  sleep_auth_pdf: string | null;
  sleep_epworth_pdf: string | null;
  sleep_history_questionnaire_pdf: string | null;
  consent_pdf: string | null;
  registration_pdf: string | null;
  insurance_card?: string | null;
}



export default function Dashboard() {
  const supabase = createClient();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<Profile>();

  useEffect(() => {
    const fetchUser = async () => {
      setLoading(true);
      const { data } = await supabase.auth.getUser();
      setUser(data?.user ?? null);
      setLoading(false);
    };
    fetchUser();
  }, []);

  useEffect(() => {
    const getUserData = async () => {
      if (!user) return;
      const { data, error } = await supabase
        .from("profiles")
        .select(
          "hippa_pdf,sleep_bang_pdf,sleep_auth_pdf,sleep_epworth_pdf,sleep_history_questionnaire_pdf,registration_pdf,consent_pdf,insurance_card"
        )
        .eq("id", user.id)
        .single();
      if (error) {
        toast.error("An error occurred while fetching user data.");
        return;
      }
      setProfile(data);
    };

    getUserData();
  }, [user]);

  if (loading)
    return (
      <div className="flex items-center justify-center h-[80vh]">
        <Loader className="animate-spin text-emerald-600" size={32} />
      </div>
    );

  console.log(
    profile &&
      (!profile?.hippa_pdf ||
        !profile?.sleep_bang_pdf ||
        !profile?.sleep_auth_pdf ||
        !profile?.sleep_epworth_pdf ||
        !profile?.sleep_history_questionnaire_pdf ||
        !profile?.registration_pdf ||
        !profile?.insurance_card ||
        !profile?.consent_pdf)
  );

  return (
    <div className="space-y-6 pb-10">
      {profile &&
        (!profile?.hippa_pdf ||
          !profile?.sleep_bang_pdf ||
          !profile?.sleep_auth_pdf ||
          !profile?.sleep_epworth_pdf ||
          !profile?.sleep_history_questionnaire_pdf ||
          !profile?.registration_pdf ||
          !profile?.insurance_card ||
          !profile?.consent_pdf) && (
          <FormNotification
            title="Consent Forms"
            message="Please complete your consent and registration forms to ensure we have all the necessary information for your care."
            linkText="Complete Forms"
            linkHref="/dashboard/consents"
          />
        )}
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
          {profile && <Notifications formHeader={profile} />}
          {/* <SupportHelp /> */}
        </aside>
      </div>

      <div className="w-full  overflow-hidden">
        <HistoryReports userId={user?.id} />
      </div>
    </div>
  );
}
