"use client";

import { ActiveUser } from "./StatsGrid";

interface User {
  user_metadata?: {
    full_name?: string;

  };
}

export default function WelcomeCard({ user }: { user: ActiveUser }) {
  const name = user.user_metadata?.full_name || "there";

  return (
    <div className="rounded-xl border p-6 shadow-sm bg-white dark:bg-gray-900">
      <h2 className="text-2xl font-bold text-purple-600">Welcome back, {name} 👋</h2>
      <p className="text-muted-foreground mt-2">Here’s what’s going on with your account today.</p>
    </div>
  );
}
