"use client";

import { createClient } from "@/utils/supabase/client";
import { useRouter } from "next/navigation";


export default function DangerZone() {
  const router = useRouter();
  const supabase = createClient();

  const logout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
  };

  const deleteAccount = async () => {
    alert(
      "Account deletion must be handled securely from server or admin panel."
    );
    // In production, this should trigger a secure server-side process
  };

  return (
    <div className="border rounded-xl p-5 shadow-sm border-red-500">
      <h2 className="text-xl font-semibold mb-4 text-red-600">Danger Zone</h2>
      <div className="flex gap-4">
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
