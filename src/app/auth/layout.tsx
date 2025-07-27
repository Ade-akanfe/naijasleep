import HomeHeader from "@/components/homepage/header";

import Footer from "@/components/homepage/footer";
import { Toaster } from "sonner";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <main>
          <HomeHeader />
          <Toaster position="top-right" richColors />
          {children}
          <Footer />
        </main>
      </body>
    </html>
  );
}
