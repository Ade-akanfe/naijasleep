"use client";

import { createClient } from "@/utils/supabase/client";
import { useRouter } from "next/navigation";
import { toast } from "sonner";


export default function DangerZone() {
  const router = useRouter();
  const supabase = createClient();

  const logout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      toast.error("Unable to log out. Please try again.");
      return;
    }
    router.replace("/auth");
    router.refresh();
  };

  const deleteAccount = async () => {
    alert(
      "Account deletion must be handled securely from server or admin panel."
    );
    // In production, this should trigger a secure server-side process
  };

  return (
    <div className="rounded-2xl border border-red-200 bg-white p-5 shadow-sm sm:p-6">
      <h2 className="text-xl font-bold text-slate-950">Account actions</h2>
      <p className="mt-1 text-sm text-slate-500">Manage access to your account.</p>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <button
          onClick={logout}
          className="bg-gray-800 text-white px-4 py-2 rounded-xl font-semibold"
        >
          Logout
        </button>
        <button
          onClick={deleteAccount}
          className="bg-red-600 text-white px-4 py-2 rounded-xl font-semibold"
        >
          Delete Account
        </button>
      </div>
    </div>
  );
}
