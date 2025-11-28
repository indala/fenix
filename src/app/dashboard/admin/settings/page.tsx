"use client";

import React, { useState } from "react";

export default function Page() {
  const [saving, setSaving] = useState(false);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    // Simulate save; later wire this to an API route or Supabase.
    setTimeout(() => setSaving(false), 800);
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">Settings</h2>
        <p className="text-sm text-neutral-500">
          Global settings for the Fenix admin panel.
        </p>
      </div>

      <form
        onSubmit={handleSave}
        className="space-y-6 rounded-xl border bg-white p-4 text-sm shadow-sm dark:bg-neutral-900"
      >
        <section className="space-y-3">
          <h3 className="text-sm font-semibold">General</h3>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="space-y-1">
              <span className="text-xs font-medium text-neutral-600">Product name</span>
              <input
                defaultValue="Fenix Admin"
                className="w-full rounded-md border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 dark:bg-neutral-950"
              />
            </label>
            <label className="space-y-1">
              <span className="text-xs font-medium text-neutral-600">Support email</span>
              <input
                type="email"
                defaultValue="support@fenix.app"
                className="w-full rounded-md border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 dark:bg-neutral-950"
              />
            </label>
          </div>
        </section>

        <section className="space-y-3">
          <h3 className="text-sm font-semibold">Security</h3>
          <label className="flex items-center gap-2">
            <input type="checkbox" defaultChecked className="h-4 w-4" />
            <span className="text-sm">Require 2FA for admin users</span>
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" defaultChecked className="h-4 w-4" />
            <span className="text-sm">Notify on suspicious login attempts</span>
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
