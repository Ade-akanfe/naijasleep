"use client";

import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { rgb, StandardFonts } from "pdf-lib";
import { toast } from "sonner";
import { createClient } from "@/utils/supabase/client";
import {
  loadPdfTemplate,
} from "@/utils/forms/pdf";
import ConsentFormNavigation from "./consent-form-navigation";
import { useConsentDraft } from "@/hooks/use-consent-draft";

interface SleepAuthReleaseFormData {
  firstName: string;
  middleName: string;
  lastName: string;
  cellPhone: string;
  otherNames: string;
  dob: string;
  ssn: string;
  treatmentDates: string;
  purpose: "";
  otherPurpose: string;
  infoReleased: string[];
  format: string;
  delivery: string;
  email: string;
  encryption: string;
  facility: string;
  recipient: string;
  expiry: string;
  patientSignature: string;
  patientName: string;
  signatureDate: string;
  relationship: string;
}

async function appendAuthorizationAnswers(
  pdfDoc: Awaited<ReturnType<typeof loadPdfTemplate>>,
  formData: SleepAuthReleaseFormData,
) {
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const pageWidth = 595;
  const pageHeight = 842;
  const margin = 45;
  const contentWidth = pageWidth - margin * 2;
  const questionWidth = 215;
  const answerWidth = contentWidth - questionWidth;
  const lineHeight = 14;
  const fontSize = 9;

  let page = pdfDoc.addPage([pageWidth, pageHeight]);
  let y = pageHeight - 45;

  const newPage = () => {
    page = pdfDoc.addPage([pageWidth, pageHeight]);
    y = pageHeight - 45;
  };

  const wrapText = (text: string, maxWidth = contentWidth, size = fontSize) => {
    const lines: string[] = [];
    let line = "";

    for (const word of String(text || "Not provided").split(/\s+/)) {
      const candidate = line ? `${line} ${word}` : word;
      if (font.widthOfTextAtSize(candidate, size) > maxWidth && line) {
        lines.push(line);
        line = word;
      } else {
        line = candidate;
      }
    }

    if (line) lines.push(line);
    return lines;
  };

  const ensureSpace = (height: number) => {
    if (y - height < 45) newPage();
  };

  const drawTableHeader = () => {
    page.drawRectangle({
      x: margin,
      y: y - 28,
      width: contentWidth,
      height: 28,
      color: rgb(6 / 255, 78 / 255, 59 / 255),
    });
    page.drawText("Question", {
      x: margin + 10,
      y: y - 19,
      size: 10,
      font: boldFont,
      color: rgb(1, 1, 1),
    });
    page.drawText("Answer", {
      x: margin + questionWidth + 10,
      y: y - 19,
      size: 10,
      font: boldFont,
      color: rgb(1, 1, 1),
    });
    y -= 34;
  };

  const drawSection = (
    title: string,
    answers: Array<[string, string]>,
  ) => {
    ensureSpace(70);
    page.drawText(title, {
      x: margin,
      y,
      size: 13,
      font: boldFont,
      color: rgb(6 / 255, 78 / 255, 59 / 255),
    });
    y -= 30;
    drawTableHeader();

    for (let index = 0; index < answers.length; index += 1) {
      const [question, rawAnswer] = answers[index];
      const answer = rawAnswer.trim() || "Not provided";
      const questionLines = wrapText(question, questionWidth - 20, 9);
      const answerLines = wrapText(answer, answerWidth - 20, 9);
      const rowHeight = Math.max(
        questionLines.length,
        answerLines.length,
      ) * lineHeight + 12;

      ensureSpace(rowHeight + 10);

      if (y - rowHeight < 45) {
        newPage();
        page.drawText(title, {
          x: margin,
          y: pageHeight - 45,
          size: 13,
          font: boldFont,
          color: rgb(6 / 255, 78 / 255, 59 / 255),
        });
        y = pageHeight - 75;
        drawTableHeader();
      }

      if (index % 2 === 0) {
        page.drawRectangle({
          x: margin,
          y: y - rowHeight,
          width: contentWidth,
          height: rowHeight,
          color: rgb(248 / 255, 250 / 255, 252 / 255),
        });
      }

      page.drawRectangle({
        x: margin + questionWidth,
        y: y - rowHeight,
        width: 1,
        height: rowHeight,
        color: rgb(203 / 255, 213 / 255, 225 / 255),
      });

      let textY = y - 16;
      for (const line of questionLines) {
        page.drawText(line, {
          x: margin + 10,
          y: textY,
          size: 9,
          font: boldFont,
          color: rgb(30 / 255, 41 / 255, 59 / 255),
          maxWidth: questionWidth - 20,
        });
        textY -= lineHeight;
      }

      textY = y - 16;
      for (const line of answerLines) {
        page.drawText(line, {
          x: margin + questionWidth + 10,
          y: textY,
          size: 9,
          font,
          color: rgb(51 / 255, 65 / 255, 85 / 255),
          maxWidth: answerWidth - 20,
        });
        textY -= lineHeight;
      }

      y -= rowHeight;
    }
    y -= 18;
  };

  page.drawText("Authorization Responses", {
    x: margin,
    y,
    size: 20,
    font: boldFont,
    color: rgb(15 / 255, 23 / 255, 42 / 255),
  });
  y -= 34;

  drawSection("Patient Details", [
    ["Full name", [formData.firstName, formData.middleName, formData.lastName].filter(Boolean).join(" ")],
    ["Cell phone", formData.cellPhone],
    ["Other names used", formData.otherNames],
    ["Date of birth", formData.dob],
    ["Social Security number", formData.ssn],
  ]);

  drawSection("Authorization Information", [
    ["Patient information is needed for", formData.purpose],
    ["Other purpose", formData.otherPurpose],
    ["Date(s) of treatment", formData.treatmentDates],
    ["Information to be released or accessed", formData.infoReleased.join(", ")],
  ]);

  drawSection("Delivery Preferences", [
    ["Format requested", formData.format],
    ["Method of delivery", formData.delivery],
    ["Email", formData.email],
    ["Email security", formData.encryption],
  ]);

  drawSection("Recipient and Expiration", [
    ["Hospital, facility or practice", formData.facility],
    ["Address and phone", formData.recipient],
    ["Authorization expiration", formData.expiry || "180 days from signature date"],
  ]);

  drawSection("Signature", [
    ["Signature", formData.patientSignature],
    ["Printed name", formData.patientName],
    ["Date", formData.signatureDate],
    ["Relationship to patient", formData.relationship],
  ]);
}

