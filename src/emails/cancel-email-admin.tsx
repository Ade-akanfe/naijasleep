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
        style={{
          fontFamily: "Arial, sans-serif",
          backgroundColor: "#f4f4f4",
          padding: "20px",
        }}
      >
        <Container
          style={{
            backgroundColor: "#fff",
            padding: "24px",
            borderRadius: "8px",
          }}
        >
          <Img
            src="https://switexas.com/wp-content/uploads/2023/10/switexas-logo-transparent.png"
            alt="SWI Texas Logo"
            width="150"
          />
          <Hr />
          <Text style={{ fontSize: "18px", fontWeight: "bold", color: "#333" }}>
            Booking Cancelled
          </Text>

          <Text>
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
                backgroundColor: "#6b46c1",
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
            Sleep and Wellness Institute of Texas © {new Date().getFullYear()}
          </Text>
        </Container>
      </Body>
    </Html>
  );
}
