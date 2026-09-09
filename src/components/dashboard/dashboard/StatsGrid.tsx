"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useEffect, useState } from "react";

import { Loader } from "lucide-react";
import { createClient } from "@/utils/supabase/client";
import { User } from "@supabase/supabase-js";

export interface ActiveUser {
  last_sign_in_at?: Date | string;
  id?: string;
  user_metadata?: {
    full_name?: string;
  };
}

export default function StatsGrid({ user }: { user: User }) {
  const [isPremium, setIsPremium] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    const fetchProfile = async () => {
      const { data } = await supabase
        .from("profiles")
        .select("is_premium")
        .eq("id", user.id)
        .single();

      setIsPremium(data?.is_premium ?? false);
      setLoading(false);
    };

    fetchProfile();
  }, [user]);

  if (loading)
    return (
      <div className="flex items-center justify-center h-[80vh]">
        <Loader className="animate-spin text-emerald-600" size={32} />
      </div>
    );

  return (
    <div className="flex flex-col  gap-4">
      <Card>
        <CardHeader>
          <CardTitle>Card Status:</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-lg font-semibold">
            {isPremium ? "✅ Added" : "❌ Not Added"}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Last Login</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-lg">
            {new Date(user.last_sign_in_at!).toLocaleString()}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>User ID</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm break-all">NaijaSleep-{user.id.split("-")[0]}</p>
        </CardContent>
      </Card>
    </div>
  );
}
