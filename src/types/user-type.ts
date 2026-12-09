import { Profile } from "@/components/dashboard/dashboard/dashboard";

export interface ProfileUser extends Profile {
  id: string;
  email: string;
  phone?: string;
  dob?: string; // ISO date string (e.g. "1999-05-14")
  sex?: "Male" | "Female" | "Other" | string;
  language?: string;
  is_premium?: boolean;
  profile_country?: string;
  address1?: string;
  address2?: string;
  city?: string;
  state?: string;
  zip?: string;
  address?: string;
  card_last4?: string | null;
  card_brand?: string | null;
  card_exp_month?: number | null;
  card_exp_year?: number | null;
  card_bank?: string | null;
  card_reusable?: boolean | null;
  created_at?: string;
  updated_at?: string;
  full_name?: string;
}
