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

interface ClientCancellationEmailProps {
  clientName: string;
  appointmentDate: string;
  appointmentTime: string;
  dashboardUrl: string;
  rescheduleUrl?: string; // optional link if they want to reschedule
  clientMessage?: string;
  phone?: string;
}

export default function ClientCancellationEmail({
  clientName,
  appointmentDate,
  appointmentTime,
  dashboardUrl,
  rescheduleUrl,
  clientMessage,
  phone,
}: ClientCancellationEmailProps) {
  return (
    <Html>
      <Head />
      <Body
        style={{
          margin: 0,
          fontFamily: "Arial, sans-serif",
          backgroundColor: "#f1f5f9",
        }}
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
            <Text style={{ margin: 0, color: "#ffffff", fontSize: "24px", fontWeight: "700" }}>Appointment cancelled</Text>
          </div>
          <div style={{ padding: "32px" }}>

          <Text>
            Hi {clientName},
            <br />
            Your appointment has been successfully cancelled. Here are the
            details of the cancelled booking:
          </Text>

          <div style={{ backgroundColor: "#fef2f2", border: "1px solid #fecaca", borderRadius: "12px", padding: "18px", margin: "20px 0" }}>
            <Text style={{ margin: "0 0 8px", color: "#475569" }}><strong>Date:</strong> {appointmentDate}</Text>
            <Text style={{ margin: 0, color: "#475569" }}><strong>Time:</strong> {appointmentTime}</Text>
          </div>

          {clientMessage && (
            <Text>
              <strong>Your Message:</strong> {clientMessage}
            </Text>
          )}

          <Text>
            You can view your booking history or manage future appointments
            here:
            <br />
            <Link
              href={dashboardUrl}
              target="_blank"
              style={{ color: "#6b46c1" }}
            >
              {dashboardUrl}
            </Link>
          </Text>

          {rescheduleUrl && (
            <Button
              href={rescheduleUrl}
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
              Reschedule Appointment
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

