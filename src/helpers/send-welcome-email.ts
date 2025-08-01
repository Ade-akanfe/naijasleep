"use server";

// lib/email/welcome.ts
import { Resend } from "resend";
import { renderToStaticMarkup } from "react-dom/server";
import WelcomeEmail from "@/emails/welcome-email";

export async function sendWelcomeEmail(email: string, name: string) {
  const resend = new Resend(process.env.RESEND_API_KEY);

  const emailHtml = renderToStaticMarkup(WelcomeEmail({ name }));

  return await resend.emails.send({
    from: "Sweet Texas <welcome@sweettexas.com>",
    to: email,
    subject: "Welcome to Sweet Texas Sleep",
    html: emailHtml,
  });
}
