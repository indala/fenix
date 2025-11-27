"use client"; // Header uses client component (for dropdown)

import UserDropdown from "./UserDropdown";
import type { Role } from "./navigation";
interface HeaderProps {
  user: { email: string }; 
  role: Role;
}

export default function Header({ user, role }: HeaderProps) {
  const panelTitle =
    role === "admin" ? "Admin Panel" :
    role === "reseller" ? "Reseller Panel" :
    "Dashboard";

  return (
    <header className="w-full h-16 border-b bg-white flex items-center justify-between px-6">
      <h1 className="text-xl font-semibold capitalize">{panelTitle}</h1>
      <UserDropdown email={user.email} role={role} />
    </header>
  );
}
