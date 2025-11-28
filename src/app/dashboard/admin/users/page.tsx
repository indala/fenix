import React from "react";
import { getAdminUsers } from "@/lib/adminUsers";

export default async function Page() {
  const users = await getAdminUsers();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2 className="text-xl font-semibold">Users</h2>
          <p className="text-sm text-neutral-500">
            Manage all authenticated accounts (admins, resellers, end users).
          </p>
        </div>
        <button className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700">
          + Add user
        </button>
      </div>

      <div className="overflow-hidden rounded-xl border bg-white dark:bg-neutral-900">
        <table className="min-w-full text-sm">
          <thead className="border-b bg-neutral-50 text-xs uppercase text-neutral-500 dark:bg-neutral-900/80">
            <tr>
              <th className="px-4 py-2 text-left font-medium">Email</th>
              <th className="px-4 py-2 text-left font-medium">Role</th>
              <th className="px-4 py-2 text-left font-medium">Reseller</th>
              <th className="px-4 py-2 text-left font-medium">Created</th>
              <th className="px-4 py-2 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr
                key={user.id}
                className="border-b last:border-b-0 hover:bg-neutral-50 dark:hover:bg-neutral-800"
              >
                <td className="px-4 py-2 align-middle font-medium">{user.email}</td>
                <td className="px-4 py-2 align-middle capitalize">{user.role}</td>
                <td className="px-4 py-2 align-middle text-neutral-500">
                  {user.reseller_company_name ?? (user.role === "reseller" ? "(no company)" : "-")}
                </td>
                <td className="px-4 py-2 align-middle text-neutral-500">
                  {new Date(user.created_at).toLocaleDateString()}
                </td>
                <td className="px-4 py-2 align-middle text-right">
                  <button className="rounded-md px-2 py-1 text-xs text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950">
                    View
                  </button>
                  <button className="ml-1 rounded-md px-2 py-1 text-xs text-neutral-600 hover:bg-neutral-100 dark:hover:bg-neutral-800">
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
