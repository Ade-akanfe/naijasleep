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

interface BillingConfirmationEmailProps {
  fullName: string;
  last4: string;
  amount: number; // in dollars
  slotId: string;
  dashboardUrl: string;
}

export default function BillingConfirmationEmail({
  fullName,
  last4,
  amount,
  slotId,
  dashboardUrl,
}: BillingConfirmationEmailProps) {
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
          <Text
            style={{ fontSize: "18px", fontWeight: "bold", color: "#333" }}
          >
            Payment Confirmation
          </Text>

          <Text>Hi {fullName},</Text>

          <Text>
            We’ve successfully billed <strong>${amount.toFixed(2)}</strong> to
            your card ending in <strong>{last4}</strong> for your recent booking.
          </Text>

          <Text>
            <strong>Booking ID:</strong> {slotId}
            <br />
            <strong>Amount:</strong> ${amount.toFixed(2)}
            <br />
            <strong>Status:</strong> Paid
          </Text>

          <Text>
            You can view your booking details anytime in your dashboard:
            <br />
            <Link href={dashboardUrl} target="_blank" style={{ color: "#6b46c1" }}>
              {dashboardUrl}
            </Link>
          </Text>

          <Button
            href={dashboardUrl}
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
            View Booking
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
