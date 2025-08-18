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
            style={{ height: "auto" }}
          />
          <Hr />
          <Text style={{ fontSize: "18px", fontWeight: "bold", color: "#333" }}>
            Your Booking Has Been Cancelled
          </Text>

          <Text>
            Hi {clientName},
            <br />
            Your appointment has been successfully cancelled. Here are the
            details of the cancelled booking:
          </Text>

          <Text>
            <strong>Date:</strong> {appointmentDate}
            <br />
            <strong>Time:</strong> {appointmentTime}
            <br />
            <strong>Phone:</strong> {phone || "N/A"}
          </Text>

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
              Reschedule Appointment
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
