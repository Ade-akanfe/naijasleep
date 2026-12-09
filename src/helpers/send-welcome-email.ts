"use server";

// lib/email/welcome.ts
import { Resend } from "resend";
import { renderToStaticMarkup } from "react-dom/server";
import WelcomeEmail from "@/emails/welcome-email";
import { EMAIL_FROM } from "@/utils/email";

export async function sendWelcomeEmail(email: string, name: string) {
  const resend = new Resend(process.env.RESEND_API_KEY);

  const emailHtml = renderToStaticMarkup(WelcomeEmail({ name }));

  return await resend.emails.send({
    from: EMAIL_FROM,
    to: email,
    subject: "Welcome to Center for Sleep and Wellness Limited",
    html: emailHtml,
  });
}
