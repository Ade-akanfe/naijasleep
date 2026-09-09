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

import { useState } from "react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { PDFDocument, rgb, StandardFonts } from "pdf-lib";
import { toast } from "sonner";
import { createClient } from "@/utils/supabase/client";

export default function EpworthScale() {
  const [form, setForm] = useState<Record<string, string | number>>({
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

      // Load template from /public/document/
      const existingPdfBytes = await fetch("/document/sleep_epworth.pdf").then(
        (res) => res.arrayBuffer()
      );

      const pdfDoc = await PDFDocument.load(existingPdfBytes);
      const pages = pdfDoc.getPages();
      const firstPage = pages[0];
      const secondPage = pages[1];
      const { height } = firstPage.getSize();

      const font = await pdfDoc.embedFont(StandardFonts.Helvetica);

      // Approximate Y positions for each question (adjust as needed)
      const yPositions = [
        height - 460, // Q1
        height - 520, // Q2
        height - 570, // Q3
        height - 625, // Q4
        height - 680, // Q5
        height - 735, // Q6
        height - 790, // Q7
        height - 890, // Q8
      ];

      // Write each answer
      situations.forEach((_, idx) => {
        const answer = form[`situation_${idx + 1}`];
        if (answer !== "") {
          firstPage.drawText(`Answer: ${answer.toString()}`, {
            x: 200, // Right margin
            y: yPositions[idx],
            size: 12,
            font,
            color: rgb(1, 0, 1),
          });
        }
      });

      if (form[`situation_8`]) {
        console.log(form.situation_8);
        console.log(form[`situation_8`]);
        secondPage.drawText(`Answer: ${form.situation_8.toString()}`, {
          x: 200,
          y: 770,
          size: 12,
          font,
          color: rgb(1, 0, 1),
        });
      }

      // Add signature + date
      if (form.signature) {
        secondPage.drawText(`Signature: ${form.signature}`, {
          x: 50,
          y: 600,
          size: 12,
          font,
          color: rgb(1, 0, 1),
        });
      }
      if (form.date) {
        secondPage.drawText(`Date: ${form.date}`, {
          x: 400,
          y: 600,
          size: 12,
          font,
          color: rgb(1, 0, 1),
        });
      }

      // Save and trigger download
      const pdfBytes = await pdfDoc.save();
      const blob = new Blob([pdfBytes as unknown as ArrayBuffer], {
        type: "application/pdf",
      });

      // upload to supabase

      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      // ✅ Upload to Supabase storage
      const id = user?.id;

      const fileName = `sleep_epworth_pdf-${id}.pdf`;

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
        .update({ sleep_epworth_pdf: publicUrl })
        .eq("id", id);

      if (updateError) throw updateError;

      // ✅ Download PDF to user’s device
      const downloadUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = downloadUrl;
      a.download = "sleep_epworth_pdf_filled.pdf";
      a.click();
      URL.revokeObjectURL(downloadUrl);
      toast.success("✅ Epworth Sleepiness Scale uploaded and downloaded:");
    } catch (error) {
      toast.error(
        "An error occurred while generating or uploading the PDF. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white shadow border p-5 lg:p-8 rounded-md space-y-8 leading-relaxed">
      {/* Header with Logo & Contact */}
      <div className="text-center mb-6 w-full flex justify-center items-center">
        <Image src={"/images/logo.jpg"} alt="" height={200} width={200} />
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
