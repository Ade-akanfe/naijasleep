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

interface AdminCancellationEmailProps {
  clientName: string;
  clientEmail: string;
  appointmentDate: string;
  appointmentTime: string;
  dashboardUrl: string;
  googleCalendarUrl?: string; // optional, in case you still want to provide a link
  clientMessage?: string;
  phone?: string;
}

export default function AdminCancellationEmail({
  clientName,
  clientEmail,
  appointmentDate,
  appointmentTime,
  dashboardUrl,
  googleCalendarUrl,
  clientMessage,
  phone,
}: AdminCancellationEmailProps) {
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
          <div style={{ backgroundColor: "#7f1d1d", padding: "28px 32px", textAlign: "center" }}>
            <Img src="https://www.naijasleep.com/naijasleep-logo.png" alt="Center for Sleep and Wellness" width="140" style={{ margin: "0 auto 14px" }} />
            <Text style={{ margin: 0, color: "#ffffff", fontSize: "24px", fontWeight: "700" }}>Booking cancelled</Text>
          </div>
          <div style={{ padding: "32px" }}>

          <div style={{ backgroundColor: "#fef2f2", borderRadius: "12px", border: "1px solid #fecaca", padding: "18px" }}>
          <Text style={{ margin: 0, color: "#475569", lineHeight: "24px" }}>
            <strong>Client Name:</strong> {clientName}
            <br />
            <strong>Client Email:</strong> {clientEmail}
            <br />
            <strong>Client Phone:</strong> {phone || "N/A"}
            <br />
            <strong>Date:</strong> {appointmentDate}
            <br />
            <strong>Time:</strong> {appointmentTime}
          </Text>
          </div>

          {clientMessage && (
            <Text>
              <strong>Client Message:</strong> {clientMessage}
            </Text>
          )}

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

          {googleCalendarUrl && (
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
              View in Google Calendar
            </Button>
          )}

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

