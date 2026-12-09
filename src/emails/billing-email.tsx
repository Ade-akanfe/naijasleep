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
  last4?: string | null;
  amount: number;
  currency: string;
  slotId?: string | null;
  dashboardUrl?: string;
}

export default function BillingConfirmationEmail({
  fullName,
  last4,
  amount,
  currency,
  slotId,
  dashboardUrl,
}: BillingConfirmationEmailProps) {
  const formattedAmount = new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency,
  }).format(amount / 100);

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
            src="https://www.naijasleep.com/naijasleep-logo.png"
            alt="Center for Sleep and Wellness Limited logo"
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
            We’ve successfully charged <strong>{formattedAmount}</strong>
            {last4 ? (
              <>
                {" "}to your card ending in <strong>{last4}</strong>
              </>
            ) : null}
            {slotId ? " for your recent booking." : "."}
          </Text>

          <Text>
            {slotId ? (
              <>
                <strong>Booking ID:</strong> {slotId}
                <br />
              </>
            ) : null}
            <strong>Amount:</strong> {formattedAmount}
            <br />
            <strong>Status:</strong> Paid
          </Text>

          {dashboardUrl ? (
            <>
              <Text>
                You can view your booking details anytime in your dashboard:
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
            </>
          ) : null}

          <Hr />
          <Text style={{ fontSize: "12px", color: "#888" }}>
            Center for Sleep and Wellness Limited © {new Date().getFullYear()}
          </Text>
        </Container>
      </Body>
    </Html>
  );
}
