"use client";

import React from "react";

interface CreditPackage {
  id: string;
  name: string;
  credits: number;
  price: string;
  popular?: boolean;
}

const PACKAGES: CreditPackage[] = [
  { id: "1", name: "Starter", credits: 1000, price: "$19" },
  { id: "2", name: "Growth", credits: 5000, price: "$79", popular: true },
  { id: "3", name: "Scale", credits: 20000, price: "$249" },
];

export default function Page() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2 className="text-xl font-semibold">Credits</h2>
          <p className="text-sm text-neutral-500">
            Configure credit packages and monitor usage.
          </p>
        </div>
        <button className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700">
          + New package
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {PACKAGES.map((pkg) => (
          <div
            key={pkg.id}
            className={`relative rounded-xl border bg-white p-4 shadow-sm dark:bg-neutral-900 ${
              pkg.popular ? "border-blue-500 ring-1 ring-blue-200 dark:ring-blue-900" : ""
            }`}
          >
            {pkg.popular && (
              <span className="absolute right-3 top-3 rounded-full bg-blue-600 px-2 py-0.5 text-xs font-semibold text-white">
                Popular
              </span>
            )}
            <h3 className="text-base font-semibold">{pkg.name}</h3>
            <p className="mt-1 text-sm text-neutral-500">
              {pkg.credits.toLocaleString()} credits
            </p>
            <p className="mt-4 text-2xl font-semibold">{pkg.price}</p>
            <button className="mt-4 w-full rounded-md border px-3 py-2 text-sm font-medium hover:bg-neutral-50 dark:hover:bg-neutral-800">
              Edit package
            </button>
          </div>
        ))}
      </div>

      <div className="rounded-xl border bg-white p-4 text-sm dark:bg-neutral-900">
        <h3 className="text-sm font-semibold">Usage summary</h3>
        <p className="mt-1 text-xs text-neutral-500">
          This is placeholder text — wire this to real usage metrics from your billing or Supabase tables.
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <div>
            <p className="text-xs text-neutral-500">Total credits sold</p>
            <p className="text-base font-semibold">82,430</p>
          </div>
          <div>
            <p className="text-xs text-neutral-500">Total credits consumed</p>
            <p className="text-base font-semibold">61,210</p>
          </div>
          <div>
            <p className="text-xs text-neutral-500">Credits remaining</p>
            <p className="text-base font-semibold">21,220</p>
          </div>
        </div>
      </div>
    </div>
  );
}
