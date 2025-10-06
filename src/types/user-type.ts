import { Profile } from "@/components/dashboard/dashboard/dashboard";

export interface ProfileUser extends Profile {
  id: string;
  email: string;
  phone?: string;
  dob?: string; // ISO date string (e.g. "1999-05-14")
  sex?: "Male" | "Female" | "Other" | string;
  language?: string;
  is_premium?: boolean;
  address1?: string;
  address2?: string;
  city?: string;
  state?: string;
  zip?: string;
  address?: string;
  created_at?: string;
  updated_at?: string;
  full_name?: string;
}
