"use client";

import React, { useState } from "react";

export default function Page() {
  const [saving, setSaving] = useState(false);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setTimeout(() => setSaving(false), 800);
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">Reseller settings</h2>
        <p className="text-sm text-neutral-500">
          Configure defaults for your customers and branding.
        </p>
      </div>

      <form
        onSubmit={handleSave}
        className="space-y-6 rounded-xl border bg-white p-4 text-sm shadow-sm dark:bg-neutral-900"
      >
        <section className="space-y-3">
          <h3 className="text-sm font-semibold">Branding</h3>
          <label className="space-y-1">
            <span className="text-xs font-medium text-neutral-600">Display name</span>
            <input
              defaultValue="My Reseller Brand"
              className="w-full rounded-md border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 dark:bg-neutral-950"
            />
          </label>
          <label className="space-y-1">
            <span className="text-xs font-medium text-neutral-600">Primary color (hex)</span>
            <input
              defaultValue="#2563eb"
              className="w-40 rounded-md border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 dark:bg-neutral-950"
            />
          </label>
        </section>

        <section className="space-y-3">
          <h3 className="text-sm font-semibold">Customer defaults</h3>
          <label className="flex items-center gap-2">
            <input type="checkbox" defaultChecked className="h-4 w-4" />
            <span className="text-sm">Send welcome email automatically</span>
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" defaultChecked className="h-4 w-4" />
            <span className="text-sm">Enable usage summary emails</span>
          </label>
        </section>

        <div className="flex justify-end gap-2">
          <button
            type="button"
            className="rounded-md border px-4 py-2 text-sm font-medium hover:bg-neutral-50 dark:hover:bg-neutral-800"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            disabled={saving}
          >
            {saving ? "Saving..." : "Save changes"}
          </button>
        </div>
      </form>
    </div>
  );
}
