// components/dashboard/UserDropdown.tsx
"use client";

import { useState } from "react";
import { LogOut, User, ChevronDown } from "lucide-react";
import { logoutAction } from "@/app/actions/auth";
import { useRouter } from "next/navigation";

export default function UserDropdown({
  email,
  role,
}: {
  email: string;
  role: string;
}) {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  async function logout() {
    await logoutAction();
    router.replace("/login");

  }

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-3 py-2 border rounded-md hover:bg-gray-100"
      >
        <User size={18} />
        <ChevronDown size={18} />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-48 bg-white border rounded-md shadow-lg p-3 flex flex-col gap-2">
          <div className="text-sm text-gray-700">{email}</div>
          <div className="text-xs text-gray-500 capitalize">{role}</div>

          <button
            onClick={logout}
            className="mt-2 flex items-center gap-2 text-red-600 hover:text-red-700"
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      )}
    </div>
  );
}
