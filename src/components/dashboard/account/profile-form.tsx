"use client";

import { createClient } from "@/utils/supabase/client";
import { useState } from "react";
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
    <div className="w-full bg-white border rounded-xl p-6 shadow-md">
      <h2 className="text-2xl font-semibold mb-6">Patient Information</h2>
      <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left & Right fields */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            First Name *
          </label>
          <input
            name="firstName"
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
            value={formData.firstName}
            onChange={handleChange}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Last Name *
          </label>
          <input
            name="lastName"
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
            value={formData.lastName}
            onChange={handleChange}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Email *
          </label>
          <input
            name="email"
            disabled
            className="mt-1 block w-full border border-gray-200 rounded-md px-3 py-2 bg-gray-100 text-gray-600"
            value={formData.email}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Phone *
          </label>
          <input
            name="phone"
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
            value={formData.phone}
            onChange={handleChange}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Date of Birth *
          </label>
          <input
            type="date"
            name="dob"
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
            value={formData.dob}
            onChange={handleChange}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Sex *
          </label>
          <select
            name="sex"
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
            value={formData.sex}
            onChange={handleChange}
          >
            <option value="">Select</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Preferred Language *
          </label>
          <input
            name="language"
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
            value={formData.language}
            onChange={handleChange}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Address
          </label>
          <input
            name="address1"
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
            value={formData.address1}
            onChange={handleChange}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Address 2
          </label>
          <input
            name="address2"
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
            value={formData.address2}
            onChange={handleChange}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            City
          </label>
          <input
            name="city"
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
            value={formData.city}
            onChange={handleChange}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            State
          </label>
          <input
            name="state"
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
            value={formData.state}
            onChange={handleChange}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Zip</label>
          <input
            name="zip"
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
            value={formData.zip}
            onChange={handleChange}
          />
        </div>
      </form>

      <div className="mt-6">
        <button
          onClick={updateProfile}
          className="w-full md:w-auto bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-lg font-semibold transition"
          disabled={loading}
        >
          {loading ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </div>
  );
}
