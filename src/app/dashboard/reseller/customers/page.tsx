"use client";

import React, { useEffect, useState } from "react";
import { supabaseClient } from "@/lib/supabaseClient";
import { createCustomerAction, assignTokensToCustomerAction } from "./actions";

type CustomerStatus = "active" | "trial" | "inactive";

interface CustomerRow {
  id: string;
  name: string | null;
  email: string | null;
  status: CustomerStatus;
}

function statusClass(status: CustomerStatus) {
  if (status === "active")
    return "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300";
  if (status === "trial")
    return "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300";
  return "bg-neutral-200 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300";
}

export default function Page() {
  const [customers, setCustomers] = useState<CustomerRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadCustomers() {
      setLoading(true);
      setError(null);

      const { data, error } = await supabaseClient
        .from("end_users")
        .select(
          "id, username, profiles:profiles(email), user_access:user_access(expires_at, is_demo, demo_expires_at)",
        );

      if (error) {
        setError(error.message ?? "Failed to load customers.");
        setLoading(false);
        return;
      }

      const now = new Date();

      const mapped: CustomerRow[] = (data ?? []).map((row: any) => {
        const ua = row.user_access?.[0] ?? row.user_access; // nested or object depending on join
        let status: CustomerStatus = "inactive";

        if (ua) {
          const expiresAt = ua.expires_at ? new Date(ua.expires_at) : null;
          const demoExpires = ua.demo_expires_at
            ? new Date(ua.demo_expires_at)
            : null;

          if (ua.is_demo && demoExpires && demoExpires > now) {
            status = "trial";
          } else if (expiresAt && expiresAt > now) {
            status = "active";
          }
        }

        return {
          id: row.id,
          name: row.username ?? null,
          email: row.profiles?.email ?? null,
          status,
        };
      });

      setCustomers(mapped);
      setLoading(false);
    }

    loadCustomers();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2 className="text-xl font-semibold">My customers</h2>
          <p className="text-sm text-neutral-500">
            Manage the customers under your reseller account.
          </p>
        </div>
      </div>

      {/* Inline form to create a new customer under this reseller */}
      <form
        action={createCustomerAction}
        className="grid gap-3 rounded-xl border bg-white p-4 text-sm shadow-sm dark:bg-neutral-900 md:grid-cols-4"
      >
        <input
          name="name"
          placeholder="Customer name"
          className="rounded-md border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 dark:bg-neutral-950"
        />
        <input
          name="email"
          type="email"
          placeholder="Customer email"
          className="rounded-md border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 dark:bg-neutral-950"
        />
        <input
          name="password"
          type="password"
          placeholder="Temp password"
          className="rounded-md border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 dark:bg-neutral-950"
        />
        <button
          type="submit"
          className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700"
        >
          + Add customer
        </button>
      </form>

      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}

      <div className="overflow-hidden rounded-xl border bg-white dark:bg-neutral-900">
        <table className="min-w-full text-sm">
          <thead className="border-b bg-neutral-50 text-xs uppercase text-neutral-500 dark:bg-neutral-900/80">
            <tr>
              <th className="px-4 py-2 text-left font-medium">Name</th>
              <th className="px-4 py-2 text-left font-medium">Email</th>
              <th className="px-4 py-2 text-left font-medium">Status</th>
              <th className="px-4 py-2 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={4} className="px-4 py-4 text-center text-neutral-500">
                  Loading...
                </td>
              </tr>
            ) : customers.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-4 py-4 text-center text-neutral-500">
                  No customers yet.
                </td>
              </tr>
            ) : (
              customers.map((c) => (
                <tr
                  key={c.id}
                  className="border-b last:border-b-0 hover:bg-neutral-50 dark:hover:bg-neutral-800"
                >
                  <td className="px-4 py-2 align-middle font-medium">
                    {c.name ?? "(no name)"}
                  </td>
                  <td className="px-4 py-2 align-middle text-neutral-500">
                    {c.email ?? "-"}
                  </td>
                  <td className="px-4 py-2 align-middle">
                    <span
                      className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${statusClass(
                        c.status,
                      )}`}
                    >
                      {c.status}
                    </span>
                  </td>
                  <td className="px-4 py-2 align-middle text-right">
                    <form
                      action={assignTokensToCustomerAction}
                      className="inline-flex items-center gap-1"
                    >
                      <input type="hidden" name="endUserId" value={c.id} />
                      <input
                        name="amount"
                        type="number"
                        min={1}
                        placeholder="Tokens"
                        className="h-7 w-20 rounded-md border px-2 py-1 text-xs outline-none focus:ring-1 focus:ring-blue-500 dark:bg-neutral-950"
                      />
                      <button
                        type="submit"
                        className="rounded-md bg-emerald-600 px-2 py-1 text-xs font-medium text-white hover:bg-emerald-700"
                      >
                        Assign
                      </button>
                    </form>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
