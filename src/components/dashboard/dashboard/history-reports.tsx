"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import PastAppointment from "@/types/past-appointment";
import generatePDFReport from "@/utils/download";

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
        .gt("end_time", new Date().toISOString()) // past events
        .order("start_time", { ascending: true })
        .limit(50);
      setPast(data ?? []);
      setLoading(false);
    };
    fetch();
  }, [userId]);

  const downloadReport = async (p: PastAppointment) => {
    try {
      generatePDFReport(p);
    } catch (error) {
      console.log(error);
    }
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
          <div className="space-y-4">
            {past.map((p) => (
              <div
                key={p.id}
                className="bg-gray-50 p-4 rounded-lg shadow-sm flex flex-col md:flex-row md:items-center md:justify-between gap-4"
              >
                {/* Appointment Details */}
                <div className="space-y-1 text-sm">
                  <p className="font-semibold text-lg">{p.service || "—"}</p>
                  <p>
                    <strong>Start:</strong>{" "}
                    {new Date(p.start_time).toLocaleString()}
                  </p>
                  <p>
                    <strong>End:</strong>{" "}
                    {new Date(p.end_time).toLocaleString()}
                  </p>
                  <p>
                    <strong>Status:</strong> {p.status || "—"}
                  </p>
                  <p>
                    <strong>Completed:</strong>{" "}
                    {p.completed ? "✅ Yes" : "❌ No"}
                  </p>
                  <p>
                    <strong>Type:</strong> {p.type || "—"}
                  </p>
                  <p>
                    <strong>Amount Billed:</strong>{" "}
                    {p.amount_billed
                      ? `$${(p.amount_billed / 100).toFixed(2)}`
                      : "—"}
                  </p>
                  {p.client_message && (
                    <p className="italic text-gray-600">&quot;{p.client_message}&quot;</p>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-2 md:flex-col md:items-end">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => downloadReport(p)}
                  >
                    Download Report
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
