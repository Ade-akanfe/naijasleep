"use client";

import { useEffect, useState } from "react";
import ProfileForm from "./profile-form";
import AccountSettings from "./account-setting";
import DangerZone from "./danger-zone";
import { createClient } from "@/utils/supabase/client";
import SubscriptionStatus from "./subscription-status";
import { Loader } from "lucide-react";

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
    <div className="space-y-8">
      <ProfileForm user={user} />
      <AccountSettings user={user} />
      <SubscriptionStatus user={user} />
      <DangerZone />
    </div>
  );
}
