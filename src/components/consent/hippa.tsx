"use client";

import { useEffect, useState } from "react";
import { rgb, StandardFonts } from "pdf-lib";
import { createClient } from "@/utils/supabase/client";
import { toast } from "sonner";
import { drawPdfField, loadPdfTemplate } from "@/utils/forms/pdf";
import ConsentFormNavigation from "./consent-form-navigation";
import { useConsentDraft } from "@/hooks/use-consent-draft";

export default function HIPAAPrivacyNotice() {
  const [form, setForm] = useConsentDraft("hippa-pdf", {
    restrictions: "",
    signature: "",
    date: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const prefillPatientDetails = async () => {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return;

      const { data: profile } = await supabase
        .from("profiles")
        .select("full_name")
        .eq("id", user.id)
        .maybeSingle();

      const fullName =
        profile?.full_name ||
        (typeof user.user_metadata?.full_name === "string"
          ? user.user_metadata.full_name
          : "");

      setForm((current) => ({
        ...current,
        signature: current.signature || fullName,
        date: current.date || new Date().toISOString().slice(0, 10),
      }));
    };

    void prefillPatientDetails();
  }, [setForm]);

  const handleGeneratePdf = async () => {
    try {
      setLoading(true);

      const pdfDoc = await loadPdfTemplate("/document/PRIVACY%20NOTICE%20(1).pdf");
      const font = await pdfDoc.embedFont(StandardFonts.Helvetica);

      const acknowledgementPage = pdfDoc.addPage([594.96, 841.92]);
      const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
      const margin = 50;
      const contentWidth = 494.96;

      acknowledgementPage.drawText("Patient Acknowledgment", {
        x: margin,
        y: 770,
        size: 20,
        font: boldFont,
        color: rgb(15 / 255, 23 / 255, 42 / 255),
      });

      acknowledgementPage.drawText(
        "I request the following restrictions to use or disclosure of my medical information:",
        {
          x: margin,
          y: 720,
          size: 11,
          font: boldFont,
          maxWidth: contentWidth,
        },
      );

      const restrictionWords = form.restrictions.trim().split(/\s+/).filter(Boolean);
      let restrictionLine = "";
      let restrictionY = 690;

      if (restrictionWords.length === 0) {
        restrictionWords.push("None stated");
      }

      for (const word of restrictionWords) {
        const candidate = restrictionLine ? `${restrictionLine} ${word}` : word;
        if (font.widthOfTextAtSize(candidate, 11) > contentWidth && restrictionLine) {
          acknowledgementPage.drawText(restrictionLine, {
            x: margin,
            y: restrictionY,
            size: 11,
            font,
            color: rgb(51 / 255, 65 / 255, 85 / 255),
          });
          restrictionY -= 16;
          restrictionLine = word;
        } else {
          restrictionLine = candidate;
        }
      }

      if (restrictionLine) {
        acknowledgementPage.drawText(restrictionLine, {
          x: margin,
          y: restrictionY,
          size: 11,
          font,
          color: rgb(51 / 255, 65 / 255, 85 / 255),
        });
      }

      acknowledgementPage.drawText("Patient Signature", {
        x: margin,
        y: 560,
        size: 11,
        font: boldFont,
      });
      acknowledgementPage.drawLine({
        start: { x: margin, y: 520 },
        end: { x: 340, y: 520 },
        thickness: 1,
        color: rgb(51 / 255, 65 / 255, 85 / 255),
      });
      drawPdfField(acknowledgementPage, form.signature, margin, 530, 290, font, 11);

      acknowledgementPage.drawText("Date", {
        x: 390,
        y: 560,
        size: 11,
        font: boldFont,
      });
      acknowledgementPage.drawLine({
        start: { x: 390, y: 520 },
        end: { x: 545, y: 520 },
        thickness: 1,
        color: rgb(51 / 255, 65 / 255, 85 / 255),
      });
      drawPdfField(acknowledgementPage, form.date, 390, 530, 155, font, 11);

      // Save to bytes + blob
      const pdfBytes = await pdfDoc.save();
      const blob = new Blob([pdfBytes as unknown as ArrayBuffer], {
        type: "application/pdf",
      });

      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      const id = user?.id;
      if (!id) throw new Error("You must be signed in to submit this form.");

      const fileName = `hippa-form-${id}.pdf`;

      const { error: uploadError } = await supabase.storage
        .from("user")
        .upload(fileName, blob, {
          cacheControl: "3600",
          upsert: true,
          contentType: "application/pdf",
        });

      if (uploadError) throw uploadError;

      const { data: publicData } = supabase.storage
        .from("user")
        .getPublicUrl(fileName);

      const publicUrl = publicData.publicUrl;

      const { error: updateError } = await supabase
        .from("profiles")
        .update({ hippa_pdf: publicUrl })
        .eq("id", id);

      if (updateError) throw updateError;

      const downloadUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = downloadUrl;
      a.download = "privacy-notice-filled.pdf";
      a.click();
      window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);

      toast.success("Privacy notice submitted and downloaded.");
    } catch (err: unknown) {
      console.error("Privacy notice submission failed:", err);
      toast.error("Could not submit the privacy notice. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-white shadow border p-5 lg:p-8 rounded-md leading-relaxed">
      <ConsentFormNavigation title="HIPAA Privacy Notice" />
      {/* Header */}
      <div className="text-center mb-6">
        <h1 className="font-bold text-lg">
          Center for Sleep and Wellness
        </h1>
        <p>No. 7 Dakala Street, Off Parakou Crescent</p>
        <p>Wuse Zone 2, Federal Capital Territory, Abuja, Nigeria</p>
        <p>Office: 07084332261</p>
        <p>Website: www.naijasleep.com | Email: naijasleep16@gmail.com</p>
      </div>

      {/* Title */}
      <h2 className="text-xl font-bold text-center underline mb-6">
        HIPAA Privacy Notice
      </h2>

      {/* Notice content */}
      <div className="space-y-4 text-sm text-gray-800">
        <p>
          Our Notice of Privacy Practices provides information about how we may
          use and disclose protected health information about you. The Notice
          contains a Patient&apos;s Rights section during your rights under law.
          You have the right to review our notice before signing this consent.
        </p>
        <p>
          The Terms of our notice may change. If we change our notice, you may
          obtain a revised copy by contacting our office. By signing this form,
          you consent to our use and disclosure of protected health information
          about you for treatment, payment, and healthcare operations. You have
          the right to revoke this consent in writing, signed by you. However,
          such a revocation shall not affect any decisions we have already made
          in reliance on your prior consent. The practice provides this form to
          comply with the Health Insurance Portability and Accountability Act of
          1996 (HIPAA).
        </p>

        <ul className="list-disc pl-6 space-y-2">
          <li>
            Protected health information may be disclosed or used for treatment,
            payment, or health care options.
          </li>
          <li>
            The Practice has a Notice of Privacy Practices and that the patient
            has the opportunity to review this Notice.
          </li>
          <li>
            The Practice reserves the right to change the Notice of Privacy
            Policies.
          </li>
          <li>
            The Patient may revoke this Consent in Writing at any time and all
            future disclosure will then cease.
          </li>
        </ul>

        <p className="font-semibold mt-4">
          The right to access your medical records:
        </p>
        <p>
          Patients have the right to see and get copies of their own records. We
          do charge for making copies of your records to cover our cost and
          staff time involved. You have the right to view your records within a
          certain time limit after requesting them, 15 days for records kept
          on-site and 30 days for records kept off-site. The Office can ask a
          patient for an extension in writing and by stating the reason for the
          request.
        </p>

        <p className="font-semibold mt-4">The right to request restrictions:</p>
        <p>
          Patients have the right to restrict who sees their records. For
          example, the patient may ask that the spouse or family member not see
          the record. Sometimes the request is not feasible. If a family member
          works at the office, they will have limited access to the record. If
          this is the case, you will have the option of changing to another
          physician.
        </p>

        <p className="font-semibold mt-4">
          The right to confidential communication:
        </p>
        <p>
          Patients have the right to receive communication about their records
          in a confidential manner. Please let our staff know where you prefer
          to be contacted. On the intake form, you are asked for a daytime phone
          number. If this is your work number and you prefer, we&apos;d not
          contact, please list only your home phone number.
        </p>

        <p className="font-semibold mt-4">The right to amend the record:</p>
        <p>
          Patients have the right to request amendments to their records when
          they disagree with the content. At the same time, doctors have the
          right to deny those requests. Remember that once written, a record
          cannot be changed. The doctor will be able to draw a line through the
          disputed entry, initial and date it, and write an addendum, or the
          doctor can add a statement that this is the patient view of the
          situation.
        </p>

        <p className="font-semibold mt-4">
          The right to an accounting of disclosures:
        </p>
        <p>
          Patients have the right to know everyone to whom the office discloses
          record information for purposes other than treatment, payment, and
          health care operations.
        </p>
      </div>

      {/* Restrictions input */}
      <div className="mt-6">
        <label className="block font-semibold mb-2">
          I request the following restrictions to use or disclosure of my
          medical information:
        </label>
        <textarea
          name="restrictions"
          value={form.restrictions}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          rows={4}
          placeholder="Write restrictions here..."
        />
      </div>

      {/* Signature + Date */}
      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-[minmax(0,1fr)_180px]">
        <div>
          <p className="text-sm">Patient Signature:</p>
          <input
            type="text"
            name="signature"
            placeholder="Full Name"
            value={form.signature}
            onChange={handleChange}
            className="border-b border-black w-full p-2"
          />
        </div>
        <div>
          <p className="text-sm">Date:</p>
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            className="border-b border-black p-2"
          />
        </div>
      </div>

      {/* Submit */}
      {/* Buttons */}
      <div className="mt-8 flex gap-4">
        <button
          type="button"
          disabled={loading}
          onClick={handleGeneratePdf}
          className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-md shadow hover:bg-blue-700 focus:outline-none disabled:bg-blue-400 disabled:hover:bg-blue-300 cursor-pointer disabled:cursor-not-allowed"
        >
          {loading ? "Submitting" : "Submit"}
        </button>
      </div>
    </div>
  );
}

