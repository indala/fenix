"use client";

import React from "react";

interface PlanRow {
  id: string;
  name: string;
  provider: string;
  credits: number;
  price: string;
}

const PLANS: PlanRow[] = [
  {
    id: "1",
    name: "Starter Social",
    provider: "Fenix Cloud",
    credits: 1000,
    price: "$19 / mo",
  },
  {
    id: "2",
    name: "Growth Video",
    provider: "Fenix Cloud",
    credits: 5000,
    price: "$79 / mo",
  },
  {
    id: "3",
    name: "Enterprise Bundle",
    provider: "Partner Network",
    credits: 20000,
    price: "$249 / mo",
  },
];

export default function Page() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2 className="text-xl font-semibold">Search plans</h2>
          <p className="text-sm text-neutral-500">
            Browse and choose plans you can resell to your customers.
          </p>
        </div>
        <input
          placeholder="Search by name or provider"
          className="w-64 max-w-full rounded-md border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 dark:bg-neutral-950"
        />
      </div>

      <div className="overflow-hidden rounded-xl border bg-white dark:bg-neutral-900">
        <table className="min-w-full text-sm">
          <thead className="border-b bg-neutral-50 text-xs uppercase text-neutral-500 dark:bg-neutral-900/80">
            <tr>
              <th className="px-4 py-2 text-left font-medium">Plan</th>
              <th className="px-4 py-2 text-left font-medium">Provider</th>
              <th className="px-4 py-2 text-left font-medium">Credits</th>
              <th className="px-4 py-2 text-left font-medium">Price</th>
              <th className="px-4 py-2 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {PLANS.map((plan) => (
              <tr
                key={plan.id}
                className="border-b last:border-b-0 hover:bg-neutral-50 dark:hover:bg-neutral-800"
              >
                <td className="px-4 py-2 align-middle font-medium">{plan.name}</td>
                <td className="px-4 py-2 align-middle text-neutral-500">{plan.provider}</td>
                <td className="px-4 py-2 align-middle">{plan.credits.toLocaleString()}</td>
                <td className="px-4 py-2 align-middle">{plan.price}</td>
                <td className="px-4 py-2 align-middle text-right">
                  <button className="rounded-md px-2 py-1 text-xs text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950">
                    View details
                  </button>
                  <button className="ml-1 rounded-md px-2 py-1 text-xs text-emerald-700 hover:bg-emerald-50 dark:text-emerald-300 dark:hover:bg-emerald-900/40">
                    Assign to customer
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
