// app/dashboard/reseller/credits/CreditsView.tsx
"use client";

import { useEffect, useState } from "react";
import { supabaseClient } from "@/lib/supabaseClient";

interface LedgerRow {
  id: string;
  amount: number;
  type: string;
  reason: string | null;
  created_at: string;
}

export default function CreditsView({ resellerId }: { resellerId: string }) {
  const [totalPurchased, setTotalPurchased] = useState(0);
  const [allocated, setAllocated] = useState(0);
  const [recent, setRecent] = useState<LedgerRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadCredits() {
      setLoading(true);
      setError(null);

      const { data, error } = await supabaseClient
        .from("tokens_ledger")
        .select("id, amount, type, reason, created_at")
        .eq("reseller_id", resellerId)
        .order("created_at", { ascending: false })
        .limit(20);

      if (error) {
        setError(error.message);
        setLoading(false);
        return;
      }

      const rows = data || [];

      const totalPurchasedCalc = rows
        .filter((r) => r.type === "admin_to_reseller")
        .reduce((sum, r) => sum + r.amount, 0);

      const allocatedCalc = rows
        .filter((r) => r.type === "reseller_to_user")
        .reduce((sum, r) => sum + Math.abs(r.amount), 0);

      setTotalPurchased(totalPurchasedCalc);
      setAllocated(allocatedCalc);
      setRecent(rows);
      setLoading(false);
    }

    loadCredits();
  }, [resellerId]);

  const remaining = totalPurchased - allocated;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-xl font-semibold">My credits</h2>
        <p className="text-sm text-neutral-500">
          Track your reseller credit balance and allocations.
        </p>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card label="Total purchased" value={totalPurchased} loading={loading} />
        <Card label="Allocated to customers" value={allocated} loading={loading} />
        <Card
          label="Remaining balance"
          value={remaining}
          loading={loading}
          highlight
        />
      </div>

      {/* List */}
      <div className="rounded-xl border bg-white p-4 text-sm shadow-sm dark:bg-neutral-900">
        <h3 className="text-sm font-semibold">Recent credit operations</h3>
        <ul className="mt-4 space-y-2 text-sm">
          {loading ? (
            <li>Loading…</li>
          ) : recent.length === 0 ? (
            <li>No credit operations yet.</li>
          ) : (
            recent.map((r) => (
              <li key={r.id} className="flex items-center justify-between">
                <span>
                  {r.amount > 0 ? "+" : ""}
                  {r.amount} tokens — {r.type.replace(/_/g, " ")}
                  {r.reason ? ` (${r.reason})` : ""}
                </span>

                <span className="text-xs text-neutral-500">
                  {new Date(r.created_at).toLocaleString()}
                </span>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}

function Card({
  label,
  value,
  loading,
  highlight,
}: {
  label: string;
  value: number;
  loading: boolean;
  highlight?: boolean;
}) {
  return (
    <div className="rounded-xl border bg-white p-4 shadow-sm dark:bg-neutral-900">
      <p className="text-xs text-neutral-500">{label}</p>
      <p
        className={`mt-1 text-2xl font-semibold ${
          highlight ? "text-emerald-600" : ""
        }`}
      >
        {loading ? "…" : value.toLocaleString()}
      </p>
    </div>
  );
}
