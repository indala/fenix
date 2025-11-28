import React from "react";
import { getAdminResellers } from "@/lib/adminResellers";
import { createResellerAction, topUpResellerTokensAction } from "./actions";

export default async function Page() {
  const resellers = await getAdminResellers();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2 className="text-xl font-semibold">Resellers</h2>
          <p className="text-sm text-neutral-500">
            Manage reseller partners and their token balances.
          </p>
        </div>
      </div>

      {/* Simple inline form to create a reseller (admin only) */}
      <form
        action={createResellerAction}
        className="grid gap-3 rounded-xl border bg-white p-4 text-sm shadow-sm dark:bg-neutral-900 md:grid-cols-5"
      >
        <input
          name="companyName"
          placeholder="Company name"
          className="rounded-md border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 dark:bg-neutral-950 md:col-span-1"
        />
        <input
          name="contactEmail"
          type="email"
          placeholder="Contact email"
          className="rounded-md border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 dark:bg-neutral-950 md:col-span-1"
        />
        <input
          name="loginEmail"
          type="email"
          placeholder="Login email"
          className="rounded-md border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 dark:bg-neutral-950 md:col-span-1"
        />
        <input
          name="password"
          type="password"
          placeholder="Temp password"
          className="rounded-md border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 dark:bg-neutral-950 md:col-span-1"
        />
        <button
          type="submit"
          className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 md:col-span-1"
        >
          + Add reseller
        </button>
      </form>

      <div className="overflow-hidden rounded-xl border bg-white dark:bg-neutral-900">
        <table className="min-w-full text-sm">
          <thead className="border-b bg-neutral-50 text-xs uppercase text-neutral-500 dark:bg-neutral-900/80">
            <tr>
              <th className="px-4 py-2 text-left font-medium">Reseller</th>
              <th className="px-4 py-2 text-left font-medium">Contact</th>
              <th className="px-4 py-2 text-left font-medium">Login email</th>
              <th className="px-4 py-2 text-left font-medium">Token balance</th>
              <th className="px-4 py-2 text-left font-medium">Active users</th>
              <th className="px-4 py-2 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {resellers.map((reseller) => (
              <tr
                key={reseller.id}
                className="border-b last:border-b-0 hover:bg-neutral-50 dark:hover:bg-neutral-800"
              >
                <td className="px-4 py-2 align-middle font-medium">
                  {reseller.company_name}
                </td>
                <td className="px-4 py-2 align-middle text-neutral-500">
                  {reseller.contact_email}
                </td>
                <td className="px-4 py-2 align-middle text-neutral-500">
                  {reseller.profile_email ?? "-"}
                </td>
                <td className="px-4 py-2 align-middle">
                  {reseller.tokens_balance.toLocaleString()}
                </td>
                <td className="px-4 py-2 align-middle">
                  {reseller.active_users_count}
                </td>
                <td className="px-4 py-2 align-middle text-right">
                  <form
                    action={topUpResellerTokensAction}
                    className="inline-flex items-center gap-1"
                  >
                    <input
                      type="hidden"
                      name="resellerId"
                      value={reseller.id}
                    />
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
                      Top up
                    </button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
