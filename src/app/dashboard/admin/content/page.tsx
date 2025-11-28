"use client";

import React from "react";

interface ContentItem {
  id: string;
  title: string;
  type: "video" | "image" | "article";
  status: "draft" | "scheduled" | "published";
  updatedAt: string;
}

const CONTENT: ContentItem[] = [
  {
    id: "1",
    title: "Black Friday Promo Video",
    type: "video",
    status: "published",
    updatedAt: "2024-11-22",
  },
  {
    id: "2",
    title: "Holiday Social Pack",
    type: "image",
    status: "scheduled",
    updatedAt: "2024-11-24",
  },
  {
    id: "3",
    title: "Onboarding Guide",
    type: "article",
    status: "draft",
    updatedAt: "2024-11-19",
  },
];

function statusClass(status: ContentItem["status"]) {
  if (status === "published")
    return "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300";
  if (status === "scheduled")
    return "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300";
  return "bg-neutral-200 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300";
}

export default function Page() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2 className="text-xl font-semibold">Content</h2>
          <p className="text-sm text-neutral-500">
            Manage videos, images, and other content items.
          </p>
        </div>
        <button className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700">
          + New content
        </button>
      </div>

      <div className="overflow-hidden rounded-xl border bg-white dark:bg-neutral-900">
        <table className="min-w-full text-sm">
          <thead className="border-b bg-neutral-50 text-xs uppercase text-neutral-500 dark:bg-neutral-900/80">
            <tr>
              <th className="px-4 py-2 text-left font-medium">Title</th>
              <th className="px-4 py-2 text-left font-medium">Type</th>
              <th className="px-4 py-2 text-left font-medium">Status</th>
              <th className="px-4 py-2 text-left font-medium">Last updated</th>
              <th className="px-4 py-2 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {CONTENT.map((item) => (
              <tr
                key={item.id}
                className="border-b last:border-b-0 hover:bg-neutral-50 dark:hover:bg-neutral-800"
              >
                <td className="px-4 py-2 align-middle font-medium">{item.title}</td>
                <td className="px-4 py-2 align-middle capitalize">{item.type}</td>
                <td className="px-4 py-2 align-middle">
                  <span
                    className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${statusClass(
                      item.status,
                    )}`}
                  >
                    {item.status}
                  </span>
                </td>
                <td className="px-4 py-2 align-middle text-neutral-500">
                  {item.updatedAt}
                </td>
                <td className="px-4 py-2 align-middle text-right">
                  <button className="rounded-md px-2 py-1 text-xs text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950">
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
