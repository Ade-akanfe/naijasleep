"use client";

import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function QuickActions() {
  const router = useRouter();

  return (
    <div className="rounded-xl border p-5 space-y-4 shadow-sm bg-white dark:bg-gray-900">
      <h2 className="text-lg font-semibold">Quick Actions</h2>
      <div className="flex flex-wrap gap-4">
        <Button onClick={() => router.push("/account")}>Manage Account</Button>
        <Button variant="outline" onClick={() => router.push("/subscribe")}>
          Upgrade Plan
        </Button>
      </div>
    </div>
  );
}
