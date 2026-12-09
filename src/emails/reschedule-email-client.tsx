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
            maxWidth: "600px",
          }}
        >
          <Img
            src="https://www.naijasleep.com/naijasleep-logo.png"
            alt="Center for Sleep and Wellness Limited logo"
            width="150"
          />

          <Hr />

          <Text style={{ fontSize: "18px", fontWeight: "bold", color: "#333" }}>
            Your Appointment Reschedule is Confirmed
          </Text>

          <Text style={{ fontSize: "16px", color: "#555" }}>
            Hi {clientName},
            <br />
            Thank you for rescheduling your booking with Center for Sleep and
            Wellness Limited. We’ve reserved your slot as follows:
          </Text>

          <Text>
            <strong>Date:</strong> {appointmentDate}
            <br />
            <strong>Time:</strong> {appointmentTime}
            <br />
            <strong>Clinic Type:</strong> {clinic_type}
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

          <Text style={{ fontSize: "14px", color: "#777", marginTop: "20px" }}>
            If you need to reschedule, please contact us as soon as possible.
          </Text>

          <Hr />
          <Text style={{ fontSize: "12px", color: "#888" }}>
            Center for Sleep and Wellness Limited Â© {new Date().getFullYear()}
          </Text>
        </Container>
      </Body>
    </Html>
  );
}

