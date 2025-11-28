"use client";

import React from "react";

// Main Reseller Overview Dashboard
// This is what /dashboard/reseller renders inside the shared dashboard layout.
export default function Page() {
  const stats = [
    { label: "My Customers", value: "18", badge: "+2 this week" },
    { label: "Credits Remaining", value: "21,220", badge: "for all customers" },
    { label: "Active Plans", value: "7", badge: "across providers" },
    { label: "This Month's Usage", value: "8,430", badge: "credits used" },
  ];

  const recent = [
    {
      title: "New customer onboarded",
      description: "acme@client.com",
      time: "10 min ago",
    },
    {
      title: "Plan upgraded",
      description: "Starter → Growth for brightstudio@media.io",
      time: "1 hr ago",
    },
    {
      title: "Credits top‑up",
      description: "5,000 credits purchased",
      time: "Yesterday",
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-semibold tracking-tight">Reseller Overview</h2>
        <p className="text-sm text-neutral-500">
          Monitor your customers, plans, and credits usage at a glance.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-xl border bg-white/80 p-4 shadow-sm backdrop-blur-sm dark:bg-neutral-900/80"
          >
            <p className="text-xs font-medium uppercase tracking-wide text-neutral-500">
              {s.label}
            </p>
            <p className="mt-2 text-2xl font-semibold">{s.value}</p>
            <p className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">{s.badge}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="lg:col-span-2 rounded-xl border bg-white/80 p-4 shadow-sm dark:bg-neutral-900/80">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-semibold">Customer activity</h3>
              <p className="text-xs text-neutral-500">
                Placeholder for charts: credits usage and new signups.
              </p>
            </div>
          </div>
          <div className="mt-4 h-40 rounded-lg border border-dashed border-neutral-200 bg-neutral-50 text-center text-xs text-neutral-400 dark:border-neutral-800 dark:bg-neutral-900/60">
            <div className="flex h-full items-center justify-center">
              Chart placeholder (per‑customer usage)
            </div>
          </div>
        </section>

        <section className="rounded-xl border bg-white/80 p-4 shadow-sm dark:bg-neutral-900/80">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold">Recent events</h3>
            <button className="text-xs font-medium text-blue-600 hover:underline">
              View all
            </button>
          </div>
          <ul className="mt-4 space-y-3 text-sm">
            {recent.map((item, idx) => (
              <li key={idx} className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-medium">{item.title}</p>
                  <p className="text-xs text-neutral-500">{item.description}</p>
                </div>
                <p className="text-right text-xs text-neutral-400">{item.time}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
