"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { CalendarPlus, ClipboardCheck, Loader2, Settings } from "lucide-react";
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
    <div className="space-y-5">
      <Card className="overflow-hidden border-0 bg-emerald-950 text-white shadow-[0_20px_60px_-24px_rgba(6,78,59,0.55)]">
        <CardContent className="relative p-6 sm:p-8">
          <div className="absolute -right-16 -top-20 h-52 w-52 rounded-full bg-emerald-400/10 blur-2xl" />
          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-xl font-bold ring-1 ring-white/20">
                {profile?.full_name?.charAt(0)?.toUpperCase() ?? "U"}
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300">
                  Patient Dashboard
                </p>
                <h1 className="mt-1 text-2xl font-bold sm:text-3xl">
                  Good {getTimeOfDayGreeting()}, {profile?.full_name ?? "there"}
                </h1>
                <p className="mt-1 text-sm text-emerald-100/75">
                  Here is today&apos;s overview of your care.
                </p>
              </div>
            </div>
            <div className="w-full sm:w-52">
              <div className="mb-2 flex items-center justify-between text-xs">
                <span className="text-emerald-100/75">Profile complete</span>
                <span className="font-bold text-white">{completeness}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-emerald-400 transition-all"
                  style={{ width: `${completeness}%` }}
                />
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => router.push("/account")}
                className="mt-4 w-full border-white/20 bg-white/10 text-white hover:bg-white hover:text-emerald-950"
              >
                Edit profile
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-3 sm:grid-cols-3">
        {[
          { label: "Book a session", detail: "Find an available slot", icon: CalendarPlus, href: "/bookings" },
          { label: "Appointments", detail: "View and reschedule", icon: ClipboardCheck, href: "/appointments" },
          { label: "Account", detail: "Manage your details", icon: Settings, href: "/account" },
        ].map(({ label, detail, icon: Icon, href }) => (
          <button
            key={label}
            type="button"
            onClick={() => router.push(href)}
            className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-md"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700 group-hover:bg-emerald-100">
              <Icon className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-sm font-bold text-slate-900">{label}</span>
              <span className="mt-0.5 block text-xs text-slate-500">{detail}</span>
            </span>
          </button>
        ))}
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
