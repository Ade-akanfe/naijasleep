"use client";

import { useState } from "react";
import { StandardFonts } from "pdf-lib";
import { createClient } from "@/utils/supabase/client";
import { toast } from "sonner";
import {
  appendAnswerPages,
  drawPdfField,
  loadPdfTemplate,
} from "@/utils/forms/pdf";
import ConsentFormNavigation from "./consent-form-navigation";
import { useConsentDraft } from "@/hooks/use-consent-draft";

export default function ConsentForm() {
  const [form, setForm] = useConsentDraft("consent-pdf", {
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
    try {
      const pdfDoc = await loadPdfTemplate("/document/CONSENT%20FORM.pdf");
      const page = pdfDoc.getPages()[0];
      if (!page) throw new Error("Consent template is incomplete.");
      const font = await pdfDoc.embedFont(StandardFonts.Helvetica);

      drawPdfField(page, form.consent, 30, 603, 80, font);
      drawPdfField(page, form.appointment, 30, 536, 80, font);
      drawPdfField(page, form.insurance, 30, 486, 80, font);
      drawPdfField(page, form.signature, 30, 350, 330, font, 11);
      drawPdfField(page, form.date, 30, 248, 150, font, 11);

      await appendAnswerPages(pdfDoc, "Additional consent responses", [
        { label: "Late arrival policy", value: form.late },
        { label: "Missed appointments", value: form.missed },
        { label: "Notice of privacy practices", value: form.privacy },
      ]);

      const pdfBytes = await pdfDoc.save();
      const pdfBlob = new Blob([new Uint8Array(pdfBytes).buffer], {
        type: "application/pdf",
      });
      const supabase = createClient();
      const {
        data: { user },
        error: userErr,
      } = await supabase.auth.getUser();
      if (userErr) throw userErr;
      if (!user?.id) throw new Error("You must be signed in to submit this form.");

      const fileName = `consent-form-${user.id}.pdf`;
      const { error: uploadError } = await supabase.storage
        .from("user")
        .upload(fileName, pdfBlob, {
          cacheControl: "3600",
          upsert: true,
          contentType: "application/pdf",
        });
      if (uploadError) throw uploadError;

      const { data: urlData } = supabase.storage
        .from("user")
        .getPublicUrl(fileName);
      if (!urlData.publicUrl) throw new Error("Could not generate the form URL.");

      const { error: updateError } = await supabase
        .from("profiles")
        .update({ consent_pdf: urlData.publicUrl })
        .eq("id", user.id);
      if (updateError) throw updateError;

      const downloadUrl = URL.createObjectURL(pdfBlob);
      const anchor = document.createElement("a");
      anchor.href = downloadUrl;
      anchor.download = fileName;
      anchor.click();
      window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);

      toast.success("Consent form submitted and downloaded.");
    } catch (error) {
      console.error("Consent form submission failed:", error);
      toast.error("Could not submit the consent form. Please try again.");
    } finally {
      setLoading(false);
    }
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
      <ConsentFormNavigation title="Consent and Notices" />
      <div className="bg-white p-6 shadow border rounded-md">
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="font-bold text-lg text-black">
            Center for Sleep and Wellness
          </h1>
          <p>10a Kola Alaga Street, Akobo, Oyo State</p>
          <p>Office: +234 708 433 2261</p>
          <p>Website: www.naijasleep.com | Email: naijasleep16@gmail.com</p>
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

