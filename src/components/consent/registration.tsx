// "use client";

// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Button } from "@/components/ui/button";
// import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

// export default function RegistrationForm() {
//   return (
//     <div className="max-w-5xl mx-auto p-6 bg-white shadow-md rounded-2xl space-y-8">
//       {/* Header */}
//       <div className="text-center">
//         <h1 className="text-xl font-bold">
//           Center for Sleep and Wellness
//         </h1>
//         <p className="text-sm text-gray-600">
//           7737 Southwest Freeway, Suite 965 | Houston, TX 77074 <br />
//           Office: 281.667.9289 | Fax: 281.783.2832
//         </p>
//         <p className="text-sm text-gray-600">
//           Website: www.naijasleep.com | Email: admin@naijasleep.com
//         </p>
//         <h2 className="mt-4 text-lg font-semibold">REGISTRATION</h2>
//       </div>

//       {/* Patient Information */}
//       <section>
//         <h3 className="font-semibold mb-2">Patient Information</h3>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//           <Input placeholder="Last Name" />
//           <Input placeholder="First Name" />
//           <Input placeholder="Middle Name / MI" />
//         </div>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
//           <Input placeholder="Social Security Number" />
//           <Input placeholder="TDL#" />
//           <Input type="date" placeholder="Date of Birth" />
//         </div>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
//           <Input placeholder="Age" />
//           <Input placeholder="Sex" />
//           <Input placeholder="Marital Status" />
//         </div>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
//           <Input placeholder="Home Phone" />
//           <Input placeholder="Cell Phone" />
//           <Input placeholder="Work Phone" />
//         </div>
//         <Input placeholder="Email" className="mt-2" />
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
//           <Input placeholder="Patient Address Line 1" />
//           <Input placeholder="Patient Address Line 2" />
//         </div>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
//           <Input placeholder="City" />
//           <Input placeholder="State" />
//           <Input placeholder="Zip" />
//         </div>
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
//           <Input placeholder="Race" />
//           <Input placeholder="Ethnicity" />
//         </div>

//         <div className="mt-2">
//           <Label>Do you have an advanced directive?</Label>
//           <RadioGroup defaultValue="no" className="flex gap-6 mt-1">
//             <div className="flex items-center space-x-2">
//               <RadioGroupItem value="no" id="no" />
//               <Label htmlFor="no">No</Label>
//             </div>
//             <div className="flex items-center space-x-2">
//               <RadioGroupItem value="yes" id="yes" />
//               <Label htmlFor="yes">Yes</Label>
//             </div>
//           </RadioGroup>
//         </div>
//       </section>

//       {/* Employer */}
//       <section>
//         <h3 className="font-semibold mb-2">Employer Information</h3>
//         <Input placeholder="Employer Name" className="mt-2" />
//         <Input placeholder="Professional Title" className="mt-2" />
//         <Input placeholder="Employer Phone" className="mt-2" />
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
//           <Input placeholder="Employer Address Line 1" />
//           <Input placeholder="Employer Address Line 2" />
//         </div>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
//           <Input placeholder="City" />
//           <Input placeholder="State" />
//           <Input placeholder="Zip" />
//         </div>
//       </section>

//       {/* Communication */}
//       <section>
//         <h3 className="font-semibold mb-2">Communication Preference</h3>
//         <Input placeholder="Preferred Method (Phone, Email, etc.)" />
//       </section>

//       {/* Emergency Contact */}
//       <section>
//         <h3 className="font-semibold mb-2">Emergency Contact</h3>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//           <Input placeholder="Name" />
//           <Input placeholder="Relationship to Patient" />
//           <Input placeholder="Cell Phone" />
//         </div>
//       </section>

