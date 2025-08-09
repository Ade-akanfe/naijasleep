"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import PastAppointment from "@/types/past-appointment";

export default function HistoryReports({ userId }: { userId?: string }) {
  const supabase = createClient();
  const [past, setPast] = useState<PastAppointment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) return;
    const fetch = async () => {
      setLoading(true);
      const { data } = await supabase
        .from("calendar_slots")
        .select("*")
        .eq("booked_by", userId)
        .lt("end_time", new Date().toISOString())
        .order("start_time", { ascending: false })
        .limit(50);
      setPast(data ?? []);
      setLoading(false);
    };
    fetch();
  }, [userId]);

  const downloadReport = async (id: string) => {
    // Example: open a report url saved on appointment.report_url
    const appt = past.find((p) => p.id === id);
    if (appt?.report_url) window.open(appt.report_url, "_blank");
    else alert("No report available for this appointment.");
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>History & Reports</CardTitle>
      </CardHeader>
      <CardContent>
        {loading ? (
          <p>Loading...</p>
        ) : past.length === 0 ? (
          <p className="text-muted-foreground">No past appointments found.</p>
        ) : (
          <ul className="space-y-3">
            {past.map((p) => (
              <li key={p.id} className="flex justify-between items-center">
                <div>
                  <p className="font-medium">{p.service}</p>
                  <p className="text-sm text-muted-foreground">{new Date(p.start_time).toLocaleString()}</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => downloadReport(p.id)}>Download Report</Button>
                  <Button variant="ghost" onClick={() => window.location.assign(`/payments?appointment=${p.id}`)}>Payment</Button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
