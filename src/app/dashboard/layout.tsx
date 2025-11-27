import type { Metadata } from "next";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import { getUserCached } from "@/lib/getUserCached";
import type { Role } from "@/components/navigation";
import MobileNav from "@/components/MobileNav";

export const metadata: Metadata = {
  title: "Admin Panel",
  description: "Admin Panel page used to manage everything",
};

export default async function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // Fetch user once
  const { user, role } = await getUserCached();

  // Optional: handle unauthorized user
  if (!user) {
    return <div>Please login to access dashboard</div>;
  }

  // Cast role safely to Role type
  const safeRole: Role = role === "admin" || role === "reseller" ? role : "reseller";

  return (
    <div className="flex h-screen">
      {/* Sidebar receives role */}
      <Sidebar role={safeRole} />

      <div className="flex-1 flex flex-col">
        {/* Header receives user & role */}
        <Header user={{ email: user.email || "" }} role={safeRole} />

        {/* Page content */}
        <main className="flex-1 overflow-auto p-6">{children}</main>

      </div>
      {/* Mobile Navigation */}
      <MobileNav role={safeRole} />
    </div>
  );
}
