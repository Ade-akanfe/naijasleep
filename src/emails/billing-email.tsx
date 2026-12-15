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
            <Text style={{ margin: 0, color: "#ffffff", fontSize: "24px", fontWeight: "700" }}>Payment confirmed</Text>
          </div>
          <div style={{ padding: "32px" }}>

          <Text>Hi {fullName},</Text>

          <div style={{ backgroundColor: "#ecfdf5", border: "1px solid #a7f3d0", borderRadius: "12px", padding: "18px", margin: "20px 0" }}>
          <Text style={{ margin: 0, color: "#064e3b", fontSize: "22px", fontWeight: "700" }}>
            We’ve successfully charged <strong>{formattedAmount}</strong>
            {last4 ? (
              <>
                {" "}to your card ending in <strong>{last4}</strong>
              </>
            ) : null}
            {slotId ? " for your recent booking." : "."}
          </Text>
          </div>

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
                  style={{ color: "#047857" }}
                >
                  {dashboardUrl}
                </Link>
              </Text>

              <Button
                href={dashboardUrl}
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
                View Booking
              </Button>
            </>
          ) : null}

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
