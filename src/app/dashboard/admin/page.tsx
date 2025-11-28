import React from "react";
import { getAdminDashboardStats } from "@/lib/adminStats";

// Main Admin Overview Dashboard
// This page is what /dashboard/admin renders inside the shared dashboard layout.
// It shows high-level stats and quick overviews for key admin areas.
export default async function Page() {
  const {
    resellersCount,
    endUsersCount,
    totalTokensGranted,
    contentItemsCount,
  } = await getAdminDashboardStats();

  const stats = [
    {
      label: "Total Users",
      value: endUsersCount.toLocaleString(),
      badge: "All end users",
    },
    {
      label: "Active Resellers",
      value: resellersCount.toLocaleString(),
      badge: "With any status",
    },
    {
      label: "Tokens Granted",
      value: totalTokensGranted.toLocaleString(),
      badge: "Admin → resellers (all time)",
    },
    {
      label: "Content Items",
      value: contentItemsCount.toLocaleString(),
      badge: "Active movies/series/channels",
    },
  ];

  const recentActivity = [
    {
      type: "System",
      title: "Dashboard initialized",
      description: "Real stats loaded from Supabase",
      time: "Just now",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-semibold tracking-tight">Admin Overview</h2>
        <p className="text-sm text-neutral-500">
          Monitor users, resellers, tokens and content performance at a glance.
        </p>
      </div>

      {/* Stat cards */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <div
            key={item.label}
            className="rounded-xl border bg-white/80 p-4 shadow-sm backdrop-blur-sm dark:bg-neutral-900/80"
          >
            <p className="text-xs font-medium uppercase tracking-wide text-neutral-500">
              {item.label}
            </p>
            <p className="mt-2 text-2xl font-semibold">{item.value}</p>
            <p className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">
              {item.badge}
            </p>
          </div>
        ))}
      </div>

      {/* Main content grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left column – Users / Resellers snapshot */}
        <div className="space-y-6 lg:col-span-2">
          <section className="rounded-xl border bg-white/80 p-4 shadow-sm dark:bg-neutral-900/80">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-semibold">Users & Resellers</h3>
                <p className="text-xs text-neutral-500">
                  Quick snapshot of user growth and reseller activity.
                </p>
              </div>
              <div className="flex gap-2 text-xs">
                <span className="cursor-pointer rounded-full border px-3 py-1 hover:bg-neutral-100 dark:hover:bg-neutral-800">
                  Users
                </span>
                <span className="cursor-pointer rounded-full border px-3 py-1 hover:bg-neutral-100 dark:hover:bg-neutral-800">
                  Resellers
                </span>
              </div>
            </div>

            {/* Placeholder for chart */}
            <div className="mt-4 h-40 rounded-lg border border-dashed border-neutral-200 bg-neutral-50 text-center text-xs text-neutral-400 dark:border-neutral-800 dark:bg-neutral-900/60">
              <div className="flex h-full items-center justify-center">
                Growth chart placeholder (hook up chart library later)
              </div>
            </div>
          </section>

          <section className="rounded-xl border bg-white/80 p-4 shadow-sm dark:bg-neutral-900/80">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold">Credits Overview</h3>
                <p className="text-xs text-neutral-500">
                  Track sold, remaining and consumed credits.
                </p>
              </div>
              <button className="text-xs font-medium text-blue-600 hover:underline">
                Manage credits
              </button>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-3 text-sm">
              <div>
                <p className="text-xs text-neutral-500">Total sold</p>
                <p className="text-base font-semibold">82,430</p>
              </div>
              <div>
                <p className="text-xs text-neutral-500">Consumed</p>
                <p className="text-base font-semibold">61,210</p>
              </div>
              <div>
                <p className="text-xs text-neutral-500">Remaining</p>
                <p className="text-base font-semibold">21,220</p>
              </div>
            </div>
          </section>
        </div>

        {/* Right column – Recent activity */}
        <section className="rounded-xl border bg-white/80 p-4 shadow-sm dark:bg-neutral-900/80">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold">Recent activity</h3>
            <button className="text-xs font-medium text-blue-600 hover:underline">
              View all
            </button>
          </div>

          <ul className="mt-4 space-y-3 text-sm">
            {recentActivity.map((item, index) => (
              <li key={index} className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-medium">{item.title}</p>
                  <p className="text-xs text-neutral-500">{item.description}</p>
                </div>
                <div className="text-right text-xs text-neutral-400">
                  <p>{item.type}</p>
                  <p>{item.time}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