export default function SleepAuthReleaseForm() {
  const [formData, setFormData] = useConsentDraft<SleepAuthReleaseFormData>("sleep-auth-pdf", {
    firstName: "",
    middleName: "",
    lastName: "",
    cellPhone: "",
    otherNames: "",
    dob: "",
    ssn: "",
    treatmentDates: "",
    purpose: "",
    otherPurpose: "",
    infoReleased: [] as string[],
    format: "",
    delivery: "",
    email: "",
    encryption: "",
    facility: "Center for Sleep and Wellness Limited",
    recipient:
      "No. 7 Dakala Street, Off Parakou Crescent, Wuse Zone 2, FCT, Abuja, Nigeria | 07084332261",
    expiry: "",
    patientSignature: "",
    patientName: "",
    signatureDate: "",
    relationship: "",
  });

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
        .select("full_name, phone, dob")
        .eq("id", user.id)
        .maybeSingle();

      const fullName =
        profile?.full_name ??
        (typeof user.user_metadata?.full_name === "string"
          ? user.user_metadata.full_name
          : "");
      const nameParts = fullName.trim().split(/\s+/);
      const today = new Date().toISOString().slice(0, 10);

      setFormData((current) => ({
        ...current,
        firstName: current.firstName || nameParts[0] || "",
        middleName:
          current.middleName ||
          (nameParts.length > 2 ? nameParts.slice(1, -1).join(" ") : ""),
        lastName:
          current.lastName ||
          (nameParts.length > 1 ? nameParts[nameParts.length - 1] : ""),
        cellPhone: current.cellPhone || profile?.phone || "",
        dob: current.dob || profile?.dob || "",
        patientSignature: current.patientSignature || fullName,
        patientName: current.patientName || fullName,
        signatureDate: current.signatureDate || today,
      }));
    };

    void prefillPatientDetails();
  }, [setFormData]);

  // Handle text/textarea
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Handle radios
  const handleRadioChange = (name: string, value: string) => {
    setFormData({ ...formData, [name]: value });
  };

  // Handle checkboxes

  const handleCheckboxChange = (
    name: keyof SleepAuthReleaseFormData,
    value: string
  ) => {
    const current = Array.isArray(formData[name])
      ? (formData[name] as string[])
      : [];
    const updated = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];

    setFormData({ ...formData, [name]: updated });
  };

  const handleGeneratePdf = async () => {
    setLoading(true);
    try {
      const pdfDoc = await loadPdfTemplate(
        "/document/SLEEP%20AUTH%20RELEASE%20FORM%20(1).pdf"
      );
      if (pdfDoc.getPageCount() < 1) {
        throw new Error("Authorization template is incomplete.");
      }

      await appendAuthorizationAnswers(pdfDoc, formData);

      // Save + Preview
      const pdfBytes = await pdfDoc.save();
      const blob = new Blob([pdfBytes as BlobPart], {
        type: "application/pdf",
      });

      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      const id = user?.id;
      if (!id) throw new Error("You must be signed in to submit this form.");

      const fileName = `sleep_auth_pdf-${id}.pdf`;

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
        .update({ sleep_auth_pdf: publicUrl })
        .eq("id", id);

      if (updateError) throw updateError;

      const downloadUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = downloadUrl;
      a.download = "Sleep-auth-release-filled.pdf";
      a.click();
      window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
      toast.success(
        "✅Authorization for Release of Patient Information Completed"
      );

      // setPdfUrl(url);
    } catch (error) {
      console.error("Authorization form submission failed:", error);
      toast.error("Could not submit the authorization form. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-5 lg:p-8 space-y-6 bg-white shadow-md rounded-2xl">
      <ConsentFormNavigation title="Authorization for Release of Patient Information" />
      <h1 className="text-2xl font-bold text-center">
        Authorization for Release of Patient Information
      </h1>

      {/* Patient Info */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Input
          name="firstName"
          placeholder="First Name"
          value={formData.firstName}
          onChange={handleChange}
        />
        <Input
          name="middleName"
          placeholder="Middle Name"
          value={formData.middleName}
          onChange={handleChange}
        />
        <Input
          name="lastName"
          placeholder="Last Name"
          value={formData.lastName}
          onChange={handleChange}
        />
      </div>
      <Input
        name="cellPhone"
        placeholder="Cell Phone"
        value={formData.cellPhone}
        onChange={handleChange}
      />
      <Input
        name="otherNames"
        placeholder="Other Names Used"
        value={formData.otherNames}
        onChange={handleChange}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Label>Date of Birth: </Label>
        <Input type="date" name="dob" value={formData.dob} onChange={handleChange} />
        <Label>Social Security Number: </Label>
        <Input
          name="ssn"
          placeholder="Social Security Number"
          value={formData.ssn}
          onChange={handleChange}
        />
      </div>

      {/* Purpose */}
      <p className="text-sm text-gray-700 mt-4 leading-relaxed">
        I, the undersigned, authorize the release of or request access to the
        information specified below from the medical record(s) of the
        above-named patient.
      </p>
      <div>
        <Label>PATIENT INFORMATION IS NEEDED FOR:</Label>
        <RadioGroup value={formData.purpose} onValueChange={(val) => handleRadioChange("purpose", val)}>
          {[
            "Continuing Medical Care",
            "Military",
            "Personal Use",
            "School",
            "Insurance",
            "Legal Purposes",
            "Social Security/Disability",
            "Other",
          ].map((item) => (
            <label key={item} className="flex items-center space-x-2">
              <RadioGroupItem value={item} id={item} /> <span>{item}</span>
            </label>
          ))}
        </RadioGroup>
        <Input
          name="otherPurpose"
          placeholder="If Other, specify"
          value={formData.otherPurpose}
          onChange={handleChange}
          className="mt-2"
        />
      </div>

      {/* Treatment Dates */}
      <Input
        name="treatmentDates"
        placeholder="Date(s) of Treatment"
        value={formData.treatmentDates}
        onChange={handleChange}
      />

      {/* Info Released */}
      <div>
        <Label>INFORMATION TO BE RELEASED OR ACCESSED:</Label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-2">
          {[
            "History & Physical",
            "Lab/Pathology Reports",
            "Discharge/Death Summary",
            "Radiology Reports",
            "Radiology Images",
            "Face Sheet",
            "Immunizations",
            "Operative/Procedure Reports",
            "Consultation Reports",
            "Emergency Room Record",
            "Discharge Instructions",
            "Clinic Notes",
            "Other: Sleep Study",
          ].map((item) => (
            <label key={item} className="flex items-center space-x-2">
              <Checkbox
                checked={formData.infoReleased.includes(item)}
                onCheckedChange={() =>
                  handleCheckboxChange("infoReleased", item)
                }
              />
              <span>{item}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Format Requested */}
      <div>
        <Label>FORMAT REQUESTED:</Label>
        <RadioGroup value={formData.format} onValueChange={(val) => handleRadioChange("format", val)}>
          <label className="flex items-center space-x-2">
            <RadioGroupItem value="Paper" id="paper" /> <span>Paper</span>
          </label>
          <label className="flex items-center space-x-2">
            <RadioGroupItem value="Electronic Media" id="media" />{" "}
            <span>Electronic Media</span>
          </label>
        </RadioGroup>
      </div>

      {/* Delivery */}
      <div className="my-3 py-3">
        <Label>METHOD OF DELIVERY:</Label>
        <RadioGroup value={formData.delivery} onValueChange={(val) => handleRadioChange("delivery", val)}>
          {["Pick Up", "Mail", "Release to MyChart", "Fax", "Email"].map(
            (item) => (
              <label key={item} className="flex items-center space-x-2">
                <RadioGroupItem value={item} id={item} /> <span>{item}</span>
              </label>
            )
          )}
        </RadioGroup>
        <Input
          name="email"
          placeholder="Email (if chosen)"
          value={formData.email}
          onChange={handleChange}
        />
        <RadioGroup
          value={formData.encryption}
          onValueChange={(val) => handleRadioChange("encryption", val)}
        >
          <label className="flex items-center space-x-2">
            <RadioGroupItem value="Encrypted" id="encrypted" />{" "}
            <span>Encrypted</span>
          </label>
          <label className="flex items-center space-x-2">
            <RadioGroupItem value="Unencrypted" id="unencrypted" />{" "}
            <span>Unencrypted</span>
          </label>
        </RadioGroup>
      </div>

      {/* Recipient */}
      <p className="text-sm text-gray-700 mt-2 leading-relaxed">
        The health information will be sent by encrypted email unless I specify
        otherwise. By requesting unencrypted email, I acknowledge that there is
        some risk that health information could be accessed by a third party.
      </p>
      <Label>Hospital/Facility/Practice Name</Label>
      <Input
        name="facility"
        placeholder="Hospital/Facility/Practice Name"
        disabled
        value={formData.facility}
      />
      <p>May release the above information to</p>
      <Label>Address and Phone</Label>
      <Textarea
        name="recipient"
        placeholder="Hospital/Facility/Practice Name"
        disabled
        value={formData.recipient}
      />

      <p className="text-sm text-gray-700 mt-4 leading-relaxed">
        I understand that my records are confidential and cannot be disclosed
        without my written authorization, except when otherwise permitted by
        law. Information used or disclosed pursuant to this authorization may be
        subject to re-disclosure by the recipient and no longer protected. I
        understand that the specified information to be released may include,
        but is not limited to: history, diagnosis, and/or treatment of drug or
        alcohol abuse, mental illness, or communicable disease, including Human
        Immunodeficiency Virus (HPV) and Acquired Immune Deficiency Syndrome
        (AIDS).
      </p>

      <p className="text-sm text-gray-700 mt-2 leading-relaxed">
        I understand that treatment or payment cannot be conditioned on my
        signing this authorization, except in certain circumstances such as for
        participation in research programs, or authorization of the release of
        testing results for pre-employment purposes. I understand that I may
        revoke this authorization in writing at any time except to the extent
        that action has been taken in reliance upon the authorization. I
        understand I may be charged a retrieval/processing fee and for copies of
        my medical records according to applicable law.{" "}
      </p>
      <p className="text-sm text-gray-700 mt-2 leading-relaxed">
        This authorization will expire One Hundred Eighty (180) days from the
        date of my signature unless I revoke the authorization prior to that
        time or unless otherwise specified by date, event, or condition as
        follows:
      </p>

      {/* Expiry */}
      <Input
        name="expiry"
        placeholder="Authorization expiration (default 180 days)"
        value={formData.expiry}
        onChange={handleChange}
      />

      {/* Signature */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Label>
          Signature of Patient or Legally Authorization Representative
        </Label>
        <Input
          name="patientSignature"
          placeholder={`Signature of Patient or Legally Authorization Representative`}
          value={formData.patientSignature}
          onChange={handleChange}
        />
        <Label>
          Printed Name of Patient or Legally Authorized Representative
        </Label>
        <Input
          name="patientName"
          placeholder="Printed Name of Patient or Legally Authorized Representative"
          value={formData.patientName}
          onChange={handleChange}
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Label>Date:</Label>
        <Input type="date" name="signatureDate" value={formData.signatureDate} onChange={handleChange} />
        <Label>Relationship to Patient</Label>
        <Input
          name="relationship"
          placeholder="Relationship to Patient"
          value={formData.relationship}
          onChange={handleChange}
        />
      </div>

      <Button
        onClick={handleGeneratePdf}
        className="w-full bg-emerald-600 text-white hover:bg-emerald-700 cursor-pointer disabled:bg-emerald-400"
      >
        {loading ? "Submitting..." : "Submit"}
      </Button>
    </div>
  );
}

