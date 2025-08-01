import DashboardLayout from "@/components/dashboard/layoutPage";
import type { ReactNode } from "react";
import { Toaster } from "sonner";

export default function BookingLayout({ children }: { children: ReactNode }) {
  return (
    <DashboardLayout>
      <Toaster position="top-right" richColors />

      {children}
    </DashboardLayout>
  );
}
