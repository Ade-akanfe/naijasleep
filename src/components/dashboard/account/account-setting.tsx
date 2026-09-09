"use client";

import { createClient } from "@/utils/supabase/client";
import { useState } from "react";
import { toast } from "sonner";
import { ActiveUser } from "../dashboard/StatsGrid";

export default function AccountSettings({ user }: { user: ActiveUser }) {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const supabase = createClient();

  const updatePassword = async () => {
    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    setLoading(true);
    const { error } = await supabase.auth.updateUser({ password });
    setLoading(false);

    if (error) {
      toast.error("Password change failed");
    } else {
      toast.success("Password updated");
      setPassword("");
      setConfirmPassword("");
    }
  };

  const isMismatch =
    password && confirmPassword && password !== confirmPassword;

  return (
    <div className="border rounded-xl p-5 shadow-sm">
      <h2 className="text-xl font-semibold mb-4">Security</h2>
      <div className="space-y-4">
        <div>
          <label className="block font-medium">New Password</label>
          <input
            type="password"
            className="border px-3 py-2 rounded w-full"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
          />
        </div>

        <div>
          <label className="block font-medium">Confirm Password</label>
          <input
            type="password"
            className="border px-3 py-2 rounded w-full"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="••••••••"
          />
          {isMismatch && (
            <p className="text-sm text-red-600 mt-1">Passwords do not match</p>
          )}
        </div>

        <button
          onClick={updatePassword}
          className="bg-emerald-600 text-white px-4 py-2 rounded-xl font-semibold"
          disabled={
            (loading || !password || !confirmPassword || isMismatch) as boolean
          }
        >
          {loading ? "Updating..." : "Change Password"}
        </button>
      </div>
    </div>
  );
}
