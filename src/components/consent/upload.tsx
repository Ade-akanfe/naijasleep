"use client";

import { useState, DragEvent } from "react";
import Image from "next/image";
import { createClient } from "@/utils/supabase/client";
import { toast } from "sonner";
import ConsentFormNavigation from "./consent-form-navigation";

export default function InsuranceCardUpload() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return; // Do nothing if no file is picked

    if (selectedFile.size <= 3 * 1024 * 1024) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
    } else {
      alert("File size must be less than 3MB");
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragOver(false);
    setLoading(true);
    const droppedFile = e.dataTransfer.files?.[0];
    if (!droppedFile) return; // Do nothing if empty drop

    if (droppedFile.size <= 3 * 1024 * 1024) {
      setFile(droppedFile);
      setPreview(URL.createObjectURL(droppedFile));
    } else {
      alert("File size must be less than 3MB");
    }
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const removeFile = () => {
    setFile(null);
    setPreview(null);
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      const supabase = createClient();
      if (!file) {
        alert("Please upload your insurance card before continuing.");
        return;
      }

      // Example: you may have user_id from auth
      const user = (await supabase.auth.getUser()).data.user;
      const user_id = user?.id;

      if (!user_id) {
        alert("User not authenticated");
        return;
      }

      const fileExt = file.name.split(".").pop();
      const fileName = `insurance-${user_id}.${fileExt}`;
      const filePath = `${fileName}`;

      const { error } = await supabase.storage
        .from("insurance") // bucket name
        .upload(filePath, file, {
          cacheControl: "3600",
          upsert: true, // overwrite if exists
        });

      if (error) {
        console.error("Upload failed:", error.message);
        toast.error("Upload failed, please try again.");
        return;
      }
      // Get public URL
      const { data: publicData } = supabase.storage
        .from("insurance")
        .getPublicUrl(filePath);

      const publicUrl = publicData.publicUrl;

      // Save URL to profile table
      const { error: updateError } = await supabase
        .from("profiles")
        .update({ insurance_card: publicUrl })
        .eq("id", user_id);

      if (updateError) {
        console.error("Failed to update profile:", updateError.message);
        toast.success("Upload succeeded, but failed to update profile.");
        return;
      } else {
        toast.success(
          "Insurance card uploaded & profile updated successfully!"
        );
      }
    } catch (error) {
      toast.error("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto text-center space-y-4 pt-4">
      <ConsentFormNavigation title="Insurance Card" />
      <p className="mb-2 text-gray-700 font-semibold">
        Upload your Insurance Card
      </p>
      <div
        className={`relative border-2 border-dashed rounded-xl p-6 cursor-pointer transition h-auto flex items-center justify-center overflow-hidden ${
          dragOver
            ? "border-blue-500 bg-blue-50"
            : "border-gray-400 bg-gray-100"
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => document.getElementById("fileInput")?.click()}
      >
        {!preview ? (
          <p className="text-gray-500">
            Drag & drop or click to upload Insurance Card
          </p>
        ) : (
          <div className="relative w-[100%] h-[40vh] lg:h-[80vh] max-w-[40rem] max-h-[40rem]">
            <Image
              src={preview}
              alt="Insurance Card Preview"
              layout="fill"
              objectFit="cover"
              className="rounded-xl"
            />
            <div className="absolute inset-0 bg-black bg-opacity-10 opacity-0 hover:opacity-100  flex items-center justify-center gap-4 transition">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  removeFile();
                }}
                className="bg-red-500 text-white px-4 py-2 rounded-lg shadow"
              >
                Remove
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  document.getElementById("fileInput")?.click();
                }}
                className="bg-blue-500 text-white px-4 py-2 rounded-lg shadow"
              >
                Upload Another
              </button>
            </div>
          </div>
        )}
        <input
          id="fileInput"
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
        />
      </div>

      {/* Submit button */}
      <button
        onClick={handleSubmit}
        className={`w-full py-3 rounded-lg font-semibold transition mb-8 disabled:bg-emerald-400 ${
          file
            ? "bg-emerald-600 text-white hover:bg-emerald-700 cursor-pointer"
            : "bg-gray-300 text-gray-600 cursor-not-allowed"
        }`}
        disabled={!file || loading}
      >
        {loading ? "Uploading..." : "Continue"}
      </button>
    </div>
  );
}
