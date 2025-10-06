export default interface Bookings {
  start_time?: Date;
  end_time?: Date;
  created_at?: Date;
  admin_id?: string;
  completed?: boolean;
  status?: string;
  type?: string;
  service?: string;
  id?: string;
  booked_by?: string;
  client_message?: string;
  amount_billed?: number | string;
  clinic_type?: string;
}
