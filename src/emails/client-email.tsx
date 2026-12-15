import {
  Html,
  Head,
  Body,
  Container,
  Text,
  Hr,
  Img,
  Button,
} from "@react-email/components";

interface ClientBookingEmailProps {
  clientName: string;
  appointmentDate: string; // YYYY-MM-DD
  appointmentTime: string; // hh:mm a
  googleCalendarUrl: string;
  clinic_type: string;
}

export default function ClientBookingEmail({
  clientName,
  appointmentDate,
  appointmentTime,
  googleCalendarUrl,
  clinic_type,
}: ClientBookingEmailProps) {
  return (
    <Html>
      <Head />
      <Body
        style={{ margin: 0, backgroundColor: "#f1f5f9", fontFamily: "Arial, sans-serif" }}
      >
        <Container
          style={{
            backgroundColor: "#fff",
            borderRadius: "18px",
            maxWidth: "600px",
            border: "1px solid #e2e8f0",
            overflow: "hidden",
          }}
        >
          <div style={{ backgroundColor: "#064e3b", padding: "28px 32px", textAlign: "center" }}>
            <Img src="https://www.naijasleep.com/naijasleep-logo.png" alt="Center for Sleep and Wellness" width="140" style={{ margin: "0 auto 14px" }} />
            <Text style={{ margin: 0, color: "#ffffff", fontSize: "24px", fontWeight: "700" }}>Appointment confirmed</Text>
          </div>
          <div style={{ padding: "32px" }}>
          <Text style={{ fontSize: "16px", color: "#334155" }}>
            Hi {clientName},
            <br />
            Your appointment has been successfully scheduled.
          </Text>
          <div style={{ backgroundColor: "#ecfdf5", border: "1px solid #a7f3d0", borderRadius: "12px", padding: "18px", margin: "20px 0" }}>
            <Text style={{ margin: "0 0 8px", color: "#475569" }}><strong>Date:</strong> {appointmentDate}</Text>
            <Text style={{ margin: "0 0 8px", color: "#475569" }}><strong>Time:</strong> {appointmentTime}</Text>
            <Text style={{ margin: 0, color: "#475569" }}><strong>Visit:</strong> {clinic_type}</Text>
          </div>

          <Button
            href={googleCalendarUrl}
            style={{
              backgroundColor: "#047857",
              color: "#fff",
              padding: "12px 20px",
              borderRadius: "6px",
              textDecoration: "none",
              display: "inline-block",
              fontSize: "14px",
              marginTop: "10px",
            }}
          >
            Add to Google Calendar
          </Button>

          <Text style={{ fontSize: "14px", color: "#777", marginTop: "20px" }}>
            If you need to reschedule, please contact us as soon as possible.
          </Text>

          <Hr style={{ marginTop: "28px" }} />
          <Text style={{ fontSize: "12px", color: "#888" }}>
            Center for Sleep and Wellness Limited © {new Date().getFullYear()}
          </Text>
          </div>
        </Container>
      </Body>
    </Html>
  );
}
