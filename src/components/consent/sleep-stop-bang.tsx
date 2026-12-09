// "use client";

// import { useState } from "react";
// import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
// import { Label } from "@/components/ui/label";
// import { Input } from "@/components/ui/input";
// import { Button } from "@/components/ui/button";

// const questions = [
//   {
//     id: "snore",
//     text: "Do you SNORE loudly (louder than talking or loud enough to be heard through closed doors)?",
//   },
//   {
//     id: "tired",
//     text: "Do you often feel TIRED, fatigued, or sleepy during daytime?",
//   },
//   {
//     id: "observed",
//     text: "Has anyone OBSERVED you stop breathing during your sleep?",
//   },
//   {
//     id: "pressure",
//     text: "Do you have or are you being treated for high blood PRESSURE?",
//   },
//   { id: "bmi", text: "BMI more than 35 kg/m²?" },
//   { id: "age", text: "AGE over 50 years old?" },
//   { id: "neck", text: "NECK circumference > 16 inches (40cm)?" },
//   { id: "gender", text: "GENDER - Male?" },
// ];

// export default function StopBangForm() {
//   const [answers, setAnswers] = useState<{ [key: string]: string }>({});
//   const [score, setScore] = useState<number | null>(null);

//   const handleAnswer = (id: string, value: string) => {
//     setAnswers((prev) => ({ ...prev, [id]: value }));
//   };

//   const calculateScore = () => {
//     const yesCount = Object.values(answers).filter(
//       (ans) => ans === "Yes"
//     ).length;
//     setScore(yesCount);
//   };

//   const riskLevel = () => {
//     if (score === null) return "";
//     if (score >= 5) return "High Risk (5–8)";
//     if (score >= 3) return "Intermediate Risk (3–4)";
//     return "Low Risk (0–2)";
//   };

//   return (
//     <div className="max-w-3xl mx-auto bg-white shadow border p-5 lg:p-8 rounded-md space-y-8 leading-relaxed">
//       {/* Letterhead */}
//       <div className="text-center mb-6">
//         {/* Replace with <Image src="/logo.png" ... /> if you have a logo */}
//         <h1 className="font-bold text-lg">
//           Center for Sleep and Wellness
//         </h1>
//         <p>7737 Southwest Freeway, Suite 965 | Houston, TX 77074</p>
//         <p>Office: 281.667.9289 | Fax: 281.783.2832</p>
//         <p>Website: www.Center for Sleep and Wellness.com | Email: admin@Center for Sleep and Wellness.com</p>
//       </div>

//       {/* Title */}
//       <div className="text-center">
//         <h2 className="text-2xl font-bold underline">
//           STOP-BANG Questionnaire
//         </h2>
//         <p className="text-sm text-gray-600 mt-2">
//           Please answer the following questions to help assess your risk for
//           Obstructive Sleep Apnea (OSA).
//         </p>
//       </div>

//       {/* Patient Info */}
//       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//         <Input placeholder="First Name" />
//         <Input placeholder="Middle Name / MI" />
//         <Input placeholder="Last Name" />
//         <Input type="date" placeholder="Date of Birth" />
//       </div>

//       {/* Questions */}
//       <div className="space-y-6">
//         {questions.map((q, idx) => (
//           <div key={q.id} className="border-b pb-4">
//             <p className="mb-2 font-medium">
//               {idx + 1}. {q.text}
//             </p>
//             <RadioGroup
//               onValueChange={(val) => handleAnswer(q.id, val)}
//               value={answers[q.id] || ""}
//               className="flex space-x-6"
//             >
//               <div className="flex items-center space-x-2">
//                 <RadioGroupItem value="Yes" id={`${q.id}-yes`} />
//                 <Label htmlFor={`${q.id}-yes`}>Yes</Label>
//               </div>
//               <div className="flex items-center space-x-2">
//                 <RadioGroupItem value="No" id={`${q.id}-no`} />
//                 <Label htmlFor={`${q.id}-no`}>No</Label>
//               </div>
//             </RadioGroup>
//           </div>
//         ))}
//       </div>

