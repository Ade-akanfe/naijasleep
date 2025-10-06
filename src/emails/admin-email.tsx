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
            New Booking Received
          </Text>

          <Text>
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
            Add to Google Calendar
          </Button>

          <Hr />
          <Text style={{ fontSize: "12px", color: "#888" }}>
            Sleep and Wellness Institute of Texas © {new Date().getFullYear()}
          </Text>
        </Container>
      </Body>
    </Html>
  );
}
