// types/appointments.ts

export default interface PastAppointment {
  id: string;
  user_id: string;
  booked_by?: string | null; // who booked it, if different from user_id
  service: string;
  start_time: string; // ISO date string
  end_time: string; // ISO date string

  // Payment / Billing
  payment_status?: string | null; // e.g., "paid", "pending", "failed"
  amount_billed?: number | null; // stored in minor currency units (kobo)
  payment_method_id?: string | null;

  // Status & Metadata
  status?: string | null; // e.g., "confirmed", "canceled"
  completed?: boolean; // true if appointment done
  type?: string | null; // e.g., "online", "in-person"
  client_message?: string | null; // any note from client

  // Report
  report_url?: string | null; // link to PDF or similar

  // Timestamps
  created_at?: string; // Supabase default
  updated_at?: string; // Supabase default
  notes?: string;
}
