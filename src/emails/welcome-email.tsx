import {
  Html,
  Head,
  Preview,
  Body,
  Container,
  Img,
  Heading,
  Text,
  Section,
  Hr,
  Link,
} from "@react-email/components";
import React from "react";

const logoUrl = "https://www.naijasleep.com/naijasleep-logo.png";

export default function WelcomeEmail({
  name,
}: {
  name: string;
}): React.JSX.Element {
  return (
    <Html>
      <Head />
      <Preview>Welcome to Center for Sleep and Wellness Limited, {name}!</Preview>
      <Body style={main}>
        <Container style={container}>
          <Img
            src={logoUrl}
            width="140"
            height="auto"
            alt="Center for Sleep and Wellness Limited logo"
            style={logo}
          />
          <Heading as="h2" style={heading}>
            Welcome to Center for Sleep and Wellness Limited, {name}!
          </Heading>
          <Text style={paragraph}>
            We’re excited to have you on board. At Center for Sleep and Wellness
            Limited, our goal is to help you rest better, live better, and wake
            up refreshed every day.
          </Text>
          <Text style={paragraph}>
            You can now access your account, manage appointments, and connect
            with our providers.
          </Text>

          <Section style={{ textAlign: "center", marginTop: 30 }}>
            <a href="https://www.naijasleep.com/dashboard" style={button}>
              Visit Your Dashboard
            </a>
          </Section>

          <Hr style={hr} />

          <Text style={footer}>
            If you have any questions, feel free to reply to this email or visit
            our{" "}
            <Link href="https://www.naijasleep.com/contact">contact page</Link>.
          </Text>

          <Text style={footer}>
            Center for Sleep and Wellness Limited © {new Date().getFullYear()}
          </Text>
        </Container>
      </Body>
    </Html>
  );
}

// 🎨 Styles
const main = {
  backgroundColor: "#f9f9f9",
  fontFamily: "Arial, sans-serif",
  padding: "20px 0",
};

const container = {
  backgroundColor: "#fff",
  padding: "40px",
  borderRadius: "8px",
  maxWidth: "520px",
  margin: "0 auto",
  boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
};

const logo = {
  margin: "0 auto 30px",
};

const heading = {
  fontSize: "22px",
  margin: "0 0 10px",
  color: "#111827",
  textAlign: "center" as const,
};

const paragraph = {
  fontSize: "16px",
  lineHeight: "1.5",
  color: "#374151",
  margin: "10px 0",
};

const button = {
  backgroundColor: "#4F46E5",
  color: "#ffffff",
  padding: "12px 24px",
  borderRadius: "6px",
  fontWeight: "bold",
  textDecoration: "none",
  display: "inline-block",
};

const hr = {
  border: "none",
  borderTop: "1px solid #E5E7EB",
  margin: "30px 0",
};

const footer = {
  fontSize: "13px",
  color: "#6B7280",
  textAlign: "center" as const,
};
