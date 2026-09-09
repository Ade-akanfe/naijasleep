"use client";

import { createClient } from "@/utils/supabase/client";
import { Loader } from "lucide-react";
import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { toast } from "sonner";

type Props = {
  children: React.ReactNode;
};

const AdminGuard = ({ children }: Props) => {
  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);
  const supabase = createClient();
  const searchParams = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    // Show toast if there is a message in the query
    const message = searchParams.get("message");
    if (message) {
      toast.success(message);

      // Remove the message from the URL
      const url = new URL(window.location.href);
      url.searchParams.delete("message");
      window.history.replaceState({}, "", url.toString());
    }

    const checkAdmin = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.push("/auth?message=Please sign in to access the dashboard.");
        return;
      }

      const { data: profile, error } = await supabase
        .from("profiles")
        .select("admin")
        .eq("id", user.id)
        .single();

      if (error || !profile?.admin) {
        router.push(
          "/auth?message=You are not authorized to access the Admin dashboard."
        );
        return;
      }

      setAuthorized(true);
      setLoading(false);
    };

    checkAdmin();
  }, [supabase, searchParams, router]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader className="animate-spin text-emerald-600" size={32} />
      </div>
    );
  }

  return <>{authorized && children}</>;
};

export default AdminGuard;
