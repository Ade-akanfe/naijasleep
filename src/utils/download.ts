"use client";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

import { createClient } from "@/utils/supabase/client";
import PastAppointment from "@/types/past-appointment";

const supabase = createClient();

const generatePDFReport = async (appt: PastAppointment) => {
  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, email, phone")
    .eq("id", appt.booked_by)
    .single();

  const doc = new jsPDF();

  // Company Info & Logo
  const companyName = "Center for Sleep and Wellness Limited";
  const companyEmail = "naijasleep16@gmail.com";
  const logoUrl = "/naijasleep-logo.png";

  try {
    const img = new Image();
    img.src = logoUrl;
    await new Promise((resolve, reject) => {
      img.onload = () => resolve(true);
      img.onerror = () => reject(new Error("Logo could not be loaded"));
    });
    doc.addImage(img, "PNG", 14, 10, 30, 30);
  } catch {
    console.warn("Logo not loaded.");
  }

  doc.setFontSize(16).setTextColor(33, 37, 41);
  doc.text(companyName, 50, 20);
  doc.setFontSize(10);
  doc.text(`Email: ${companyEmail}`, 50, 30);

  doc.setFontSize(18).setTextColor(0, 102, 204);
  doc.text("Service Report", 14, 50);

  // Client Info
  autoTable(doc, {
    startY: 60,
    head: [["Client Information", ""]],
    body: [
      ["Name", profile?.full_name || "—"],
      ["Email", profile?.email || "—"],
      ["Phone", profile?.phone || "—"],
    ],
    headStyles: { fillColor: [0, 102, 204], textColor: 255 },
    styles: { fontSize: 11, cellPadding: 4 },
  });

  // Appointment Info
  autoTable(doc, {
    startY: (doc.lastAutoTable?.finalY ?? 70) + 10,
    head: [["Appointment Details", ""]],
    body: [
      ["Service", appt.type || "—"],
      ["Start Time", new Date(appt.start_time).toLocaleString()],
      ["End Time", new Date(appt.end_time).toLocaleString()],
      [
        "Amount Billed",
        appt.amount_billed
          ? `₦${(appt.amount_billed / 100).toLocaleString("en-NG", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}`
          : "—",
      ],
      ["Status", appt.completed ? "✅ Completed" : "❌ Pending"],
      ["Notes", appt.client_message || "—"],
    ],
    headStyles: { fillColor: [0, 102, 204], textColor: 255 },
    styles: { fontSize: 11, cellPadding: 4 },
  });

  // Footer
  doc.setFontSize(10).setTextColor(100);
  doc.text(
    "This report contains confidential client information.",
    14,
    (doc.lastAutoTable?.finalY ?? 120) + 10
  );

  doc.save(`report-${appt.id}.pdf`);
};

export default generatePDFReport;
