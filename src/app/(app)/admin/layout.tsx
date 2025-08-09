import AdminGuard from "@/components/admin/admin-Guard";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AdminGuard> {children}</AdminGuard>;
}
