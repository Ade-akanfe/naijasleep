import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/utils/supabase/server";
import { Resend } from "resend";
import { render } from "@react-email/render";
import { format, toZonedTime } from "date-fns-tz";
import AdminCancellationEmail from "@/emails/cancel-email-admin";
import ClientCancellationEmail from "@/emails/cancel-email-client";
import { createEvent, EventAttributes } from "ics";
import { EMAIL_FROM } from "@/utils/email";

const resendApiKey = process.env.RESEND_API_KEY;
const resend = resendApiKey ? new Resend(resendApiKey) : null;

function generateGoogleCalendarLink(
  title: string,
  startISO: string,
  endISO: string,
  details: string
) {
  const start = format(new Date(startISO), "yyyyMMdd'T'HHmmss'Z'");
  const end = format(new Date(endISO), "yyyyMMdd'T'HHmmss'Z'");
  const text = encodeURIComponent(title);
  const desc = encodeURIComponent(details);

  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${text}&dates=${start}/${end}&details=${desc}`;
}

function generateCancelledICS(
  title: string,
  startISO: string,
  endISO: string,
  details: string,
  location: string
) {
  const startDate = new Date(startISO);
  const endDate = new Date(endISO);

  const event: EventAttributes = {
    start: [
      startDate.getUTCFullYear(),
      startDate.getUTCMonth() + 1,
      startDate.getUTCDate(),
      startDate.getUTCHours(),
      startDate.getUTCMinutes(),
    ],
    end: [
      endDate.getUTCFullYear(),
      endDate.getUTCMonth() + 1,
      endDate.getUTCDate(),
      endDate.getUTCHours(),
      endDate.getUTCMinutes(),
    ],
    title,
    description: details,
    location,
    status: "CANCELLED",
  };

  const { error, value } = createEvent(event);
  if (error) throw error;
  return Buffer.from(value || "");
}

export async function POST(req: Request) {
  try {
    if (!resend) {
      return NextResponse.json(
        { message: "Email service is not configured" },
        { status: 500 }
      );
    }

    const { id, message } = await req.json();

    if (!id) {
      return NextResponse.json(
        { message: "Missing booking ID" },
        { status: 400 }
      );
    }

    const supabase = await createSupabaseServerClient();

    // Fetch booking info
    const { data: booking, error: bookingError } = await supabase
      .from("calendar_slots")
      .select("booked_by, admin_id, start_time, end_time")
      .eq("id", id)
      .single();

    if (bookingError || !booking) {
      return NextResponse.json(
        { message: "Booking not found" },
        { status: 404 }
      );
    }

    const { booked_by, admin_id, start_time, end_time } = booking;

    // Fetch admin and client profiles
    const [adminRes, clientRes] = await Promise.all([
      supabase
        .from("profiles")
        .select("email, full_name")
        .eq("id", admin_id)
        .single(),
      supabase
        .from("profiles")
        .select("email, full_name, phone")
        .eq("id", booked_by)
        .single(),
    ]);

    if (adminRes.error || !adminRes.data?.email)
      throw new Error("Failed to fetch admin info");
    if (clientRes.error || !clientRes.data?.email)
      throw new Error("Failed to fetch client info");

    const timeZone = "America/Chicago";
    const zoned = toZonedTime(start_time, timeZone);
    const date = format(zoned, "yyyy-MM-dd", { timeZone });
    const time = format(zoned, "hh:mm a", { timeZone });

    // Generate optional Google Calendar link
    const googleCalendarUrl = generateGoogleCalendarLink(
      "Appointment at Center for Sleep and Wellness",
      start_time,
      end_time,
      "This appointment has been cancelled"
    );

    // Generate cancelled ICS file
    const cancelledICS = generateCancelledICS(
      "Cancelled Appointment at Center for Sleep and Wellness Limited",
      start_time,
      end_time,
      "This appointment has been cancelled",
      "Center for Sleep and Wellness"
    );

    // Render admin cancellation email
    const adminEmailHtml = await render(
      AdminCancellationEmail({
        clientName: clientRes.data.full_name,
        clientEmail: clientRes.data.email,
        appointmentDate: date,
        appointmentTime: time,
        dashboardUrl: "https://www.naijasleep.com/admin/dashboard",
        clientMessage: message || "",
        googleCalendarUrl,
        phone: clientRes.data.phone,
      })
    );

    // Render client cancellation email
    const clientEmailHtml = await render(
      ClientCancellationEmail({
        clientName: clientRes.data.full_name,
        appointmentDate: date,
        appointmentTime: time,
        dashboardUrl: "https://www.naijasleep.com/dashboard",
        clientMessage: message || "",
        phone: clientRes.data.phone,
      })
    );

    // Send both emails
    const [adminResult, clientResult] = await Promise.all([
      resend.emails.send({
        from: EMAIL_FROM,
        to: adminRes.data.email,
        subject: "Booking Cancelled",
        html: adminEmailHtml,
        attachments: [
          {
            filename: "appointment-cancelled.ics",
            content: cancelledICS.toString("base64"),
          },
        ],
      }),
      resend.emails.send({
        from: EMAIL_FROM,
        to: clientRes.data.email,
        subject: "Your Booking Has Been Cancelled",
        html: clientEmailHtml,
        attachments: [
          {
            filename: "appointment-cancelled.ics",
            content: cancelledICS.toString("base64"),
          },
        ],
      }),
    ]);

    const adminError = "error" in adminResult ? adminResult.error : null;
    const clientError = "error" in clientResult ? clientResult.error : null;
    if (adminError || clientError) {
      console.error("Cancellation email delivery failed:", {
        adminError,
        clientError,
      });
      return NextResponse.json(
        { message: "The cancellation was saved, but confirmation emails could not be delivered." },
        { status: 502 }
      );
    }

    return NextResponse.json({ message: "Cancellation emails sent" });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Server error";
    return NextResponse.json({ message }, { status: 500 });
  }
}

