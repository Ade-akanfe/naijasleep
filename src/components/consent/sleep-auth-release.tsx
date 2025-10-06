"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { PDFDocument, rgb } from "pdf-lib";
import { toast } from "sonner";
import { createClient } from "@/utils/supabase/client";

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
    facility: "",
    recipient: "",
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
      const existingPdfBytes = await fetch(
        "/document/sleep-auth-release.pdf"
      ).then((res) => res.arrayBuffer());

      const pdfDoc = await PDFDocument.load(existingPdfBytes);
      const pages = pdfDoc.getPages();
      const firstPage = pages[0];
      const secondPage = pages[1];
      const font = await pdfDoc.embedFont("Helvetica");

      // Example placements (replace with real coordinates)
      if (formData.firstName)
        firstPage.drawText(formData.firstName, {
          x: 40,
          y: 763,
          size: 12,
          font,
          color: rgb(1, 0, 1),
        });
      if (formData.middleName)
        firstPage.drawText(formData.middleName, {
          x: 180,
          y: 763,
          size: 12,
          font,
          color: rgb(1, 0, 1),
        });
      if (formData.lastName)
        firstPage.drawText(formData.lastName, {
          x: 320,
          y: 763,
          size: 12,
          font,
          color: rgb(1, 0, 1),
        });

      if (formData.cellPhone)
        firstPage.drawText(formData.cellPhone, {
          x: 460,
          y: 763,
          size: 12,
          font,
          color: rgb(1, 0, 1),
        });

      if (formData.dob)
        firstPage.drawText(formData.dob, {
          x: 220,
          y: 730,
          size: 12,
          font,
          color: rgb(1, 0, 1),
        });

      if (formData.otherNames)
        firstPage.drawText(formData.otherNames, {
          x: 40,
          y: 730,
          size: 12,
          font,
          color: rgb(1, 0, 1),
        });

      if (formData.ssn)
        firstPage.drawText(formData.ssn, {
          x: 400,
          y: 730,
          size: 12,
          font,
          color: rgb(1, 0, 1),
        });

      if (formData.purpose) {
        firstPage.drawText("Answer: " + formData.purpose, {
          x: 200,
          y: 650,
          size: 12,
          font,
          color: rgb(1, 0, 1),
        });
      }

      if (formData.otherPurpose) {
        firstPage.drawText(formData.otherPurpose, {
          x: 400,
          y: 668,
          size: 12,
          font,
          color: rgb(1, 0, 1),
        });
      }

      if (formData.treatmentDates)
        firstPage.drawText(formData.treatmentDates, {
          x: 40,
          y: 586,
          size: 12,
          font,
          color: rgb(1, 0, 1),
        });

      if (formData.facility)
        firstPage.drawText(formData.facility, {
          x: 80,
          y: 570,
          size: 12,
          font,
          color: rgb(1, 0, 1),
        });
      if (formData.recipient)
        firstPage.drawText(formData.recipient, {
          x: 80,
          y: 540,
          size: 12,
          font,
          maxWidth: 400,
          color: rgb(1, 0, 1),
        });

      if (formData.format)
        firstPage.drawText("Answer: " + formData.format, {
          x: 120,
          y: 450,
          size: 12,
          font,
          color: rgb(1, 0, 1),
        });

      if (formData.delivery)
        firstPage.drawText("Answer: " + formData.delivery, {
          x: 130,
          y: 320,
          size: 12,
          font,
          color: rgb(1, 0, 1),
        });

      if (formData.infoReleased && formData.infoReleased.length > 0) {
        const startX = 280;
        const startY = 550;
        const gapX = 140; // horizontal spacing between items
        const gapY = 20; // vertical spacing between rows
        const itemsPerRow = 2; // how many items you want per line

        firstPage.drawText("Answer:", {
          x: 280,
          y: 568,
          size: 12,
          font,
          color: rgb(1, 0, 1),
        });
        formData.infoReleased.forEach((item: string, index: number) => {
          const col = index % itemsPerRow;
          const row = Math.floor(index / itemsPerRow);
          firstPage.drawText(item, {
            x: startX + col * gapX,
            y: startY - row * gapY,
            size: 12,
            font,
            color: rgb(1, 0, 1),
          });
        });
      }

      if (formData.email)
        firstPage.drawText(formData.email, {
          x: 300,
          y: 380,
          size: 12,
          font,
          color: rgb(1, 0, 1),
        });

      if (formData.encryption)
        firstPage.drawText(formData.encryption, {
          x: 500,
          y: 380,
          size: 12,
          font,
          color: rgb(1, 0, 1),
        });

      //
      if (formData.expiry)
        secondPage.drawText(formData.expiry, {
          x: 180,
          y: 777,
          size: 12,
          font,
          color: rgb(1, 0, 1),
        });

      // Signature section
      if (formData.patientSignature)
        secondPage.drawText(formData.patientSignature, {
          x: 70,
          y: 725,
          size: 12,
          font,
          color: rgb(1, 0, 1),
        });
      if (formData.patientName)
        secondPage.drawText(formData.patientName, {
          x: 250,
          y: 733,
          size: 12,
          font,
          color: rgb(1, 0, 1),
        });
      if (formData.signatureDate)
        secondPage.drawText(formData.signatureDate, {
          x: 420,
          y: 745,
          size: 12,
          font,
          color: rgb(1, 0, 1),
        });
      if (formData.relationship)
        secondPage.drawText(formData.relationship, {
          x: 80,
          y: 633,
          size: 12,
          font,
          color: rgb(1, 0, 1),
        });

      // Save + Preview
      const pdfBytes = await pdfDoc.save();
      const blob = new Blob([pdfBytes as BlobPart], {
        type: "application/pdf",
      });

      // upload to supabase
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      // ✅ Upload to Supabase storage
      const id = user?.id;

      const fileName = `sleep_auth_pdf-${id}.pdf`;

      const { error: uploadError } = await supabase.storage
        .from("user") // 👈 your bucket name
        .upload(fileName, blob, {
          cacheControl: "3600",
          upsert: true,
          contentType: "application/pdf",
        });

      if (uploadError) throw uploadError;

      // ✅ Get the public URL
      const { data: publicData } = supabase.storage
        .from("user")
        .getPublicUrl(fileName);

      const publicUrl = publicData.publicUrl;

      // ✅ Save URL in profile
      const { error: updateError } = await supabase
        .from("profiles")
        .update({ sleep_auth_pdf: publicUrl })
        .eq("id", id);

      if (updateError) throw updateError;

      // ✅ Download PDF to user’s device
      const downloadUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = downloadUrl;
      a.download = "Sleep-auth-release-filled.pdf";
      a.click();
      URL.revokeObjectURL(downloadUrl);
      toast.success(
        "✅Authorization for Release of Patient Information Completed"
      );

      // setPdfUrl(url);
    } catch (error) {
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
        value={"Sleep and Wellness Institute of Texas"}
      />
      <p>May release the above information to</p>
      <Label>Address and Phone</Label>
      <Textarea
        name="facility"
        placeholder="Hospital/Facility/Practice Name"
        disabled
        value={`7737 Southwest Freeway suite 965, Huston TX 77479 \t Phone: 281.667.9289`}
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
        my medical records according to Texas Hospital Licensing law.{" "}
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
        className="w-full bg-purple-600 text-white hover:bg-purple-700 cursor-pointer disabled:bg-purple-400"
      >
        {loading ? "Submitting..." : "Submit"}
      </Button>
    </div>
  );
}
