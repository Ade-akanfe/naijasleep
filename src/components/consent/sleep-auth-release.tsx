"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { StandardFonts } from "pdf-lib";
import { toast } from "sonner";
import { createClient } from "@/utils/supabase/client";
import {
  answerEntries,
  appendAnswerPages,
  drawPdfField,
  loadPdfTemplate,
} from "@/utils/forms/pdf";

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

export default function SleepAuthReleaseForm() {
  const [formData, setFormData] = useState<SleepAuthReleaseFormData>({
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
      "10a Kola Alaga Street, Akobo, Oyo State | +234 708 433 2261",
    expiry: "",
    patientSignature: "",
    patientName: "",
    signatureDate: "",
    relationship: "",
  });

  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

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
        "/document/SLEEP%20AUTH%20RELEASE%20FORM.pdf"
      );
      const pages = pdfDoc.getPages();
      const firstPage = pages[0];
      const secondPage = pages[1];
      if (!secondPage) throw new Error("Authorization template is incomplete.");
      const font = await pdfDoc.embedFont(StandardFonts.Helvetica);

      drawPdfField(firstPage, formData.lastName, 30, 748, 115, font);
      drawPdfField(firstPage, formData.middleName, 165, 748, 115, font);
      drawPdfField(firstPage, formData.firstName, 303, 748, 115, font);
      drawPdfField(firstPage, formData.cellPhone, 440, 748, 110, font);
      drawPdfField(firstPage, formData.otherNames, 30, 700, 160, font);
      drawPdfField(firstPage, formData.dob, 205, 700, 155, font);
      drawPdfField(firstPage, formData.treatmentDates, 30, 555, 400, font);
      drawPdfField(firstPage, formData.facility, 30, 515, 250, font);
      drawPdfField(firstPage, formData.recipient, 300, 515, 250, font);
      drawPdfField(firstPage, formData.expiry, 30, 34, 500, font);
      drawPdfField(secondPage, formData.patientSignature, 30, 780, 190, font);
      drawPdfField(secondPage, formData.patientName, 220, 780, 190, font);
      drawPdfField(secondPage, formData.signatureDate, 430, 780, 120, font);
      drawPdfField(secondPage, formData.relationship, 30, 700, 220, font);

      await appendAnswerPages(
        pdfDoc,
        "Additional authorization responses",
        answerEntries(formData)
      );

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
      <h1 className="text-2xl font-bold text-center">
        Authorization for Release of Patient Information
      </h1>

      {/* Patient Info */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Input
          name="firstName"
          placeholder="First Name"
          onChange={handleChange}
        />
        <Input
          name="middleName"
          placeholder="Middle Name"
          onChange={handleChange}
        />
        <Input
          name="lastName"
          placeholder="Last Name"
          onChange={handleChange}
        />
      </div>
      <Input
        name="cellPhone"
        placeholder="Cell Phone"
        onChange={handleChange}
      />
      <Input
        name="otherNames"
        placeholder="Other Names Used"
        onChange={handleChange}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Label>Date of Birth: </Label>
        <Input type="date" name="dob" onChange={handleChange} />
        <Label>Social Security Number: </Label>
        <Input
          name="ssn"
          placeholder="Social Security Number"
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
        <RadioGroup onValueChange={(val) => handleRadioChange("purpose", val)}>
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
          onChange={handleChange}
          className="mt-2"
        />
      </div>

      {/* Treatment Dates */}
      <Input
        name="treatmentDates"
        placeholder="Date(s) of Treatment"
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
        <RadioGroup onValueChange={(val) => handleRadioChange("format", val)}>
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
        <RadioGroup onValueChange={(val) => handleRadioChange("delivery", val)}>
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
          onChange={handleChange}
        />
        <RadioGroup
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
          onChange={handleChange}
        />
        <Label>
          Printed Name of Patient or Legally Authorized Representative
        </Label>
        <Input
          name="patientName"
          placeholder="Printed Name of Patient or Legally Authorized Representative"
          onChange={handleChange}
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Label>Date:</Label>
        <Input type="date" name="signatureDate" onChange={handleChange} />
        <Label>Relationship to Patient</Label>
        <Input
          name="relationship"
          placeholder="Relationship to Patient"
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

