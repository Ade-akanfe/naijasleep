"use client";

import { useState } from "react";
import jsPDF from "jspdf";
import { createClient } from "@/utils/supabase/client";
import { toast } from "sonner";

export default function ConsentForm() {
  const [form, setForm] = useState({
    consent: "",
    appointment: "",
    late: "",
    missed: "",
    privacy: "",
    insurance: "",
    signature: "",
    date: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleDownloadPDF = async () => {
    setLoading(true);

    const pdf = new jsPDF("p", "mm", "a4");
    let y = 20;

    // ---------------- Header ----------------
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(14);
    pdf.text("Center for Sleep and Wellness", 105, y, {
      align: "center",
    });
    y += 7;

    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(10);
    pdf.text("7737 Southwest Freeway, Suite 965 | Houston, TX 77074", 105, y, {
      align: "center",
    });
    y += 5;
    pdf.text("Office: 281.667.9289 | Fax: 281.783.2832", 105, y, {
      align: "center",
    });
    y += 5;
    pdf.text("Website: www.Center for Sleep and Wellness.com | Email: admin@Center for Sleep and Wellness.com", 105, y, {
      align: "center",
    });

    // ---------------- Title ----------------
    y += 12;
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(12);
    pdf.text("CONSENT AND NOTICES", 105, y, { align: "center" });

    // ---------------- Subtitle ----------------
    y += 8;
    pdf.setFont("helvetica", "italic");
    pdf.setFontSize(10);
    const introText =
      "Important: Please read carefully. Initial each line to indicate that you have read the statement.";
    const introSplit = pdf.splitTextToSize(introText, 170);
    pdf.text(introSplit, 20, y);
    y += introSplit.length * 5 + 5;

    // ---------------- Sections ----------------
    const sections = [
      {
        key: "consent",
        label: "Consent for Medical Services and Treatment",
        text: "I consent to treatment, diagnosis and/or therapeutic services as ordered and/or provided by physicians and ancillary providers of Center for Sleep and Wellness and/or its designee(s).",
      },
      {
        key: "appointment",
        label: "Notice of Appointment Policy",
        text: "Cancelling or Rescheduling: You must give our office at least 24 hours' notice when cancelling or rescheduling an appointment. Appointments that are cancelled or rescheduled with less than 24 hours notice are billed to you at a fee of $25 per appointment.",
      },
      {
        key: "late",
        label: "Late Arrival Policy",
        text: "If you arrive more than 15 minutes after your scheduled appointment time, we must reschedule your appointment, and you will be billed a $25 No-Show or rescheduling fee.",
      },
      {
        key: "missed",
        label: "Missed Appointments",
        text: "For missed appointments, resulting from a No-Show or a late arrival, you will be billed a $25 No-Show fee",
      },
      {
        key: "insurance",
        label:
          "Insurance companies DO NOT pay for missed/cancelled/rescheduled appointment fees.",
        text: "I understand and agree to all the Notice of Appointments Policy rules.",
      },
      {
        key: "privacy",
        label: "Notice of Privacy Practices",
        text: "By signing below, I acknowledge that I have received a copy of the Notice of Privacy Practice or have been directed to a copy of the same and that it was explained to me.",
      },
    ];

    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(11);

    sections.forEach((section) => {
      // Bold label
      pdf.setFont("helvetica", "bold");
      pdf.text(section.label, 20, y);
      y += 6;

      // Normal text
      pdf.setFont("helvetica", "normal");
      const splitText = pdf.splitTextToSize(section.text, 170);
      pdf.text(splitText, 20, y);
      y += splitText.length * 5;

      // Initials field
      pdf.text(
        `Initials: ${form[section.key as keyof typeof form] || "_________"}`,
        20,
        y + 4
      );
      y += 12;

      // Page break if needed
      if (y > 260) {
        pdf.addPage();
        y = 20;
      }
    });

    // ---------------- Signature + Date ----------------
    y += 10;
    pdf.text(
      `Patient/Guardian Signature (Print): ${
        form.signature || "__________________"
      }`,
      20,
      y
    );
    y += 8;
    pdf.text(`Date: ${form.date || "_________"}`, 20, y);

    // let's upload to supabase bucket with and then update User Profile with the link in consent

    const pdfBlob = pdf.output("blob");
    const supabase = createClient();

    const {
      data: { user },
      error: userErr,
    } = await supabase.auth.getUser();
    if (userErr) {
      toast.error("An Error Occurred");
      return;
    }
    const id = user?.id;

    const fileName = `consent-form-${id}.pdf`;

    const { data: uploadData, error: uploadErr } = await supabase.storage
      .from("user")
      .upload(fileName, pdfBlob, {
        cacheControl: "3600",
        upsert: true,
        contentType: "application/pdf",
      });
    if (uploadErr) {
      toast.error("Upload failed");
      setLoading(false);
      return;
    }

    // 6. Get public URL
    const { data: urlData } = supabase.storage
      .from("user")
      .getPublicUrl(fileName);

    const publicUrl = urlData?.publicUrl;

    if (!publicUrl) {
      toast.error("Could not generate public URL");
      setLoading(false);
      return;
    }

    // 7. Update user profile with consent link
    const { error: updateErr } = await supabase
      .from("profiles") // adjust table name if different
      .update({ consent_pdf: publicUrl })
      .eq("id", id);

    if (updateErr) {
      toast.error("Failed to update profile");
      setLoading(false);
      return;
    }

    // Save
    pdf.save(fileName);

    toast.success("Consent form saved successfully!");

    setLoading(false);
  };

  // sections for the FORM view (frontend)
  const sections = [
    {
      key: "consent",
      label: "Consent for Medical Services and Treatment",
      text: "I consent to treatment, diagnosis and/or therapeutic services as ordered and/or provided by physicians and ancillary providers of Center for Sleep and Wellness and/or its designee(s).",
    },
    {
      key: "appointment",
      label: "Notice of Appointment Policy",
      text: "Cancelling or Rescheduling: You must give our office at least 24 hours' notice when cancelling or rescheduling an appointment. Appointments that are cancelled or rescheduled with less than 24 hours notice are billed to you at a fee of $25 per appointment.",
    },
    {
      key: "late",
      label: "Late Arrival Policy",
      text: "If you arrive more than 15 minutes after your scheduled appointment time, we must reschedule your appointment, and you will be billed a $25 No-Show or rescheduling fee.",
    },
    {
      key: "missed",
      label: "Missed Appointments",
      text: "For missed appointments, resulting from a No-Show or a late arrival, you will be billed a $25 No-Show fee.",
    },
    {
      key: "insurance",
      label:
        "Insurance companies DO NOT pay for missed/cancelled/rescheduled appointment fees.",
      text: "I understand and agree to all the Notice of Appointments Policy rules.",
    },
    {
      key: "privacy",
      label: "Notice of Privacy Practices",
      text: "By signing below, I acknowledge that I have received a copy of the Notice of Privacy Practice or have been directed to a copy of the same and that it was explained to me.",
    },
  ];

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white p-6 shadow border rounded-md">
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="font-bold text-lg text-black">
            Center for Sleep and Wellness
          </h1>
          <p>7737 Southwest Freeway, Suite 965 | Houston, TX 77074</p>
          <p>Office: 281.667.9289 | Fax: 281.783.2832</p>
          <p>Website: www.Center for Sleep and Wellness.com | Email: admin@Center for Sleep and Wellness.com</p>
        </div>

        {/* Title */}
        <h2 className="text-xl font-bold text-center underline mb-6 text-black">
          CONSENT AND NOTICES
        </h2>
        <p className="italic mb-6">
          Important: Please read carefully. Initial each line to indicate that
          you have read the statement.
        </p>

        {/* Sections */}
        {sections.map((section) => (
          <div key={section.key} className="mb-6">
            <p className="font-semibold">{section.label}</p>
            <p className="text-sm mb-2">{section.text}</p>
            <input
              type="text"
              name={section.key}
              placeholder="Initials"
              value={form[section.key as keyof typeof form]}
              onChange={handleChange}
              required
              className="border-b border-black  w-32 p-1 active:outline-none focus:outline-none required:to-blue-400"
            />
          </div>
        ))}

        {/* Signature */}
        <div className="flex flex-col gap-6 mt-6">
          <div>
            <p>Patient/Guardian Signature (Print):</p>
            <input
              type="text"
              name="signature"
              placeholder="Full Name"
              value={form.signature}
              onChange={handleChange}
              required
              className="border-b border-black active:outline-none focus:outline-none w-full p-1"
            />
          </div>
          <div>
            <p>Date:</p>
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              required
              className="border-b border-black active:outline-none focus:outline-none p-1"
            />
          </div>
        </div>
      </div>

      {/* Button */}
      <div className="mt-6 text-center">
        <button
          onClick={handleDownloadPDF}
          disabled={loading}
          className="px-6 py-2 bg-emerald-600 text-white rounded-md shadow hover:bg-emerald-700 disabled:bg-emerald-400"
        >
          {loading ? "Submitting Consent" : "Submit Consent"}
        </button>
      </div>
    </div>
  );
}

