"use client";

import { createClient } from "@/utils/supabase/client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { UserProfile } from "./account";

export default function ProfileForm({ user }: { user: UserProfile }) {
  const supabase = createClient();

  const [formData, setFormData] = useState({
    firstName: user.user_metadata?.full_name?.split(" ")[0] || "",
    lastName: user.user_metadata?.full_name?.split(" ")[1] || "",
    email: user.email || "",
    phone: user.user_metadata?.phone || "",
    dob: user.user_metadata?.dob || "",
    sex: user.user_metadata?.sex || "",
    language: user.user_metadata?.language || "",
    address1: user.user_metadata?.address1 || "",
    address2: user.user_metadata?.address2 || "",
    city: user.user_metadata?.city || "",
    state: user.user_metadata?.state || "",
    zip: user.user_metadata?.zip || "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadProfile = async () => {
      if (!user.id) return;

      const { data, error } = await supabase
        .from("profiles")
        .select("full_name,phone,dob,sex,language,address1,address2,city,state,zip")
        .eq("id", user.id)
        .maybeSingle();

      if (error) {
        console.error("Failed to load profile information:", error);
        return;
      }
      if (!data) return;

      const nameParts = (data.full_name || "").trim().split(/\s+/);
      setFormData((current) => ({
        ...current,
        firstName: nameParts[0] || current.firstName,
        lastName: nameParts.length > 1 ? nameParts.slice(1).join(" ") : current.lastName,
        phone: data.phone || current.phone,
        dob: data.dob || current.dob,
        sex: data.sex || current.sex,
        language: data.language || current.language,
        address1: data.address1 || current.address1,
        address2: data.address2 || current.address2,
        city: data.city || current.city,
        state: data.state || current.state,
        zip: data.zip || current.zip,
      }));
    };

    void loadProfile();
  }, [supabase, user.id]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const updateProfile = async () => {
    setLoading(true);

    const { error: updateMetaError } = await supabase.auth.updateUser({
      data: {
        first_name: formData.firstName,
        last_name: formData.lastName,
        phone: formData.phone,
        dob: formData.dob,
        sex: formData.sex,
        language: formData.language,
        address1: formData.address1,
        address2: formData.address2,
        city: formData.city,
        state: formData.state,
        zip: formData.zip,
      },
    });

    const { error: updateProfileTableError } = await supabase
      .from("profiles")
      .update({
        full_name: `${formData.firstName} ${formData.lastName}`,
        phone: formData.phone,
        dob: formData.dob,
        sex: formData.sex,
        language: formData.language,
        address1: formData.address1,
        address2: formData.address2,
        city: formData.city,
        state: formData.state,
        zip: formData.zip,
      })
      .eq("id", user.id);

    if (updateMetaError || updateProfileTableError) {
      toast.error("Update failed");
    } else {
      toast.success("Profile updated");
    }

    setLoading(false);
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-6">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-700">Profile</p>
        <h2 className="mt-1 text-xl font-bold text-slate-950">Patient information</h2>
        <p className="mt-1 text-sm text-slate-500">Keep your contact and address details current.</p>
      </div>
      <form className="grid grid-cols-1 gap-x-5 gap-y-5 md:grid-cols-2" onSubmit={(event) => event.preventDefault()}>
        {([
          ["firstName", "First name", "text"],
          ["lastName", "Last name", "text"],
          ["email", "Email", "email"],
          ["phone", "Phone", "tel"],
          ["dob", "Date of birth", "date"],
          ["language", "Preferred language", "text"],
          ["address1", "Address", "text"],
          ["address2", "Address 2", "text"],
          ["city", "City", "text"],
          ["state", "State", "text"],
          ["zip", "Zip code", "text"],
        ] as Array<[keyof typeof formData, string, string]>).map(([name, label, type]) => (
          <div key={name}>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-600">{label}</label>
            <input
              type={type}
              name={name}
              disabled={name === "email"}
              className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 disabled:bg-slate-100 disabled:text-slate-500"
              value={formData[name]}
              onChange={handleChange}
            />
          </div>
        ))}

        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-600">Sex</label>
          <select
            name="sex"
            className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
            value={formData.sex}
            onChange={handleChange}
          >
            <option value="">Select</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </form>

      <div className="mt-6 flex justify-end">
        <button
          onClick={updateProfile}
          className="min-h-11 w-full rounded-lg bg-emerald-700 px-6 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          disabled={loading}
        >
          {loading ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </div>
  );
}
