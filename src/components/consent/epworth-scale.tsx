// "use client";

// import { useState } from "react";
// import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
// import { Label } from "@/components/ui/label";
// import { Input } from "@/components/ui/input";
// import { Button } from "@/components/ui/button";
// import Image from "next/image";

// export default function EpworthScale() {
//   const [form, setForm] = useState<Record<string, number>>({});
//   const [signature, setSignature] = useState("");
//   const [date, setDate] = useState("");

//   const handleChange = (name: string, value: string) => {
//     setForm({ ...form, [name]: parseInt(value) });
//   };

//   const totalScore = Object.values(form).reduce((a, b) => a + (b || 0), 0);

//   const situations = [
//     "Sitting and reading",
//     "Watching TV",
//     "Sitting inactive in a public place (e.g., theater or meeting)",
//     "As a passenger in a car for an hour without a break",
//     "Lying down to rest in the afternoon when circumstances permit",
//     "Sitting and talking to someone",
//     "Sitting quietly after lunch without alcohol",
//     "In a car, while stopped for a few minutes in traffic",
//   ];

//   return (
//     <div className="max-w-3xl mx-auto bg-white shadow border p-5 lg:p-8 rounded-md space-y-8 leading-relaxed">
//       {/* Header with Logo & Contact */}
//       <div className="text-center mb-6 w-full flex justify-center items-center">
//         {/* Replace with your <Image /> if you have a logo */}
//         <Image src={"/images/logo.jpg"} alt="" height={200} width={200} />
//       </div>

//       {/* Title */}
//       <div className="text-center">
//         <h2 className="text-2xl font-bold underline">
//           Epworth Sleepiness Scale
//         </h2>
//       </div>

//       {/* Instructions */}
//       <div className="text-sm text-gray-700 space-y-3">
//         <p>
//           <strong>
//             How likely are you to doze off or fall asleep in the following
//             situations, in contrast to just feeling tired?
//           </strong>
//           This refers to your usual way of life.
//         </p>
//         <p>
//           Even if you have not done some of these things recently, try to work
//           out how they would have affected you. It is important that you answer
//           each question as best you can.
//         </p>
//         <p className="font-semibold">
//           Use the following scale to choose the most appropriate number for each
//           situation:
//         </p>
//         <p className="italic">
//           0 = would never doze &nbsp;|&nbsp; 1 = slight chance of dozing
//           &nbsp;|&nbsp; 2 = moderate chance of dozing &nbsp;|&nbsp; 3 = high
//           chance of dozing
//         </p>
//       </div>

//       {/* Questions */}
//       <div className="space-y-6">
//         {situations.map((situation, idx) => (
//           <div key={idx} className="border-b pb-4">
//             <p className="mb-2 font-medium">
//               {idx + 1}. {situation}
//             </p>
//             <RadioGroup
//               onValueChange={(value) => handleChange(`situation_${idx}`, value)}
//               className="flex space-x-6"
//             >
//               {[0, 1, 2, 3].map((val) => (
//                 <div key={val} className="flex items-center space-x-2">
//                   <RadioGroupItem
//                     value={val.toString()}
//                     id={`situation_${idx}_${val}`}
//                   />
//                   <Label htmlFor={`situation_${idx}_${val}`}>{val}</Label>
//                 </div>
//               ))}
//             </RadioGroup>
//           </div>
//         ))}
//       </div>

//       {/* Total Score */}
//       <div className="p-4 bg-gray-100 rounded-md">
//         <p className="font-semibold">Total Score: {totalScore}</p>
//         <p className="text-sm text-gray-600">
//           0–9 = Normal range, 10–24 = May indicate excessive sleepiness
//         </p>
//       </div>

//       {/* Signature + Date */}
//       <div className="flex justify-between mt-10 gap-6">
//         <div className="flex-1">
//           <Label className="text-sm">Patient Signature</Label>
//           <Input
//             type="text"
//             placeholder="Full Name"
//             value={signature}
//             onChange={(e) => setSignature(e.target.value)}
//             className="mt-1"
//           />
//         </div>
//         <div>
//           <Label className="text-sm">Date</Label>
//           <Input
//             type="date"
//             value={date}
//             onChange={(e) => setDate(e.target.value)}
//             className="mt-1"
//           />
//         </div>
//       </div>

//       {/* Submit */}
//       <div className="mt-8">
//         <Button type="button">Submit</Button>
//       </div>
//     </div>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { StandardFonts } from "pdf-lib";
import { toast } from "sonner";
import { createClient } from "@/utils/supabase/client";
import {
  appendAnswerPages,
  loadPdfTemplate,
} from "@/utils/forms/pdf";
import ConsentFormNavigation from "./consent-form-navigation";
import { useConsentDraft } from "@/hooks/use-consent-draft";

