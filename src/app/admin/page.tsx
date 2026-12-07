import type { Metadata } from "next";
import { getAdminSession } from "@/lib/auth";
import { getAdminSnapshot } from "@/lib/store";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";
import { AdminCommandCenter } from "@/components/admin/AdminCommandCenter";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Command Center",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const session = await getAdminSession();
  if (!session) {
    return <AdminLoginForm />;
  }

  const snapshot = await getAdminSnapshot();
  return (
    <AdminCommandCenter
      initialData={{
        session: { email: session.email, role: session.role },
        ...snapshot,
      }}
    />
  );
}
