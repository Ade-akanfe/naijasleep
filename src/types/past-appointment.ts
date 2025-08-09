// types/appointments.ts

export default interface PastAppointment {
  id: string;
  user_id: string;
  service: string;
  start_time: string; // ISO date string
  end_time: string; // ISO date string
  report_url?: string | null;
  payment_status?: string | null; // optional — depends on your schema
  notes?: string | null;
  created_at?: string; // optional — Supabase default
  updated_at?: string; // optional — Supabase default
}
