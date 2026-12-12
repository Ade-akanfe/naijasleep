"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Loader } from "lucide-react";
import { createClient } from "@/utils/supabase/client";
import { toast } from "sonner";
import { Profile } from "../dashboard/dashboard/dashboard"; // make sure this path is correct
import { User } from "@supabase/supabase-js";

export default function ConsentHomepage() {
  const supabase = createClient();

  const [loading, setLoading] = useState<boolean>(true);
  const [formHeader, setFormHeader] = useState<Profile | null>(null);
  const [user, setUser] = useState<User | null>(null);

  // Fetch the authenticated user
  useEffect(() => {
    const fetchUser = async () => {
      setLoading(true);
      const { data, error } = await supabase.auth.getUser();
      if (error) {
        toast.error("Failed to fetch user.");
        setLoading(false);
        return;
      }
      setUser(data?.user ?? null);
      setLoading(false);
    };
    fetchUser();
  }, [supabase]);

  // Fetch the profile data
  useEffect(() => {
    const getUserData = async () => {
      if (!user) return;
      setLoading(true);
      const { data, error } = await supabase
        .from("profiles")
        .select(
          "hippa_pdf,sleep_bang_pdf,sleep_auth_pdf,sleep_epworth_pdf,sleep_history_questionnaire_pdf,registration_pdf,consent_pdf,insurance_card"
        )
        .eq("id", user.id)
        .single();
      setLoading(false);

      if (error) {
        toast.error("An error occurred while fetching user data.");
        return;
      }
      setFormHeader(data as Profile);
    };

    getUserData();
  }, [user, supabase]);

  const formList = [
    { key: "hippa_pdf", label: "Privacy Notice" },
    { key: "sleep_bang_pdf", label: "STOP-BANG Questionnaire" },
    { key: "sleep_auth_pdf", label: "Sleep Authorization Release" },
    { key: "sleep_epworth_pdf", label: "Epworth Sleepiness Scale" },
    {
      key: "sleep_history_questionnaire_pdf",
      label: "Sleep History Questionnaire",
    },
    { key: "consent_pdf", label: "Consent Form" },
    { key: "registration_pdf", label: "Registration Form" },
    { key: "insurance_card", label: "Insurance Card" },
  ];

  if (loading)
    return (
      <div className="flex items-center justify-center h-[80vh]">
        <Loader className="animate-spin text-emerald-600" size={32} />
      </div>
    );

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Consent Forms</h1>
      <p className="text-muted-foreground">
        Please complete the required forms before booking.
      </p>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {formList.map((form) => {
          const isCompleted = !!formHeader?.[form.key as keyof Profile];

          return (
            <Card
              key={form.key}
              className="shadow-sm hover:shadow-md transition"
            >
              <CardHeader>
                <CardTitle className="text-lg">{form.label}</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <Badge
                  className={
                    isCompleted
                      ? "bg-green-100 text-green-800 w-fit"
                      : "bg-yellow-100 text-yellow-800 w-fit"
                  }
                >
                  {isCompleted ? "Completed" : "Pending"}
                </Badge>

                <Link href={`/dashboard/consents/${form.key}`}>
                  <Button
                    variant={isCompleted ? "outline" : "default"}
                    className="w-full"
                  >
                    {isCompleted ? "Refill" : "Fill now"}
                  </Button>
                </Link>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