//       {/* Score Box */}
//       <div className="p-4 bg-gray-100 rounded-md">
//         <Button onClick={calculateScore} className="mt-3">
//           Calculate Score
//         </Button>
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
import { PDFDocument, rgb, StandardFonts } from "pdf-lib";
import { createClient } from "@/utils/supabase/client";
import { toast } from "sonner";

const questions = [
  {
    id: "snore",
    text: "Do you SNORE loudly (louder than talking or loud enough to be heard through closed doors)?",
  },
  {
    id: "tired",
    text: "Do you often feel TIRED, fatigued, or sleepy during daytime?",
  },
  {
    id: "observed",
    text: "Has anyone OBSERVED you stop breathing during your sleep?",
  },
  {
    id: "pressure",
    text: "Do you have or are you being treated for high blood PRESSURE?",
  },
  { id: "bmi", text: "BMI more than 35 kg/m²?" },
  { id: "age", text: "AGE over 50 years old?" },
  { id: "neck", text: "NECK circumference > 16 inches (40cm)?" },
  { id: "gender", text: "GENDER - Male?" },
];

export default function StopBangForm() {
  const [answers, setAnswers] = useState<{ [key: string]: string }>({});
  const [score, setScore] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  const [patientInfo, setPatientInfo] = useState({
    firstName: "",
    middleName: "",
    lastName: "",
    dob: "",
  });

  const handleAnswer = (id: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [id]: value }));
  };

  const handlePatientInfo = (field: string, value: string) => {
    setPatientInfo((prev) => ({ ...prev, [field]: value }));
  };

  const calculateScore = () => {
    const yesCount = Object.values(answers).filter(
      (ans) => ans === "Yes"
    ).length;
    setScore(yesCount);
  };

  const riskLevel = () => {
    if (score === null) return "";
    if (score >= 5) return "High Risk (5–8)";
    if (score >= 3) return "Intermediate Risk (3–4)";
    return "Low Risk (0–2)";
  };

  const generatePdf = async () => {
    setLoading(true);
    try {
      const existingPdfBytes = await fetch("/document/sleep-bang.pdf").then(
        (res) => res.arrayBuffer()
      );

      const pdfDoc = await PDFDocument.load(existingPdfBytes);
      const pages = pdfDoc.getPages();
      const firstPage = pages[0];
      const { height } = firstPage.getSize();
      const font = await pdfDoc.embedFont(StandardFonts.Helvetica);

      // Y positions for questions (rough estimate, tweak as needed)
      const yPositions = [
        height - 240, // Q1
        height - 290, // Q2
        height - 320, // Q3
        height - 355, // Q4
        height - 410, // Q5
        height - 450, // Q6
        height - 490, // Q7
        height - 520, // Q8
      ];

      questions.forEach((q, idx) => {
        const ans = answers[q.id] || "";
        if (ans) {
          firstPage.drawText(ans, {
            x: 180,
            y: yPositions[idx],
            size: 12,
            font,
            color: rgb(1, 0, 1),
          });
        }
      });

      // Patient info
      if (patientInfo.firstName)
        firstPage.drawText(patientInfo.firstName, {
          x: 60,
          y: height - 175,
          size: 12,
          font,
          color: rgb(1, 0, 1),
        });
      if (patientInfo.middleName)
        firstPage.drawText(patientInfo.middleName, {
          x: 180,
          y: height - 175,
          size: 12,
          font,
          color: rgb(1, 0, 1),
        });
      if (patientInfo.lastName)
        firstPage.drawText(patientInfo.lastName, {
          x: 300,
          y: height - 175,
          size: 12,
          font,
          color: rgb(1, 0, 1),
        });
      if (patientInfo.dob)
        firstPage.drawText(patientInfo.dob, {
          x: 460,
          y: height - 175,
          size: 12,
          font,
          color: rgb(1, 0, 1),
        });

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

      const fileName = `sleep-stop-bang-${id}.pdf`;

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
        .update({ sleep_bang_pdf: publicUrl })
        .eq("id", id);

      if (updateError) throw updateError;

      // ✅ Download PDF to user’s device
      const downloadUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = downloadUrl;
      a.download = "Sleep-stop-bang-filled.pdf";
      a.click();
      URL.revokeObjectURL(downloadUrl);
      toast.success("✅STOP-BANG Questionnaire Completed");
    } catch (error) {
      console.error("Error generating or uploading PDF:", error);
      toast.error(
        "An error occurred while generating or uploading the PDF. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white shadow border p-5 lg:p-8 rounded-md space-y-8 leading-relaxed">
      {/* Letterhead */}
      <div className="text-center mb-6">
        <h1 className="font-bold text-lg">
          Center for Sleep and Wellness
        </h1>
        <p>7737 Southwest Freeway, Suite 965 | Houston, TX 77074</p>
        <p>Office: 281.667.9289 | Fax: 281.783.2832</p>
        <p>Website: www.Center for Sleep and Wellness.com | Email: admin@Center for Sleep and Wellness.com</p>
      </div>

      {/* Title */}
      <div className="text-center">
        <h2 className="text-2xl font-bold underline">
          STOP-BANG Questionnaire
        </h2>
        <p className="text-sm text-gray-600 mt-2">
          Please answer the following questions to help assess your risk for
          Obstructive Sleep Apnea (OSA).
        </p>
      </div>

      {/* Patient Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* First Name */}
        <div className="flex flex-col">
          <Label className="mb-1 text-sm font-medium text-gray-700">
            First Name
          </Label>
          <Input
            placeholder="Enter first name"
            value={patientInfo.firstName}
            className="border-0 border-b-2 border-b-gray-600 rounded-none px-0 py-2 focus:border-blue-500 focus:ring-0"
            onChange={(e) => handlePatientInfo("firstName", e.target.value)}
          />
        </div>

        {/* Middle Name */}
        <div className="flex flex-col">
          <Label className="mb-1 text-sm font-medium text-gray-700">
            Middle Name / MI
          </Label>
          <Input
            placeholder="Enter middle name"
            value={patientInfo.middleName}
            className="border-0 border-b-2 border-b-gray-600 rounded-none px-0 py-2 focus:border-blue-500 focus:ring-0"
            onChange={(e) => handlePatientInfo("middleName", e.target.value)}
          />
        </div>

        {/* Last Name */}
        <div className="flex flex-col">
          <Label className="mb-1 text-sm font-medium text-gray-700">
            Last Name
          </Label>
          <Input
            placeholder="Enter last name"
            value={patientInfo.lastName}
            className="border-0 border-b-2 border-b-gray-600 rounded-none px-0 py-2 focus:border-blue-500 focus:ring-0"
            onChange={(e) => handlePatientInfo("lastName", e.target.value)}
          />
        </div>

        {/* Date of Birth */}
        <div className="flex flex-col">
          <Label className="mb-1 text-sm font-medium text-gray-700">
            Date of Birth
          </Label>
          <Input
            type="date"
            value={patientInfo.dob}
            className="border-0 border-b-2  border-b-gray-600 rounded-none px-0 py-2 text-gray-600 focus:border-blue-500 focus:ring-0"
            onChange={(e) => handlePatientInfo("dob", e.target.value)}
          />
        </div>
      </div>

      {/* Questions */}
      <div className="space-y-6">
        {questions.map((q, idx) => (
          <div key={q.id} className="border-b pb-4">
            <p className="mb-2 font-medium">
              {idx + 1}. {q.text}
            </p>
            <RadioGroup
              onValueChange={(val) => handleAnswer(q.id, val)}
              value={answers[q.id] || ""}
              className="flex space-x-6"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="Yes" id={`${q.id}-yes`} />
                <Label htmlFor={`${q.id}-yes`}>Yes</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="No" id={`${q.id}-no`} />
                <Label htmlFor={`${q.id}-no`}>No</Label>
              </div>
            </RadioGroup>
          </div>
        ))}
      </div>

      {/* Score + Generate */}
      <div className="p-4 bg-gray-100 rounded-md space-x-4 flex">
        <Button
          onClick={generatePdf}
          disabled={loading}
          className="bg-emerald-600 text-white hover:bg-emerald-700 cursor-pointer disabled:bg-emerald-400"
        >
          {loading ? "Submitting..." : "Submit"}
        </Button>
      </div>
    </div>
  );
}

