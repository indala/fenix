"use client";

import React from "react";

interface LibraryItem {
  id: string;
  name: string;
  category: string;
  tags: string[];
}

const LIBRARY_ITEMS: LibraryItem[] = [
  {
    id: "1",
    name: "Generic Promo Template",
    category: "Templates",
    tags: ["promo", "social"],
  },
  {
    id: "2",
    name: "Agency Onboarding Deck",
    category: "Documents",
    tags: ["onboarding", "agency"],
  },
  {
    id: "3",
    name: "Stock Video Pack – City",
    category: "Assets",
    tags: ["stock", "video"],
  },
];

export default function Page() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2 className="text-xl font-semibold">Library</h2>
          <p className="text-sm text-neutral-500">
            Central place for shared templates, assets and documents.
          </p>
        </div>
        <button className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700">
          + Add item
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {LIBRARY_ITEMS.map((item) => (
          <div
            key={item.id}
            className="rounded-xl border bg-white p-4 text-sm shadow-sm dark:bg-neutral-900"
          >
            <p className="text-xs text-neutral-500">{item.category}</p>
            <h3 className="mt-1 text-base font-semibold">{item.name}</h3>
            <div className="mt-3 flex flex-wrap gap-1">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-neutral-100 px-2 py-0.5 text-xs text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300"
                >
                  #{tag}
                </span>
              ))}
            </div>
            <button className="mt-4 w-full rounded-md border px-3 py-2 text-xs font-medium hover:bg-neutral-50 dark:hover:bg-neutral-800">
              Open
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
