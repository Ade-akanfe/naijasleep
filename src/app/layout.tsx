// app/layout.tsx or app/page.tsx (depending where Stripe is used)
import "./globals.css";
import Script from "next/script";
import { metadata } from "./metadata";

export { metadata };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Center for Sleep and Wellness Limited",
              url: "https://www.naijasleep.com/",
              logo: "https://www.naijasleep.com/naijasleep-logo.png",
              sameAs: [
                "https://www.tiktok.com/@sleepnaija",
                "https://web.facebook.com/profile.php?id=61597003922852",
              ],
            }),
          }}
        />
        {/* Google tag (gtag.js) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-LJB56P9MVQ"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-LJB56P9MVQ');
          `}
        </Script>
        <meta
          name="google-site-verification"
          content="PE3LbY1S9XMLKwx3CiRL72_dyfwjbZ0VbBHQsNTr88A"
        />
      </head>
      <body className="antialiased bg-gray-50 text-gray-900">{children}</body>
    </html>
  );
}