//       {/* Referral */}
//       <section>
//         <h3 className="font-semibold mb-2">How did you hear about us?</h3>
//         <RadioGroup className="grid grid-cols-2 md:grid-cols-3 gap-2">
//           {["TV", "Internet", "Friend", "Family", "Magazine", "Other"].map(
//             (option) => (
//               <div key={option} className="flex items-center space-x-2">
//                 <RadioGroupItem value={option} id={option} />
//                 <Label htmlFor={option}>{option}</Label>
//               </div>
//             )
//           )}
//         </RadioGroup>
//         <Input placeholder="If Other, please explain" className="mt-2" />
//       </section>

//       {/* Primary Insurance */}
//       <section>
//         <h3 className="font-semibold mb-2">Primary Insurance</h3>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//           <Input placeholder="Last Name" />
//           <Input placeholder="First Name" />
//           <Input placeholder="Middle Name / MI" />
//         </div>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
//           <Input placeholder="Social Security Number" />
//           <Input placeholder="TDL#" />
//           <Input type="date" placeholder="Date of Birth" />
//         </div>
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
//           <Input placeholder="Age" />
//           <Input placeholder="Primary Relationship to Insured" />
//         </div>
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
//           <Input placeholder="Patient Address Line 1" />
//           <Input placeholder="Patient Address Line 2" />
//         </div>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
//           <Input placeholder="City" />
//           <Input placeholder="State" />
//           <Input placeholder="Zip" />
//         </div>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
//           <Input placeholder="Home Phone" />
//           <Input placeholder="Cell Phone" />
//           <Input placeholder="Work Phone" />
//         </div>
//         <Input placeholder="Policyholder Employer" className="mt-2" />
//         <Input placeholder="Professional Title" className="mt-2" />
//         <Input placeholder="Primary Insurance Name" className="mt-2" />
//         <Input placeholder="Primary Subscriber ID" className="mt-2" />
//         <Input placeholder="Primary Group No." className="mt-2" />
//       </section>

//       {/* Secondary Insurance */}
//       <section>
//         <h3 className="font-semibold mb-2">Secondary Insurance</h3>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//           <Input placeholder="Last Name" />
//           <Input placeholder="First Name" />
//           <Input placeholder="Middle Name / MI" />
//         </div>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
//           <Input placeholder="Social Security Number" />
//           <Input placeholder="TDL#" />
//           <Input type="date" placeholder="Date of Birth" />
//         </div>
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
//           <Input placeholder="Age" />
//           <Input placeholder="Secondary Relationship to Insured" />
//         </div>
//         <Input placeholder="Policyholder Employer" className="mt-2" />
//         <Input placeholder="Professional Title" className="mt-2" />
//         <Input placeholder="Secondary Insurance Name" className="mt-2" />
//         <Input placeholder="Secondary Subscriber ID" className="mt-2" />
//         <Input placeholder="Secondary Group No." className="mt-2" />
//       </section>

//       {/* Consent */}
//       <section>
//         <h3 className="font-semibold mb-2">Assignment and Release</h3>
//         <p className="text-sm text-gray-700 leading-relaxed mb-2">
//           The above information is true to the best of my knowledge. I authorize
//           Center for Sleep and Wellness to file my medical claims to my
//           insurance and release medical information necessary to process any
//           claim. I authorize payment of medical benefits to Sleep & Wellness
//           Center for Sleep and Wellness Limited. I hereby acknowledge and understand that I am
//           financially responsible for all charges rendered to me (or my
//           dependent) whether or not paid/covered by my insurance carrier. I
//           authorize the use of this signature on all insurance submissions. I,
//           the patient, give consent for treatment.
//         </p>
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
//           <Input placeholder="Patient/Guardian Signature" />
//           <Input type="date" placeholder="Date" />
//         </div>
//       </section>

//       {/* Submit */}
//       <Button type="submit" className="w-full mt-6">
//         Submit Registration
//       </Button>
//     </div>
//   );
// }

"use client";

import { useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { rgb, StandardFonts } from "pdf-lib";
import { toast } from "sonner";
import { createClient } from "@/utils/supabase/client";
import { loadPdfTemplate } from "@/utils/forms/pdf";
import ConsentFormNavigation from "./consent-form-navigation";
import { useConsentDraft } from "@/hooks/use-consent-draft";

export default function RegistrationForm() {
  const [formData, setFormData] = useConsentDraft<{ [key: string]: string }>("registration-pdf", {
    // Patient Info
    lastName: "",
    firstName: "",
    middleName: "",
    dob: "",
    age: "",
    sex: "",
    maritalStatus: "",
    cellPhone: "",
    workPhone: "",
    email: "",
    address1: "",
    city: "",
    state: "",
    zip: "",
    ethnicity: "",
    advancedDirective: "",

    // Referral
    referral: "",
    referralOther: "",

    // Primary Insurance
    pLastName: "",
    pFirstName: "",
    pMiddleName: "",
    pDOB: "",
    pAge: "",
    pInsurance: "",

    // Consent
    signature: "",
    signatureDate: "",
  });

  useEffect(() => {
    const prefillPatientDetails = async () => {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return;

      const { data: profile } = await supabase
        .from("profiles")
        .select("full_name, email, phone, dob, address1, city, state, zip")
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
        dob: current.dob || profile?.dob || "",
        cellPhone: current.cellPhone || profile?.phone || "",
        email: current.email || profile?.email || user.email || "",
        address1: current.address1 || profile?.address1 || "",
        city: current.city || profile?.city || "",
        state: current.state || profile?.state || "",
        zip: current.zip || profile?.zip || "",
        signature: current.signature || fullName,
        signatureDate: current.signatureDate || today,
      }));
    };

    void prefillPatientDetails();
  }, [setFormData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRadioChange = (name: string, value: string) => {
    setFormData({ ...formData, [name]: value });
  };

  async function generatePdf() {
    try {
      const pdfDoc = await loadPdfTemplate("/document/REGISTRATION%20(1).pdf");
      if (pdfDoc.getPageCount() < 1) {
        throw new Error("Registration template is incomplete.");
      }

      const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
      const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
      const pageWidth = 595;
      const pageHeight = 842;
      const margin = 45;
      const contentWidth = pageWidth - margin * 2;
      const questionWidth = 215;
      const answerWidth = contentWidth - questionWidth;

      let page = pdfDoc.addPage([pageWidth, pageHeight]);
      let y = pageHeight - 45;

      const wrapText = (text: string, maxWidth: number, size = 9) => {
        const words = String(text || "Not provided").split(/\s+/);
        const lines: string[] = [];
        let line = "";
        for (const word of words) {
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

      const newPage = () => {
        page = pdfDoc.addPage([pageWidth, pageHeight]);
        y = pageHeight - 45;
      };

      const drawSection = (
        title: string,
        answers: Array<[string, string]>
      ) => {
        if (y < 120) newPage();
        page.drawText(title, {
          x: margin,
          y,
          size: 13,
          font: boldFont,
          color: rgb(6 / 255, 78 / 255, 59 / 255),
        });
        y -= 30;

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

        for (let index = 0; index < answers.length; index += 1) {
          const [question, rawAnswer] = answers[index];
          const answer = rawAnswer.trim() || "Not provided";
          const questionLines = wrapText(question, questionWidth - 20);
          const answerLines = wrapText(answer, answerWidth - 20);
          const rowHeight =
            Math.max(questionLines.length, answerLines.length) * 14 + 12;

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
            });
            textY -= 14;
          }
          textY = y - 16;
          for (const line of answerLines) {
            page.drawText(line, {
              x: margin + questionWidth + 10,
              y: textY,
              size: 9,
              font,
              color: rgb(51 / 255, 65 / 255, 85 / 255),
            });
            textY -= 14;
          }
          y -= rowHeight;
        }
        y -= 18;
      };

      page.drawText("Registration Responses", {
        x: margin,
        y,
        size: 20,
        font: boldFont,
        color: rgb(15 / 255, 23 / 255, 42 / 255),
      });
      y -= 34;

      drawSection("Patient Information", [
        ["Full name", [formData.firstName, formData.middleName, formData.lastName].filter(Boolean).join(" ")],
        ["Date of birth", formData.dob],
        ["Age", formData.age],
        ["Sex", formData.sex],
        ["Marital status", formData.maritalStatus],
        ["Phone numbers", `Cell: ${formData.cellPhone || "Not provided"} | Work: ${formData.workPhone || "Not provided"}`],
        ["Email", formData.email],
        ["Address", [formData.address1, formData.city, formData.state, formData.zip].filter(Boolean).join(", ")],
        ["Ethnicity", formData.ethnicity],
        ["Advanced directive", formData.advancedDirective],
      ]);
      drawSection("Referral", [
        ["Heard about us through", formData.referral],
        ["Referral details", formData.referralOther],
      ]);

      drawSection("HMO / Insurance Provider", [
        ["Policyholder name", [formData.pFirstName, formData.pMiddleName, formData.pLastName].filter(Boolean).join(" ")],
        ["Date of birth", formData.pDOB],
        ["Age", formData.pAge],
        ["Insurance name", formData.pInsurance],
      ]);

      drawSection("Consent and Signature", [
        ["Patient or guardian signature", formData.signature],
        ["Signature date", formData.signatureDate],
      ]);

      // ---------- SAVE ----------
      const pdfBytes = await pdfDoc.save();
      const pdfBlob = new Blob([new Uint8Array(pdfBytes).buffer], {
        type: "application/pdf",
      });

      // ---------- SUPABASE UPLOAD ----------
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      const id = user?.id;

      if (!id) {
        toast.error("⚠️ User not authenticated!");
        return;
      }

      const fileName = `registration_pdf_${id}_${Date.now()}.pdf`;

      const { error: uploadError } = await supabase.storage
        .from("user")
        .upload(fileName, pdfBlob, {
          cacheControl: "3600",
          upsert: true,
          contentType: "application/pdf",
        });

      if (uploadError) {
        console.error(uploadError);
        toast.error("❌ Failed to upload PDF to Supabase");
        return;
      }

      const { data: publicData } = supabase.storage
        .from("user")
        .getPublicUrl(fileName);

      const publicUrl = publicData.publicUrl;

      const { error: updateError } = await supabase
        .from("profiles")
        .update({ registration_pdf: publicUrl })
        .eq("id", id);

      if (updateError) {
        console.error(updateError);
        toast.error("❌ Failed to update profile with PDF link");
        return;
      }

      // ---------- DOWNLOAD ----------
      const downloadUrl = URL.createObjectURL(pdfBlob);
      const a = document.createElement("a");
      a.href = downloadUrl;
      a.download = "Registration-Form-Filled.pdf";
      a.click();
      URL.revokeObjectURL(downloadUrl);

      toast.success("✅ Registration saved & uploaded successfully!");
    } catch (error) {
      console.error(error);
      toast.error("❌ An error occurred while generating PDF");
    }
  }

  return (
    <form
      className="max-w-5xl mx-auto p-6 bg-white shadow-md rounded-2xl space-y-8"
      onSubmit={(e) => {
        e.preventDefault();
        generatePdf();
      }}
    >
      <ConsentFormNavigation title="Registration Form" />
      {/* All your input fields here — just replace with same structure,
          but now with `name` and `onChange={handleChange}` */}
      {/* Example */}
      {/* Patient Information */}
      <section>
        <h3 className="font-semibold mb-2">Patient Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Name Section */}
          <div className="flex flex-col">
            <Label
              htmlFor="lastName"
              className="mb-1 text-sm font-medium text-gray-700"
            >
              Last Name
            </Label>
            <Input
              id="lastName"
              name="lastName"
              placeholder="Last Name"
              value={formData.lastName}
              onChange={handleChange}
            />
          </div>

          <div className="flex flex-col">
            <Label
              htmlFor="firstName"
              className="mb-1 text-sm font-medium text-gray-700"
            >
              First Name
            </Label>
            <Input
              id="firstName"
              name="firstName"
              placeholder="First Name"
              value={formData.firstName}
              onChange={handleChange}
            />
          </div>

          <div className="flex flex-col">
            <Label
              htmlFor="middleName"
              className="mb-1 text-sm font-medium text-gray-700"
            >
              Middle Name / MI
            </Label>
            <Input
              id="middleName"
              name="middleName"
              placeholder="Middle Name / MI"
              value={formData.middleName}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* Personal Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
          <div className="flex flex-col">
            <Label
              htmlFor="dob"
              className="mb-1 text-sm font-medium text-gray-700"
            >
              Date of Birth
            </Label>
            <Input
              id="dob"
              type="date"
              name="dob"
              value={formData.dob}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* Demographics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-3">
          <div className="flex flex-col">
            <Label
              htmlFor="age"
              className="mb-1 text-sm font-medium text-gray-700"
            >
              Age
            </Label>
            <Input
              id="age"
              name="age"
              placeholder="Age"
              value={formData.age}
              onChange={handleChange}
            />
          </div>

          <div className="flex flex-col">
            <Label
              htmlFor="sex"
              className="mb-1 text-sm font-medium text-gray-700"
            >
              Sex
            </Label>
            <Input
              id="sex"
              name="sex"
              placeholder="Sex"
              value={formData.sex}
              onChange={handleChange}
            />
          </div>

          <div className="flex flex-col">
            <Label
              htmlFor="maritalStatus"
              className="mb-1 text-sm font-medium text-gray-700"
            >
              Marital Status
            </Label>
            <Input
              id="maritalStatus"
              name="maritalStatus"
              placeholder="Marital Status"
              value={formData.maritalStatus}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* Contact Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
          <div className="flex flex-col">
            <Label
              htmlFor="cellPhone"
              className="mb-1 text-sm font-medium text-gray-700"
            >
              Cell Phone
            </Label>
            <Input
              id="cellPhone"
              name="cellPhone"
              placeholder="Cell Phone"
              value={formData.cellPhone}
              onChange={handleChange}
            />
          </div>

          <div className="flex flex-col">
            <Label
              htmlFor="workPhone"
              className="mb-1 text-sm font-medium text-gray-700"
            >
              Work Phone
            </Label>
            <Input
              id="workPhone"
              name="workPhone"
              placeholder="Work Phone"
              value={formData.workPhone}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* Email */}
        <div className="flex flex-col mt-3">
          <Label
            htmlFor="email"
            className="mb-1 text-sm font-medium text-gray-700"
          >
            Email
          </Label>
          <Input
            id="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        {/* Address */}
        <div className="mt-3">
          <div className="flex flex-col">
            <Label
              htmlFor="address1"
              className="mb-1 text-sm font-medium text-gray-700"
            >
              Patient Address Line 1
            </Label>
            <Input
              id="address1"
              name="address1"
              placeholder="Patient Address Line 1"
              value={formData.address1}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* City, State, Zip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-3">
          <div className="flex flex-col">
            <Label
              htmlFor="city"
              className="mb-1 text-sm font-medium text-gray-700"
            >
              City
            </Label>
            <Input
              id="city"
              name="city"
              placeholder="City"
              value={formData.city}
              onChange={handleChange}
            />
          </div>

          <div className="flex flex-col">
            <Label
              htmlFor="state"
              className="mb-1 text-sm font-medium text-gray-700"
            >
              State
            </Label>
            <Input
              id="state"
              name="state"
              placeholder="State"
              value={formData.state}
              onChange={handleChange}
            />
          </div>

          <div className="flex flex-col">
            <Label
              htmlFor="zip"
              className="mb-1 text-sm font-medium text-gray-700"
            >
              Zip
            </Label>
            <Input
              id="zip"
              name="zip"
              placeholder="Zip"
              value={formData.zip}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* Ethnicity */}
        <div className="mt-3">
          <div className="flex flex-col">
            <Label
              htmlFor="ethnicity"
              className="mb-1 text-sm font-medium text-gray-700"
            >
              Ethnicity
            </Label>
            <Input
              id="ethnicity"
              name="ethnicity"
              placeholder="Ethnicity"
              value={formData.ethnicity}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="mt-2">
          <Label>Do you have an advanced directive?</Label>
          <RadioGroup
            value={formData.advancedDirective}
            onValueChange={(val) => handleRadioChange("advancedDirective", val)}
            className="flex gap-6 mt-1"
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="no" id="no" />
              <Label htmlFor="no">No</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="yes" id="yes" />
              <Label htmlFor="yes">Yes</Label>
            </div>
          </RadioGroup>
        </div>
      </section>

      {/* Referral */}
      <section>
        <h3 className="font-semibold mb-2">How did you hear about us?</h3>
        <RadioGroup
          value={formData.referral}
          onValueChange={(val) => handleRadioChange("referral", val)}
          className="grid grid-cols-2 md:grid-cols-3 gap-2"
        >
          {["TV", "Internet", "Friend", "Family", "Magazine", "Other"].map(
            (option) => (
              <div key={option} className="flex items-center space-x-2">
                <RadioGroupItem value={option} id={option} />
                <Label htmlFor={option}>{option}</Label>
              </div>
            )
          )}
        </RadioGroup>
        <Input
          name="referralOther"
          placeholder="If Other, please explain"
          className="mt-2"
          value={formData.referralOther}
          onChange={handleChange}
        />
      </section>

      {/* HMO / Insurance Provider */}
      <section>
        <h3 className="font-semibold mb-2">HMO / Insurance Provider</h3>
        <p className="mb-3 text-sm text-gray-600">
          Please send a copy of your card to our office.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input
            name="pLastName"
            placeholder="Last Name"
            value={formData.pLastName}
            onChange={handleChange}
          />
          <Input
            name="pFirstName"
            placeholder="First Name"
            value={formData.pFirstName}
            onChange={handleChange}
          />
          <Input
            name="pMiddleName"
            placeholder="Middle Name / MI"
            value={formData.pMiddleName}
            onChange={handleChange}
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
          <Input
            type="date"
            name="pDOB"
            placeholder="Date of Birth"
            value={formData.pDOB}
            onChange={handleChange}
          />
          <Input
            name="pAge"
            placeholder="Age"
            value={formData.pAge}
            onChange={handleChange}
          />
        </div>
        <Input
          name="pInsurance"
          placeholder="Insurance Provider Name"
          className="mt-2"
          value={formData.pInsurance}
          onChange={handleChange}
        />
      </section>

      {/* Consent */}
      <section>
        <h3 className="font-semibold mb-2">Assignment and Release</h3>
        <p className="text-sm text-gray-700 leading-relaxed mb-2">
          The above information is true to the best of my knowledge. I authorize
          Center for Sleep and Wellness to file my medical claims to my HMO /
          insurance provider and release medical information necessary to process
          those claims. I authorize payment of medical benefits to Center for
          Sleep and Wellness. I understand that I am financially responsible for
          all charges whether or not they are paid or covered by my insurance.
          I consent to treatment and authorize the use of this signature on
          insurance submissions.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
          <Input
            name="signature"
            placeholder="Patient/Guardian Signature"
            value={formData.signature}
            onChange={handleChange}
          />
          <Input
            type="date"
            name="signatureDate"
            placeholder="Date"
            value={formData.signatureDate}
            onChange={handleChange}
          />
        </div>
      </section>

      <Button type="submit" className="w-full mt-6">
        Submit & Generate PDF
      </Button>
    </form>
  );
}

