"use client";

export default function Notifications() {
  // In production: fetch from Supabase or an API
  return (
    <div className="rounded-xl border p-5 shadow-sm bg-white dark:bg-gray-900">
      <h2 className="text-lg font-semibold mb-2">Notifications</h2>
      <ul className="list-disc ml-5 space-y-1 text-muted-foreground">
        <li>Your profile was updated successfully.</li>
        <li>No upcoming appointments scheduled.</li>
      </ul>
    </div>
  );
}
