import {
  Body,
  Container,
  Head,
  Hr,
  Html,
  Img,
  Link,
  Section,
  Text,
} from "@react-email/components";

interface CardAddedEmailProps {
  fullName: string;
  brand?: string | null;
  last4: string;
  dashboardUrl: string;
}

export default function CardAddedEmail({
  fullName,
  brand,
  last4,
  dashboardUrl,
}: CardAddedEmailProps) {
  return (
    <Html>
      <Head />
      <Body style={{ margin: 0, backgroundColor: "#f1f5f9", fontFamily: "Arial, sans-serif" }}>
        <Container style={{ maxWidth: "600px", margin: "0 auto", padding: "24px 12px" }}>
          <Section style={{ backgroundColor: "#ffffff", borderRadius: "18px", overflow: "hidden", border: "1px solid #e2e8f0" }}>
            <Section style={{ backgroundColor: "#064e3b", padding: "28px 32px", textAlign: "center" }}>
              <Img src="https://www.naijasleep.com/naijasleep-logo.png" alt="Center for Sleep and Wellness" width="140" style={{ margin: "0 auto 14px" }} />
              <Text style={{ margin: 0, color: "#ffffff", fontSize: "24px", fontWeight: "700" }}>Card added successfully</Text>
            </Section>
            <Section style={{ padding: "32px" }}>
              <Text style={{ margin: "0 0 16px", color: "#334155", fontSize: "16px" }}>Hi {fullName},</Text>
              <Text style={{ margin: "0 0 20px", color: "#475569", fontSize: "15px", lineHeight: "24px" }}>
                Your payment card was added securely and is now available for future appointments.
              </Text>
              <Section style={{ backgroundColor: "#ecfdf5", border: "1px solid #a7f3d0", borderRadius: "12px", padding: "18px", marginBottom: "20px" }}>
                <Text style={{ margin: "0 0 8px", color: "#64748b", fontSize: "12px", textTransform: "uppercase" }}>Card</Text>
                <Text style={{ margin: 0, color: "#064e3b", fontSize: "18px", fontWeight: "700" }}>
                  {brand || "Card"} •••• {last4}
                </Text>
                <Text style={{ margin: "12px 0 0", color: "#475569", fontSize: "14px", lineHeight: "21px" }}>
                  A temporary authorization of <strong>₦50.00</strong> was made to verify the card. This authorization is reversed by your bank if not automatically released.
                </Text>
              </Section>
              <Link href={dashboardUrl} style={{ display: "inline-block", backgroundColor: "#047857", color: "#ffffff", textDecoration: "none", borderRadius: "10px", padding: "13px 20px", fontSize: "14px", fontWeight: "700" }}>
                Manage payment methods
              </Link>
            </Section>
          </Section>
          <Text style={{ textAlign: "center", color: "#94a3b8", fontSize: "12px", margin: "18px 0" }}>
            Center for Sleep and Wellness Limited © {new Date().getFullYear()}
          </Text>
        </Container>
      </Body>
    </Html>
  );
}
