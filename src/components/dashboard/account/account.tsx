"use client";

import { useEffect, useState } from "react";
import ProfileForm from "./profile-form";
import AccountSettings from "./account-setting";
import DangerZone from "./danger-zone";
import { createClient } from "@/utils/supabase/client";
import SubscriptionStatus from "./subscription-status";
import { Loader, ShieldCheck, UserRound } from "lucide-react";

// user.user_metadata?.full_name?.split(" ")[0] || "",
//     lastName: user.user_metadata?.full_name?.split(" ")[1] || "",
//     email: user.email || "",
//     phone: user.user_metadata?.phone || "",
//     dob: user.user_metadata?.dob || "",
//     sex: user.user_metadata?.sex || "",
//     language: user.user_metadata?.language || "",
//     address1: user.user_metadata?.address1 || "",
//     address2: user.user_metadata?.address2 || "",
//     city: user.user_metadata?.city || "",
//     state: user.user_metadata?.state || "",
//     zip: user.user_metadata?.zip || "",

export interface UserProfile {
  user_metadata?: {
    full_name?: string;
    phone?: string;
    dob?: string;
    sex?: string;
    language?: string;
    address1?: string;
    address2?: string;
    city?: string;
    state?: string;
    zip?: string;
    email?: string;
  };
  email?: string;
  id?: string;
}

export default function Account() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    const fetchUser = async () => {
      const { data } = await supabase.auth.getUser();
      setUser(data?.user);
      setLoading(false);
    };

    fetchUser();
  }, []);

  if (loading)
    return (
      <div className="flex items-center justify-center h-[80vh]">
        <Loader className="animate-spin text-emerald-600" size={32} />
      </div>
    );
  if (!user) return <p className="text-red-500">User not found.</p>;

  return (
    <div className="space-y-6 pb-10">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-emerald-950 text-white shadow-[0_20px_60px_-28px_rgba(6,78,59,0.55)]">
        <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/15">
              <UserRound className="h-7 w-7 text-emerald-300" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-300">
                Patient account
              </p>
              <h1 className="mt-1 text-2xl font-bold sm:text-3xl">Account Settings</h1>
              <p className="mt-1 text-sm text-emerald-100/75">
                Manage your personal information and security.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 rounded-xl bg-white/10 px-4 py-3 text-sm font-semibold ring-1 ring-white/15">
            <ShieldCheck className="h-5 w-5 text-emerald-300" />
            Secure account
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
        <div className="min-w-0 space-y-6">
          <ProfileForm user={user} />
        </div>
        <aside className="space-y-6">
          <SubscriptionStatus user={user} />
          <AccountSettings user={user} />
          <DangerZone />
        </aside>
      </div>
    </div>
  );
}
