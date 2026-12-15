import {
  Html,
  Head,
  Body,
  Container,
  Text,
  Link,
  Hr,
  Img,
  Button,
} from "@react-email/components";

interface AdminBookingEmailProps {
  clientName: string;
  clientEmail: string;
  appointmentDate: string;
  appointmentTime: string;
  dashboardUrl: string;
  googleCalendarUrl: string;
  clientMessage?: string;
  phone?: string;
  clinic_type?: string;
}

export default function AdminBookingEmail({
  clientName,
  clientEmail,
  appointmentDate,
  appointmentTime,
  dashboardUrl,
  googleCalendarUrl,
  clientMessage,
  phone,
  clinic_type,
}: AdminBookingEmailProps) {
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
            border: "1px solid #e2e8f0",
            overflow: "hidden",
          }}
        >
          <div style={{ backgroundColor: "#064e3b", padding: "28px 32px", textAlign: "center" }}>
            <Img src="https://www.naijasleep.com/naijasleep-logo.png" alt="Center for Sleep and Wellness" width="140" style={{ margin: "0 auto 14px" }} />
            <Text style={{ margin: 0, color: "#ffffff", fontSize: "24px", fontWeight: "700" }}>New booking received</Text>
          </div>
          <div style={{ padding: "32px" }}>

          <div style={{ backgroundColor: "#f8fafc", borderRadius: "12px", border: "1px solid #e2e8f0", padding: "18px" }}>
          <Text style={{ margin: 0, color: "#475569", lineHeight: "24px" }}>
            <strong>Client Name:</strong> {clientName}
            <br />
            <strong>Client Email:</strong> {clientEmail}
            <br />
            <strong>Client Phone:</strong> {phone}
            <br />
            <strong>Date:</strong> {appointmentDate}
            <br />
            <strong>Time:</strong> {appointmentTime}
            <br />
            <strong>Clinic Type:</strong> {clinic_type}
          </Text>
          </div>

          <Text>
            <strong>Client Message:</strong>
            <strong>{clientMessage}</strong>
          </Text>

          <Text>
            You can view and manage this booking in your dashboard:
            <br />
            <Link
              href={dashboardUrl}
              target="_blank"
              style={{ color: "#6b46c1" }}
            >
              {dashboardUrl}
            </Link>
          </Text>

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

          <Hr />
          <Text style={{ fontSize: "12px", color: "#888" }}>
            Center for Sleep and Wellness Limited © {new Date().getFullYear()}
          </Text>
          </div>
        </Container>
      </Body>
    </Html>
  );
}

