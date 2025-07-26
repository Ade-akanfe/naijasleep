import Footer from "@/components/homepage/footer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}

        <Footer />
      </body>
    </html>
  );
}
