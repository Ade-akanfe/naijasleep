"use client";

import { useState } from "react";
import jsPDF from "jspdf";
import { PDFDocument, StandardFonts } from "pdf-lib";
import { RadioGroup } from "@radix-ui/react-radio-group";
import { RadioGroupItem } from "../ui/radio-group";
import Image from "next/image";
import { createClient } from "@/utils/supabase/client";
import { toast } from "sonner";
import { drawPdfField, loadPdfTemplate } from "@/utils/forms/pdf";

const ArrVal = [
  "Sitting and Reading",
  "Watching Television",
  "Sitting inactive in a public",
  "While a passenger in a car without a break",
  "Laying down to rest in afternoon",
  "Sitting and talking to someone",
  "Sitting quietly after a lunch without alcohol",
  "In a car while stopped in traffic for a few minutes",
];

interface FormData {
  [key: string]: string;
}

export default function SleepHistoryForm() {
  const [form, setForm] = useState<FormData>({});
  const [loading, setLoading] = useState(false);

  const handleChange = (name: string, value: string) => {
    setForm({ ...form, [name]: value });
  };

  const handleDownloadPDF = async () => {
    try {
      setLoading(true);

      const doc = new jsPDF("p", "pt", "a4");
      let y = 40;

      // ✅ Helper to wrap text safely
      const addLine = (text: string) => {
        const maxWidth = 500; // safe margin for A4
        const lines = doc.splitTextToSize(text, maxWidth);

        lines.forEach((line: string) => {
          doc.text(line, 40, y);
          y += 20;
          if (y > 780) {
            doc.addPage();
            y = 40;
          }
        });
      };

      // Title
      doc.setFontSize(14);
      addLine("SLEEP HISTORY QUESTIONNAIRE");
      doc.setFontSize(11);

      // Patient Info
      addLine(`First Name: ${form.firstName || ""}`);
      addLine(`Middle Name / MI: ${form.middleName || ""}`);
      addLine(`Last Name: ${form.lastName || ""}`);
      addLine(`DOB: ${form.dob || ""}`);
      addLine(`MRN: ${form.mrn || ""}`);

      // Questions (same as before)
      addLine(`1. Do you snore?: ${form.snore || ""}`);
      addLine(`   a. Loud: ${form.snoreLoud || ""}`);
      addLine(`   b. Worsening: ${form.snoreWorsening || ""}`);
      addLine(`   c. Position: ${form.snorePosition || ""}`);
      addLine(`   d. Is it worse on your back?: ${form.snoreBackWorse || ""}`);
      addLine(
        `   e. Do you snore if you fall asleep in a chair? ${form.snoreChair || ""}`
      );
      addLine(
        `   f. Does your snoring disturb others?: ${form.snoreDisturb || ""}, Who: ${form.snoreDisturbWho || ""}`
      );
      addLine(
        `   g. Has anyone ever noticed if you stop breathing while you sleep? ${form.snoreApnea || ""}`
      );

      addLine(
        `2. Check if you suffer from the following: - Dry mouth: ${form.dryMouth || ""}, Headaches: ${form.headaches || ""}`
      );
      addLine(
        `3. Do you feel sleepy in the daytime? ${form.daytimeSleepy || ""}`
      );
      addLine(`   a. Days per week: ${form.sleepyDaysPerWeek || ""}`);
      addLine(`   b. When did it start: ${form.sleepyStart || ""}`);
      addLine(`   c. Is it worsening?: ${form.sleepyWorsening || ""}`);

      // Epworth Sleepiness Scale
      addLine("4. How likely are you to fall asleep?:");
      for (let i = 0; i < 8; i++) {
        addLine(`   ${ArrVal[i]}: ${form[`sleepiness_${i}`] || ""}`);
      }
      addLine(
        `   Have you ever had a close call or accident while driving because of sleepiness? ${form.sleepiness_closeCall || ""}`
      );
      addLine(
        `   Do you suffer from memory problems? ${form.sleepiness_memoryProblems || ""}`
      );
      addLine(
        `   Do you take daytime naps? ${form.sleepiness_naps || ""}, How many per week? ${form.sleepiness_naps_per_week || ""}`
      );
      addLine(
        `   How long do they last? ${form.sleepiness_naps_per_week_duration || ""}, Refreshing: ${form.sleepiness_nap_per_week_refreshing || ""}`
      );
      addLine(`   Severity (1-10): ${form.sleepiness_severity || ""}`);

      addLine(
        `5. Do you ever experience restlessness or discomfort in your legs? ${form.restlessLegs || ""}`
      );
      addLine(`   When: ${form.restlessLegsWhen || ""}`);
      addLine(
        `   What do you do to relieve it?: ${form.restlessLegsRelief || ""}`
      );
      addLine(
        `   How often does it occur?: ${form.restlessLegsFrequency || ""}`
      );
      addLine(
        `   Does it interfere with sleep? ${form.restlessLegsSleepInterference || ""}`
      );
      addLine(
        `   Do you move or kick your legs while sleeping? ${form.kickLegs || ""}`
      );

      addLine(
        `6. Have you ever felt a sudden loss of strength (arms or legs) in response to some emotional experience? ${form.lossOfStrength || ""}`
      );
      addLine(
        `7. Have you ever felt paralyzed when you first wake up or when you are falling asleep? ${form.sleepParalysis || ""}`
      );
      addLine(
        `8. Do you ever dream while you are falling asleep or during naps? ${form.dreamWhileFalling || ""}`
      );
      addLine(
        `9. Do you ever walk or talk in your sleep? ${form.sleepwalkTalk || ""}`
      );
      addLine(`   When: ${form.sleepwalkTalkWhen || ""}`);
      addLine(
        `   How often does it occur: ${form.sleepwalkTalkFrequency || ""}`
      );
      addLine(
        `   Does it interfere with sleep: ${form.sleepwalkTalkInterfere || ""}`
      );
      addLine(
        `10. Do you accidentally urinate while you are sleeping? ${form.bedwetting || ""}`
      );
      addLine(`   When: ${form.bedwettingWhen || ""}`);
      addLine(`11. Do you have nightmares? ${form.nightmares || ""}`);
      addLine(`   When: ${form.nightmaresWhen || ""}`);
      addLine(
        `   What do you do to relieve it?: ${form.nightmaresRelief || ""}`
      );
      addLine(`   How often does it occur?: ${form.nightmaresFrequency || ""}`);
      addLine(
        `   Does it interfere with sleep: ${form.nightmaresInterfere || ""}`
      );

      addLine(`12. Tell us about your sleep schedule:`);
      addLine(`   Weekday Bedtime: ${form.weekdayBedtime || ""}`);
      addLine(`   Weekend Bedtime: ${form.weekendBedtime || ""}`);
      addLine(`   Weekday Wakeup: ${form.weekdayWakeup || ""}`);
      addLine(`   Weekend Wakeup: ${form.weekendWakeup || ""}`);
      addLine(
        `   How long does it take you to fall asleep? (minutes): ${form.sleepLatencyMinutes || ""}`
      );
      addLine(
        `   Do you wake in the middle of the night?: ${form.wakeAtNight || ""}, How many times per night? ${form.wakeTimesPerNight || ""}`
      );
      addLine(
        `   Do you fall asleep again easily? ${form.fallBackAsleep || ""}`
      );

      addLine(`13. Tell us about your sleep schedule`);
      addLine(`   What are your work hours?: ${form.workHours || ""}`);
      addLine(
        `   If you don't work, how do you occupy your day?: ${form.occupyDay || ""}`
      );
      addLine(
        `   What do you do in the evenings?: ${form.eveningActivities || ""}`
      );
      addLine(
        `   Do you work shifts (night/rotating)?: ${form.shiftWork || ""}`
      );

      addLine(
        `14. Do you have any family members with sleep apnea or other sleeping disorder? ${form.familySleepProblems || ""}`
      );
      addLine(
        `   If so, list whom and what type of disorder: ${form.familySleepProblemsType || ""}`
      );

      y += 20;
      addLine(`Patient Signature: ${form.signature || ""}`);
      addLine(`Date: ${form.date || ""}`);

      const pdfDoc = await loadPdfTemplate(
        "/document/SLEEP%20HISTORY%20QUESTIONNAIRE.pdf"
      );
      const templatePages = pdfDoc.getPages();
      const firstPage = templatePages[0];
      if (!firstPage) throw new Error("Sleep history template is incomplete.");

      const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
      drawPdfField(firstPage, form.firstName, 30, 650, 115, font);
      drawPdfField(firstPage, form.middleName, 165, 650, 115, font);
      drawPdfField(firstPage, form.lastName, 303, 650, 115, font);
      drawPdfField(firstPage, form.dob, 440, 650, 110, font);
      if (templatePages.length === 3) pdfDoc.removePage(2);

      const summaryPdf = await PDFDocument.load(doc.output("arraybuffer"));
      const summaryPages = await pdfDoc.copyPages(
        summaryPdf,
        summaryPdf.getPageIndices()
      );
      summaryPages.forEach((page) => pdfDoc.addPage(page));

      const pdfBytes = await pdfDoc.save();
      const pdfBlob = new Blob([new Uint8Array(pdfBytes).buffer], {
        type: "application/pdf",
      });

      // ✅ Create Supabase client
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      const id = user?.id;
      if (!id) throw new Error("You must be signed in to submit this form.");

      const fileName = `sleep_history_questionnaire_pdf-${id}.pdf`;

      // ✅ Upload to Supabase
      const { error: uploadError } = await supabase.storage
        .from("user")
        .upload(fileName, pdfBlob, {
          cacheControl: "3600",
          upsert: true,
          contentType: "application/pdf",
        });

      if (uploadError) throw uploadError;

      // ✅ Get public URL
      const { data: publicData } = supabase.storage
        .from("user")
        .getPublicUrl(fileName);

      const publicUrl = publicData.publicUrl;

      // ✅ Update profile record
      const { error: updateError } = await supabase
        .from("profiles")
        .update({ sleep_history_questionnaire_pdf: publicUrl })
        .eq("id", id);

      if (updateError) throw updateError;

      // ✅ Download PDF
      const downloadUrl = URL.createObjectURL(pdfBlob);
      const a = document.createElement("a");
      a.href = downloadUrl;
      a.download = "Sleep-History-Questionnaire.pdf";
      a.click();
      window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);

      toast.success(
        "✅ Sleep History Questionnaire saved & uploaded successfully!"
      );
    } catch (err) {
      console.error("PDF generation failed", err);
      toast.error("PDF generation failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-white shadow border p-5 lg:p-8 rounded-md space-y-8">
      {/* Header */}
      <div className="text-center flex flex-row-reverse justify-center items-center gap-4">
        <Image src={"/images/logo.jpg"} alt="" height={200} width={200} />
        <h1 className="text-2xl font-bold underline">
          SLEEP HISTORY QUESTIONNAIRE
        </h1>
      </div>

      {/* Patient Info */}
      {/* Patient Info */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-5 text-sm">
        {/* First Name */}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">
            First Name
          </label>
          <input
            type="text"
            onChange={(e) => handleChange("firstName", e.target.value)}
            className="border-b-2 border-black focus:outline-none active:outline-none p-1"
          />
        </div>

        {/* Middle Name / MI */}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">
            Middle Name / MI
          </label>
          <input
            type="text"
            onChange={(e) => handleChange("middleName", e.target.value)}
            className="border-b-2 border-black focus:outline-none active:outline-none p-1"
          />
        </div>

        {/* Last Name */}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">
            Last Name
          </label>
          <input
            type="text"
            onChange={(e) => handleChange("lastName", e.target.value)}
            className="border-b-2 border-black focus:outline-none active:outline-none p-1"
          />
        </div>

        {/* DOB */}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">
            Date of Birth
          </label>
          <input
            type="date"
            onChange={(e) => handleChange("dob", e.target.value)}
            className="border-b-2 border-black focus:outline-none active:outline-none p-1 text-sm"
          />
        </div>

        {/* MRN */}
        <div className="flex flex-col col-span-2 md:col-span-1">
          <label className="text-sm font-medium text-gray-700 mb-1">MRN</label>
          <input
            type="text"
            onChange={(e) => handleChange("mrn", e.target.value)}
            className="border-b-2 border-black focus:outline-none active:outline-none p-1"
          />
        </div>
      </div>

      {/* Example Question 1 */}
      <div>
        <p className="font-semibold">1. Do you snore? (if yes, answer a-h.)</p>
        <div className="flex space-x-4 mt-2">
          <label>
            <input
              type="radio"
              name="snore"
              value="Yes"
              onChange={(e) => handleChange("snore", e.target.value)}
            />{" "}
            Yes
          </label>
          <label>
            <input
              type="radio"
              name="snore"
              value="No"
              onChange={(e) => handleChange("snore", e.target.value)}
            />{" "}
            No
          </label>
        </div>
      </div>

      {/* Example Snore follow-up (a) */}
      <div className="pl-6 flex flex-wrap gap-5">
        {/* a */}
        <div>
          <p>a. Is your snoring loud?</p>
          <div className="flex space-x-4">
            <label>
              <input
                type="radio"
                name="snoreLoud"
                value="Yes"
                onChange={(e) => handleChange("snoreLoud", e.target.value)}
              />{" "}
              Yes
            </label>
            <label>
              <input
                type="radio"
                name="snoreLoud"
                value="No"
                onChange={(e) => handleChange("snoreLoud", e.target.value)}
              />{" "}
              No
            </label>
          </div>
        </div>

        {/* b */}
        <div>
          <p>b. Is it worsening?</p>
          <div className="flex space-x-4">
            <label>
              <input
                type="radio"
                name="snoreWorsening"
                value="Yes"
                onChange={(e) => handleChange("snoreWorsening", e.target.value)}
              />{" "}
              Yes
            </label>
            <label>
              <input
                type="radio"
                name="snoreWorsening"
                value="No"
                onChange={(e) => handleChange("snoreWorsening", e.target.value)}
              />{" "}
              No
            </label>
          </div>
        </div>

        {/* c */}
        <div>
          <p>c. In which position do you snore?</p>
          <div className="flex space-x-4">
            <label>
              <input
                type="radio"
                name="snorePosition"
                value="Back only"
                onChange={(e) => handleChange("snorePosition", e.target.value)}
              />{" "}
              Back only
            </label>
            <label>
              <input
                type="radio"
                name="snorePosition"
                value="All positions"
                onChange={(e) => handleChange("snorePosition", e.target.value)}
              />{" "}
              All positions
            </label>
          </div>
        </div>

        {/* d */}
        <div>
          <p>d. Is it worse on your back?</p>
          <div className="flex space-x-4">
            <label>
              <input
                type="radio"
                name="snoreBackWorse"
                value="Yes"
                onChange={(e) => handleChange("snoreBackWorse", e.target.value)}
              />{" "}
              Yes
            </label>
            <label>
              <input
                type="radio"
                name="snoreBackWorse"
                value="No"
                onChange={(e) => handleChange("snoreBackWorse", e.target.value)}
              />{" "}
              No
            </label>
          </div>
        </div>

        {/* e */}
        <div>
          <p>e. Do you snore if you fall asleep in a chair?</p>
          <div className="flex space-x-4">
            <label>
              <input
                type="radio"
                name="snoreChair"
                value="Yes"
                onChange={(e) => handleChange("snoreChair", e.target.value)}
              />{" "}
              Yes
            </label>
            <label>
              <input
                type="radio"
                name="snoreChair"
                value="No"
                onChange={(e) => handleChange("snoreChair", e.target.value)}
              />{" "}
              No
            </label>
          </div>
        </div>

        {/* f */}
        <div>
          <p>f. Does your snoring disturb others?</p>
          <div className="flex space-x-4 mb-2">
            <label>
              <input
                type="radio"
                name="snoreDisturb"
                value="Yes"
                onChange={(e) => handleChange("snoreDisturb", e.target.value)}
              />{" "}
              Yes
            </label>
            <label>
              <input
                type="radio"
                name="snoreDisturb"
                value="No"
                onChange={(e) => handleChange("snoreDisturb", e.target.value)}
              />{" "}
              No
            </label>
          </div>
          <input
            type="text"
            placeholder="Who?"
            className="border-b-2 border-black focus:outline-none active:outline-none p-1 w-48"
            onChange={(e) => handleChange("snoreDisturbWho", e.target.value)}
          />
        </div>

        {/* g */}
        <div>
          <p>
            g. Has anyone ever noticed if you stop breathing while you sleep?
          </p>
          <div className="flex space-x-4">
            <label>
              <input
                type="radio"
                name="snoreApnea"
                value="Yes"
                onChange={(e) => handleChange("snoreApnea", e.target.value)}
              />{" "}
              Yes
            </label>
            <label>
              <input
                type="radio"
                name="snoreApnea"
                value="No"
                onChange={(e) => handleChange("snoreApnea", e.target.value)}
              />{" "}
              No
            </label>
          </div>
        </div>
      </div>

      {/* Example question 2 */}

      <div className="mt-6">
        <p className="font-semibold">
          2. Check if you suffer from the following:
        </p>
        <div className="pl-6 grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              name="symptoms"
              value="Dry mouth"
              onChange={(e) =>
                handleChange("dryMouth", e.target.checked ? "Yes" : "No")
              }
            />
            <span>Dry mouth</span>
          </label>
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              name="symptoms"
              value="Headaches"
              onChange={(e) =>
                handleChange("headaches", e.target.checked ? "Yes" : "No")
              }
            />
            <span>Headaches</span>
          </label>
        </div>
      </div>

      {/* Example question 3 */}
      <div className="mt-6">
        <p className="font-semibold">
          3. Do you feel sleepy in the daytime? (if yes, answer the following)
        </p>
        <div className="flex space-x-4 mt-2 pl-5">
          <label>
            <input
              type="radio"
              name="daytimeSleepy"
              value="Yes"
              onChange={(e) => handleChange("daytimeSleepy", e.target.value)}
            />{" "}
            Yes
          </label>
          <label>
            <input
              type="radio"
              name="daytimeSleepy"
              value="No"
              onChange={(e) => handleChange("daytimeSleepy", e.target.value)}
            />{" "}
            No
          </label>
        </div>

        {/* follow-up a–c */}
        <div className="pl-6 mt-4 space-y-4 flex gap-8 flex-wrap">
          {/* a */}
          <div>
            <p>a. How many days per week?</p>
            <input
              type="number"
              min={0}
              max={7}
              className="border-b-2 border-black focus:outline-none active:outline-none p-1 w-32"
              onChange={(e) =>
                handleChange("sleepyDaysPerWeek", e.target.value)
              }
            />
          </div>

          {/* b */}
          <div>
            <p>b. When did it start?</p>
            <input
              type="text"
              placeholder="e.g. 6 months ago"
              className="border-b-2 border-black focus:outline-none active:outline-none p-1  w-64"
              onChange={(e) => handleChange("sleepyStart", e.target.value)}
            />
          </div>

          {/* c */}
          <div>
            <p>c. Is it worsening?</p>
            <div className="flex space-x-4">
              <label>
                <input
                  type="radio"
                  name="sleepyWorsening"
                  value="Yes"
                  onChange={(e) =>
                    handleChange("sleepyWorsening", e.target.value)
                  }
                />{" "}
                Yes
              </label>
              <label>
                <input
                  type="radio"
                  name="sleepyWorsening"
                  value="No"
                  onChange={(e) =>
                    handleChange("sleepyWorsening", e.target.value)
                  }
                />{" "}
                No
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Example Question 4 (Epworth Sleepiness Scale) */}
      <div>
        <p className="font-semibold">4. How likely are you to fall asleep?</p>
        <p className="text-sm text-gray-600">
          Please use the following scale: 0 - Would never doze, 1 - Slight
          chance, 2 - Moderate chance, 3 - High chance
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-2">
          {[
            "Sitting and Reading",
            "Watching Television",
            "Sitting inactive in a public",
            `While a passenger in a car without a break`,
            "Laying down to rest in afternoon",
            "Sitting and talking to someone",
            "Sitting quietly after a lunch without alcohol",
            "In a car while stopped in traffic for a few minutes",
          ].map((s, i) => (
            <div key={i}>
              <label className="text-sm block">{s}</label>
              <input
                type="number"
                min={0}
                max={3}
                className="border-b-2 border-black  active:outline-none focus:outline-none w-20 p-1"
                onChange={(e) =>
                  handleChange(`sleepiness_${i}`, e.target.value)
                }
              />
            </div>
          ))}
        </div>
        <div className="flex flex-1 gap-11 w-[100%] my-5 ">
          <div className="w-full">
            Have you ever had a close call or accident while driving because of
            sleepiness?
            <RadioGroup
              className="flex justify-start items-center gap-1"
              onValueChange={(value) =>
                handleChange("sleepiness_closeCall", value)
              }
            >
              <RadioGroupItem value="Yes" className="mr-1" />
              Yes
              <RadioGroupItem value="No" className="ml-2 mr-1" />
              No
            </RadioGroup>
          </div>
          <div className="w-full">
            b. Do you suffer from memory problems?
            <RadioGroup
              className="flex justify-start items-center gap-1"
              onValueChange={(value) =>
                handleChange("sleepiness_memoryProblems", value)
              }
            >
              <RadioGroupItem value="yes" className="mr-1" />
              Yes
              <RadioGroupItem value="No" className="ml-2 mr-1" />
              No
            </RadioGroup>
          </div>
        </div>
        <div className="flex flex-1 gap-11 w-[100%] my-5 ">
          <div className="w-full">
            c. Do you take daytime naps?
            <RadioGroup
              className="flex justify-start items-center gap-1"
              onValueChange={(value) => handleChange("sleepiness_naps", value)}
            >
              <RadioGroupItem value="yes" className="mr-1" />
              Yes
              <RadioGroupItem value="no" className="ml-2 mr-1" />
              No
            </RadioGroup>
          </div>
          <div className="w-full">
            How many per week?
            <input
              type="number"
              className="border-b-2 border-black  active:outline-none focus:outline-none w-20 p-1"
              onChange={(e) =>
                handleChange(`sleepiness_naps_per_week`, e.target.value)
              }
            />
          </div>
          <div className="w-full">
            How long do they last?
            <input
              type="number"
              className="border-b-2 border-black  active:outline-none focus:outline-none w-20 p-1"
              onChange={(e) =>
                handleChange(
                  `sleepiness_naps_per_week_duration`,
                  e.target.value
                )
              }
            />
          </div>
          <div className="w-full">
            Are the naps refreshing?
            <RadioGroup
              className="flex justify-start items-center gap-1"
              onValueChange={(value) =>
                handleChange("sleepiness_nap_per_week_refreshing", value)
              }
            >
              <RadioGroupItem value="yes" className="mr-1" />
              Yes
              <RadioGroupItem value="no" className="ml-2 mr-1" />
              No
            </RadioGroup>
          </div>
        </div>
      </div>
      <div className="flex flex-1 gap-11 w-[100%] my-5 ">
        <div className="w-full flex flex-col">
          d. Rate the severity of your sleepiness on a scale from 1 to 10
          <input
            type="number"
            min={0}
            max={10}
            className="border-b-2 border-black  active:outline-none focus:outline-none w-20 p-1"
            onChange={(e) =>
              handleChange(`sleepiness_severity`, e.target.value)
            }
          />
        </div>
      </div>

      {/* Question 5 */}
      <div className="mt-6">
        <p className="font-semibold">
          5. Do you ever experience restlessness or discomfort in your legs?
        </p>
        <div className="flex space-x-4 mt-2 pl-5">
          <label>
            <input
              type="radio"
              name="restlessLegs"
              value="Yes"
              onChange={(e) => handleChange("restlessLegs", e.target.value)}
            />{" "}
            Yes
          </label>
          <label>
            <input
              type="radio"
              name="restlessLegs"
              value="No"
              onChange={(e) => handleChange("restlessLegs", e.target.value)}
            />{" "}
            No
          </label>
        </div>

        <div className="pl-6 mt-3 space-y-3">
          <input
            type="text"
            placeholder="When?"
            className="border-b-2 border-black focus:outline-none active:outline-none p-1 w-64"
            onChange={(e) => handleChange("restlessLegsWhen", e.target.value)}
          />
          <input
            type="text"
            placeholder="What do you do to relieve it?"
            className="border-b-2 border-black focus:outline-none active:outline-none p-1 w-full"
            onChange={(e) => handleChange("restlessLegsRelief", e.target.value)}
          />
          <input
            type="text"
            placeholder="How often does it occur?"
            className="border-b-2 border-black focus:outline-none active:outline-none p-1 w-64"
            onChange={(e) =>
              handleChange("restlessLegsFrequency", e.target.value)
            }
          />
          <div>
            <p>Does it interfere with sleep?</p>
            <label>
              <input
                type="radio"
                name="restlessLegsSleepInterference"
                value="Yes"
                onChange={(e) =>
                  handleChange("restlessLegsSleepInterference", e.target.value)
                }
              />{" "}
              Yes
            </label>
            <label className="ml-4">
              <input
                type="radio"
                name="restlessLegsSleepInterference"
                value="No"
                onChange={(e) =>
                  handleChange("restlessLegsSleepInterference", e.target.value)
                }
              />{" "}
              No
            </label>
          </div>
          <div>
            <p>Do you move or kick your legs while sleeping?</p>
            <label>
              <input
                type="radio"
                name="kickLegs"
                value="Yes"
                onChange={(e) => handleChange("kickLegs", e.target.value)}
              />{" "}
              Yes
            </label>
            <label className="ml-4">
              <input
                type="radio"
                name="kickLegs"
                value="No"
                onChange={(e) => handleChange("kickLegs", e.target.value)}
              />{" "}
              No
            </label>
          </div>
        </div>
      </div>

      {/* Question 6 */}
      <div className="mt-6">
        <p className="font-semibold">
          6. Have you ever felt a sudden loss of strength (arms or legs) in
          response to some emotional experience?
        </p>
        <div className="flex space-x-4 mt-2 pl-5">
          <label>
            <input
              type="radio"
              name="lossOfStrength"
              value="Yes"
              onChange={(e) => handleChange("lossOfStrength", e.target.value)}
            />{" "}
            Yes
          </label>
          <label>
            <input
              type="radio"
              name="lossOfStrength"
              value="No"
              onChange={(e) => handleChange("lossOfStrength", e.target.value)}
            />{" "}
            No
          </label>
        </div>
      </div>

      {/* Question 7 */}
      <div className="mt-6">
        <p className="font-semibold">
          7. Have you ever felt paralyzed when you first wake up or when you are
          falling asleep?
        </p>
        <div className="flex space-x-4 mt-2 pl-5">
          <label>
            <input
              type="radio"
              name="sleepParalysis"
              value="Yes"
              onChange={(e) => handleChange("sleepParalysis", e.target.value)}
            />{" "}
            Yes
          </label>
          <label>
            <input
              type="radio"
              name="sleepParalysis"
              value="No"
              onChange={(e) => handleChange("sleepParalysis", e.target.value)}
            />{" "}
            No
          </label>
        </div>
      </div>
      {/* Question 8 */}
      <div className="mt-6">
        <p className="font-semibold">
          8. Do you ever dream while you are falling asleep or during naps?
        </p>
        <div className="flex space-x-4 mt-2 pl-5">
          <label>
            <input
              type="radio"
              name="dreamWhileFalling"
              value="Yes"
              onChange={(e) =>
                handleChange("dreamWhileFalling", e.target.value)
              }
            />{" "}
            Yes
          </label>
          <label>
            <input
              type="radio"
              name="dreamWhileFalling"
              value="No"
              onChange={(e) =>
                handleChange("dreamWhileFalling", e.target.value)
              }
            />{" "}
            No
          </label>
        </div>
      </div>

      {/* Question 9 */}
      <div className="mt-6">
        <p className="font-semibold">
          9. Do you ever walk or talk in your sleep?
        </p>
        <div className="flex space-x-4 mt-2 pl-5">
          <label>
            <input
              type="radio"
              name="sleepwalkTalk"
              value="Yes"
              onChange={(e) => handleChange("sleepwalkTalk", e.target.value)}
            />{" "}
            Yes
          </label>
          <label>
            <input
              type="radio"
              name="sleepwalkTalk"
              value="No"
              onChange={(e) => handleChange("sleepwalkTalk", e.target.value)}
            />{" "}
            No
          </label>
        </div>

        {/* follow-up: If yes, provide details */}
        <div className="pl-6 mt-3 space-y-3">
          <input
            type="text"
            placeholder="When? (e.g. childhood, recent)"
            className="border-b-2 border-black focus:outline-none active:outline-none p-1 w-64"
            onChange={(e) => handleChange("sleepwalkTalkWhen", e.target.value)}
          />
          <input
            type="text"
            placeholder="How often does it occur?"
            className="border-b-2 border-black focus:outline-none active:outline-none p-1 w-64"
            onChange={(e) =>
              handleChange("sleepwalkTalkFrequency", e.target.value)
            }
          />
          <input
            type="text"
            placeholder="Does it interfere with sleep? (Yes/No)"
            className="border-b-2 border-black focus:outline-none active:outline-none p-1 w-48"
            onChange={(e) =>
              handleChange("sleepwalkTalkInterfere", e.target.value)
            }
          />
        </div>
      </div>

      {/* Question 10 */}
      <div className="mt-6">
        <p className="font-semibold">
          10. Do you accidentally urinate while you are sleeping?
        </p>
        <div className="flex space-x-4 mt-2 pl-5">
          <label>
            <input
              type="radio"
              name="bedwetting"
              value="Yes"
              onChange={(e) => handleChange("bedwetting", e.target.value)}
            />{" "}
            Yes
          </label>
          <label>
            <input
              type="radio"
              name="bedwetting"
              value="No"
              onChange={(e) => handleChange("bedwetting", e.target.value)}
            />{" "}
            No
          </label>
        </div>

        <div className="pl-6 mt-3">
          <input
            type="text"
            placeholder="When? (e.g. recent, childhood)"
            className="border-b-2 border-black focus:outline-none active:outline-none p-1 w-64"
            onChange={(e) => handleChange("bedwettingWhen", e.target.value)}
          />
        </div>
      </div>

      {/* Question 11 */}
      <div className="mt-6">
        <p className="font-semibold">11. Do you have nightmares?</p>
        <div className="flex space-x-4 mt-2 pl-5">
          <label>
            <input
              type="radio"
              name="nightmares"
              value="Yes"
              onChange={(e) => handleChange("nightmares", e.target.value)}
            />{" "}
            Yes
          </label>
          <label>
            <input
              type="radio"
              name="nightmares"
              value="No"
              onChange={(e) => handleChange("nightmares", e.target.value)}
            />{" "}
            No
          </label>
        </div>

        <div className="pl-6 mt-3 space-y-3">
          <input
            type="text"
            placeholder="When? (e.g. began, triggers)"
            className="border-b-2 border-black focus:outline-none active:outline-none p-1 w-64"
            onChange={(e) => handleChange("nightmaresWhen", e.target.value)}
          />
          <input
            type="text"
            placeholder="What do you do to relieve it?"
            className="border-b-2 border-black focus:outline-none active:outline-none p-1 w-full"
            onChange={(e) => handleChange("nightmaresRelief", e.target.value)}
          />
          <input
            type="text"
            placeholder="How often does it occur?"
            className="border-b-2 border-black focus:outline-none active:outline-none p-1 w-48"
            onChange={(e) =>
              handleChange("nightmaresFrequency", e.target.value)
            }
          />
          <div>
            <p>Does it interfere with sleep?</p>
            <label>
              <input
                type="radio"
                name="nightmaresInterfere"
                value="Yes"
                onChange={(e) =>
                  handleChange("nightmaresInterfere", e.target.value)
                }
              />{" "}
              Yes
            </label>
            <label className="ml-4">
              <input
                type="radio"
                name="nightmaresInterfere"
                value="No"
                onChange={(e) =>
                  handleChange("nightmaresInterfere", e.target.value)
                }
              />{" "}
              No
            </label>
          </div>
        </div>
      </div>
      {/* Question 12 */}
      {/* Question 12 (expanded) */}
      <div className="mt-6">
        <p className="font-semibold">12. Tell us about your sleep schedule:</p>

        <div className="pl-6 mt-4 space-y-4">
          {/* a. Bedtime */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col">
              <label className="text-sm mb-1">
                a. What is your bedtime? (Weekdays)
              </label>
              <input
                type="time"
                onChange={(e) => handleChange("weekdayBedtime", e.target.value)}
                className="border-b-2 border-black focus:outline-none active:outline-none p-1"
              />
            </div>
            <div className="flex flex-col">
              <label className="text-sm mb-1">
                a. What is your bedtime? (Weekends)
              </label>
              <input
                type="time"
                onChange={(e) => handleChange("weekendBedtime", e.target.value)}
                className="border-b-2 border-black focus:outline-none active:outline-none p-1"
              />
            </div>
          </div>

          {/* b. Wake-up time */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col">
              <label className="text-sm mb-1">
                b. What time do you get up for the day? (Weekdays)
              </label>
              <input
                type="time"
                onChange={(e) => handleChange("weekdayWakeup", e.target.value)}
                className="border-b-2 border-black focus:outline-none active:outline-none p-1"
              />
            </div>
            <div className="flex flex-col">
              <label className="text-sm mb-1">
                b. What time do you get up for the day? (Weekends)
              </label>
              <input
                type="time"
                onChange={(e) => handleChange("weekendWakeup", e.target.value)}
                className="border-b-2 border-black focus:outline-none active:outline-none p-1"
              />
            </div>
          </div>

          {/* c. Sleep latency */}
          <div>
            <label className="text-sm mb-1 block">
              c. How long does it take you to fall asleep? (minutes)
            </label>
            <input
              type="number"
              min={0}
              placeholder="e.g. 20"
              onChange={(e) =>
                handleChange("sleepLatencyMinutes", e.target.value)
              }
              className="border-b-2 border-black focus:outline-none active:outline-none p-1 w-32"
            />
          </div>

          {/* d. Wake during night */}
          <div className="space-y-2">
            <p className="mb-1">d. Do you wake in the middle of the night?</p>
            <div className="flex items-center gap-6 pl-4">
              <label>
                <input
                  type="radio"
                  name="wakeAtNight"
                  value="Yes"
                  onChange={(e) => handleChange("wakeAtNight", e.target.value)}
                />{" "}
                Yes
              </label>
              <label>
                <input
                  type="radio"
                  name="wakeAtNight"
                  value="No"
                  onChange={(e) => handleChange("wakeAtNight", e.target.value)}
                />{" "}
                No
              </label>

              {/* # times per night */}
              <div className="ml-6">
                <label className="text-sm mb-1 block">
                  How many times per night?
                </label>
                <input
                  type="number"
                  min={0}
                  onChange={(e) =>
                    handleChange("wakeTimesPerNight", e.target.value)
                  }
                  className="border-b-2 border-black focus:outline-none active:outline-none p-1 w-20"
                />
              </div>

              {/* fall asleep again easily */}
              <div className="ml-6">
                <p className="mb-1">Do you fall asleep again easily?</p>
                <div className="flex items-center gap-4">
                  <label>
                    <input
                      type="radio"
                      name="fallBackAsleep"
                      value="Yes"
                      onChange={(e) =>
                        handleChange("fallBackAsleep", e.target.value)
                      }
                    />{" "}
                    Yes
                  </label>
                  <label>
                    <input
                      type="radio"
                      name="fallBackAsleep"
                      value="No"
                      onChange={(e) =>
                        handleChange("fallBackAsleep", e.target.value)
                      }
                    />{" "}
                    No
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Question 13 */}
      <div className="mt-6">
        <p className="font-semibold">13. Tell us about your sleep schedule:</p>

        <div className="pl-6 mt-4 space-y-4">
          {/* a. Work hours */}
          <div>
            <label className="text-sm mb-1 block">
              a. What are your work hours?
            </label>
            <input
              type="text"
              placeholder="e.g. 9:00 AM - 5:00 PM"
              onChange={(e) => handleChange("workHours", e.target.value)}
              className="border-b-2 border-black focus:outline-none active:outline-none p-1 w-64"
            />
          </div>

          {/* b. If you don't work */}
          <div>
            <label className="text-sm mb-1 block">
              b. If you don&apos;t work, how do you occupy your day?
            </label>
            <input
              type="text"
              placeholder="e.g. retired, student, homemaker"
              onChange={(e) => handleChange("occupyDay", e.target.value)}
              className="border-b-2 border-black focus:outline-none active:outline-none p-1 w-full"
            />
          </div>

          {/* c. Evenings */}
          <div>
            <label className="text-sm mb-1 block">
              c. What do you do in the evenings?
            </label>
            <input
              type="text"
              placeholder="e.g. watch TV, exercise, read"
              onChange={(e) =>
                handleChange("eveningActivities", e.target.value)
              }
              className="border-b-2 border-black focus:outline-none active:outline-none p-1 w-full"
            />
          </div>

          {/* optional: shift work */}
          <div>
            <label className="text-sm mb-1 block">
              Do you work shifts (night/rotating)?
            </label>
            <div className="flex items-center gap-6">
              <label>
                <input
                  type="radio"
                  name="shiftWork"
                  value="Yes"
                  onChange={(e) => handleChange("shiftWork", e.target.value)}
                />{" "}
                Yes
              </label>
              <label>
                <input
                  type="radio"
                  name="shiftWork"
                  value="No"
                  onChange={(e) => handleChange("shiftWork", e.target.value)}
                />{" "}
                No
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Question 14 */}
      <div className="mt-6">
        <p className="font-semibold">
          14. Do you have any family members with sleep apnea or other sleeping
          disorder?
        </p>

        <div className="flex space-x-4 mt-2 pl-5">
          <label>
            <input
              type="radio"
              name="familySleepProblems"
              value="Yes"
              onChange={(e) =>
                handleChange("familySleepProblems", e.target.value)
              }
            />{" "}
            Yes
          </label>
          <label>
            <input
              type="radio"
              name="familySleepProblems"
              value="No"
              onChange={(e) =>
                handleChange("familySleepProblems", e.target.value)
              }
            />{" "}
            No
          </label>
        </div>

        {/* follow-up */}
        <div className="pl-6 mt-3 space-y-3">
          <input
            type="text"
            placeholder="If so, list whom and what type of disorder"
            className="border-b-2 border-black focus:outline-none active:outline-none p-1 w-full"
            onChange={(e) =>
              handleChange("familySleepProblemsType", e.target.value)
            }
          />
        </div>
      </div>

      {/* Signature */}
      <div className="flex justify-between mt-10 flex-col">
        <div className="flex-1 mr-6">
          <p className="text-sm">Patient Signature</p>
          <input
            type="text"
            placeholder="Full Name"
            onChange={(e) => handleChange("signature", e.target.value)}
            className="border-b-2 border-black  active:outline-none focus:outline-none w-full p-2"
          />
        </div>
        <div className="mt-5">
          <p className="text-sm">Date</p>
          <input
            type="date"
            onChange={(e) => handleChange("date", e.target.value)}
            className="border-b border-black p-2"
          />
        </div>
      </div>

      {/* Submit */}
      <div className="mt-8 flex gap-4">
        <button
          type="button"
          onClick={handleDownloadPDF}
          disabled={loading}
          className="px-6 py-2 bg-emerald-600 text-white font-semibold rounded-md shadow hover:bg-emerald-700"
        >
          {loading ? "Submitting..." : "Submit"}
        </button>
      </div>
    </div>
  );
}