export default function EpworthScale() {
  const [form, setForm] = useConsentDraft<Record<string, string | number>>("sleep-epworth-pdf", {
    situation_1: "",
    situation_2: "",
    situation_3: "",
    situation_4: "",
    situation_5: "",
    situation_6: "",
    situation_7: "",
    situation_8: "",
    signature: "",
    date: "",
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const prefillSignOff = async () => {
      const supabase = createClient();
      const { data: auth } = await supabase.auth.getUser();
      const user = auth?.user;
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

    void prefillSignOff();
  }, [setForm]);

  const handleChange = (name: string, value: string | number) => {
    setForm({ ...form, [name]: value });
  };

  const situations = [
    "Sitting and reading",
    "Watching TV",
    "Sitting inactive in a public place (e.g., theater or meeting)",
    "As a passenger in a car for an hour without a break",
    "Lying down to rest in the afternoon when circumstances permit",
    "Sitting and talking to someone",
    "Sitting quietly after lunch without alcohol",
    "In a car, while stopped for a few minutes in traffic",
  ];

  const handleGeneratePdf = async () => {
    try {
      setLoading(true);

      const pdfDoc = await loadPdfTemplate("/document/SLEEP%20EPWORTH%20(1).pdf");
      const pages = pdfDoc.getPages();
      const firstPage = pages[0];
      const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
      const yPositions = [414, 356, 302, 247, 193, 137, 82, 24];
      const xPositions = [32, 58, 83, 108];

      situations.forEach((_, idx) => {
        const answer = form[`situation_${idx + 1}`];
        if (answer !== "") {
          const optionIndex = Number(answer);
          firstPage.drawText("X", {
            x: xPositions[optionIndex] ?? xPositions[0],
            y: yPositions[idx],
            size: 8,
            font,
          });
        }
      });

      await appendAnswerPages(pdfDoc, "Patient Sign-off", [
        { label: "Patient signature", value: String(form.signature || "") },
        { label: "Date", value: String(form.date || "") },
      ]);

      // Save and trigger download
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

      const fileName = `sleep_epworth_pdf-${id}.pdf`;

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
        .update({ sleep_epworth_pdf: publicUrl })
        .eq("id", id);

      if (updateError) throw updateError;

      const downloadUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = downloadUrl;
      a.download = "sleep_epworth_pdf_filled.pdf";
      a.click();
      window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
      toast.success("✅ Epworth Sleepiness Scale uploaded and downloaded:");
    } catch (error) {
      console.error("Epworth form submission failed:", error);
      toast.error(
        "An error occurred while generating or uploading the PDF. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white shadow border p-5 lg:p-8 rounded-md space-y-8 leading-relaxed">
      <ConsentFormNavigation title="Epworth Sleepiness Scale" />
      {/* Header with Logo & Contact */}
      <div className="text-center mb-6 w-full flex justify-center items-center">
        <Image src={"/naijasleep-logo.png"} alt="Center for Sleep and Wellness" height={200} width={200} />
      </div>

      {/* Title */}
      <div className="text-center">
        <h2 className="text-2xl font-bold underline">
          Epworth Sleepiness Scale
        </h2>
      </div>

      {/* Instructions */}
      <div className="text-sm text-gray-700 space-y-3">
        <p>
          <strong>
            How likely are you to doze off or fall asleep in the following
            situations, in contrast to just feeling tired?
          </strong>
          This refers to your usual way of life.
        </p>
        <p>
          Even if you have not done some of these things recently, try to work
          out how they would have affected you. It is important that you answer
          each question as best you can.
        </p>
        <p className="font-semibold">
          Use the following scale to choose the most appropriate number for each
          situation:
        </p>
        <p className="italic">
          0 = would never doze &nbsp;|&nbsp; 1 = slight chance of dozing
          &nbsp;|&nbsp; 2 = moderate chance of dozing &nbsp;|&nbsp; 3 = high
          chance of dozing
        </p>
      </div>

      {/* Questions */}
      <div className="space-y-6">
        {situations.map((situation, idx) => (
          <div key={idx} className="border-b pb-4">
            <p className="mb-2 font-medium">
              {idx + 1}. {situation}
            </p>
            <RadioGroup
              value={form[`situation_${idx + 1}`]?.toString()}
              onValueChange={(value) =>
                handleChange(`situation_${idx + 1}`, parseInt(value, 10))
              }
              className="flex space-x-6"
            >
              {[0, 1, 2, 3].map((val) => (
                <div key={val} className="flex items-center space-x-2">
                  <RadioGroupItem
                    value={val.toString()}
                    id={`situation_${idx + 1}_${val}`}
                  />
                  <Label htmlFor={`situation_${idx + 1}_${val}`}>{val}</Label>
                </div>
              ))}
            </RadioGroup>
          </div>
        ))}
      </div>

      {/* Signature + Date */}
      <div className="flex justify-between mt-10 gap-6">
        <div className="flex-1">
          <Label className="text-sm">Patient Signature</Label>
          <Input
            type="text"
            name="signature"
            placeholder="Full Name"
            value={form.signature}
            onChange={(e) => handleChange("signature", e.target.value)}
            className="mt-1"
          />
        </div>
        <div>
          <Label className="text-sm">Date</Label>
          <Input
            type="date"
            name="date"
            value={form.date}
            onChange={(e) => handleChange("date", e.target.value)}
            className="mt-1"
          />
        </div>
      </div>

      {/* Submit */}
      <div className="mt-8">
        <Button
          type="button"
          onClick={handleGeneratePdf}
          disabled={loading}
          className="bg-emerald-600 text-white hover:bg-emerald-700 cursor-pointer disabled:bg-emerald-400"
        >
          {loading ? "Submitting..." : "Submit"}
        </Button>
      </div>
    </div>
  );
}
