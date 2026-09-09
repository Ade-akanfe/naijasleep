import HomeHeader from "@/components/homepage/header";
import Footer from "@/components/homepage/footer";
import { Toaster } from "sonner";

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <div className="w-full bg-gray-50 border-b border-gray-100">
        <HomeHeader />
      </div>
      <Toaster position="top-right" richColors />
      <main className="flex-1 w-full">{children}</main>
      <Footer />
    </div>
  );
}
