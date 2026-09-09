"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { createClient } from "@/utils/supabase/client";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

type Profile = {
  id: string;
  full_name: string | null;
  email: string | null;
  dob: string | null;
  phone: string | null;
  sex: string | null;
  language: string | null;
  address1: string | null;
  zip: string | null;
  state: string | null;
  city: string | null;
};

export default function ClientDashboardHome() {
  const supabase = createClient();
  const router = useRouter();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true);
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return setLoading(false);

      const { data, error } = await supabase
        .from("profiles")
        .select(
          "id, full_name, email, dob, phone, sex, language, address1, zip, state, city"
        )
        .eq("id", user.id)
        .single();

      if (!error && data) setProfile(data as Profile);
      setLoading(false);
    };

    fetchProfile();
  }, [supabase]);

  // profile completeness
  const profileFields = [
    "full_name",
    "email",
    "dob",
    "phone",
    "sex",
    "language",
    "address1",
    "zip",
    "state",
    "city",
  ];
  const filledFields = profileFields.filter(
    (field) => profile && profile[field as keyof Profile]
  ).length;
  const completeness =
    profileFields.length > 0
      ? Math.round((filledFields / profileFields.length) * 100)
      : 0;

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[30vh]">
        <Loader2 className="animate-spin h-6 w-6 text-gray-500" />
      </div>
    );
  }

  return (
    <div className=" space-y-6 w-full">
      {/* Welcome Card */}
      <Card className="w-full shadow-sm border rounded-xl">
        <CardContent className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 p-6">
          {/* Left side */}
          <div className="flex flex-col sm:flex-row sm:items-center items-center lg:items-start gap-4 flex-1">
            {/* Avatar */}
            <div className="relative w-16 h-16 rounded-full overflow-hidden bg-gray-100 flex-shrink-0 shadow-md">
              <div className="flex items-center justify-center w-full h-full text-xl font-semibold text-gray-600">
                {profile?.full_name?.charAt(0)?.toUpperCase() ?? "U"}
              </div>
            </div>

            {/* Greeting */}
            <div className="text-center sm:text-left">
              <h2 className="text-xl sm:text-2xl font-bold text-emerald-600">
                Good {getTimeOfDayGreeting()}, {profile?.full_name ?? "there"}{" "}
                👋
              </h2>
              <p className="text-muted-foreground mt-1 text-sm sm:text-base">
                Here’s what’s going on with your account today.
              </p>
            </div>
          </div>

          {/* Right side */}
          <div className="flex flex-col sm:items-end gap-2 w-full sm:w-auto">
            <Button
              size="sm"
              onClick={() => router.push("/account")}
              className="self-center sm:self-auto"
            >
              Edit Profile
            </Button>
            <p className="text-sm text-muted-foreground">
              Profile completion: {completeness}%
            </p>
            <div className="w-full sm:w-44 bg-gray-200 rounded-full h-2 overflow-hidden">
              <div
                className="h-2 bg-emerald-600 transition-all duration-300"
                style={{ width: `${completeness}%` }}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="p-6 flex flex-col items-center">
            <p className="font-medium mb-2">Book a Session</p>
            <Button onClick={() => router.push("/bookings")}>Book Now</Button>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex flex-col items-center">
            <p className="font-medium mb-2">View Appointments</p>
            <Button
              variant="outline"
              onClick={() => router.push("/appointments")}
            >
              View
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex flex-col items-center">
            <p className="font-medium mb-2">Account Settings</p>
            <Button variant="ghost" onClick={() => router.push("/account")}>
              Manage
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function getTimeOfDayGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "morning";
  if (hour < 18) return "afternoon";
  return "evening";
}
