"use server";

import { supabaseServerClient } from "@/lib/supabaseServerClient";

export interface AdminResellerRow {
  id: string;
  company_name: string;
  contact_email: string;
  created_at: string;
  profile_email: string | null;
  tokens_balance: number;
  active_users_count: number;
}

export async function getAdminResellers(): Promise<AdminResellerRow[]> {
  // 1) Load all resellers + linked profile email
  const { data: resellers, error: resErr } = await supabaseServerClient
    .from("resellers")
    .select("id, company_name, contact_email, created_at, profiles:profiles!inner(email)");

  if (resErr || !resellers) {
    console.error("Failed to load resellers", resErr);
    return [];
  }

  // 2) Load tokens ledger for all resellers to compute balances
  const { data: ledger } = await supabaseServerClient
    .from("tokens_ledger")
    .select("reseller_id, amount");

  const balanceByReseller = new Map<string, number>();
  ledger?.forEach((row) => {
    if (!row.reseller_id || row.amount == null) return;
    const current = balanceByReseller.get(row.reseller_id) ?? 0;
    balanceByReseller.set(row.reseller_id, current + row.amount);
  });

  // 3) Count active users per reseller (end_users)
  const { data: endUsers } = await supabaseServerClient
    .from("end_users")
    .select("id, reseller_id");

  const activeUsersByReseller = new Map<string, number>();
  endUsers?.forEach((u) => {
    if (!u.reseller_id) return;
    const current = activeUsersByReseller.get(u.reseller_id) ?? 0;
    activeUsersByReseller.set(u.reseller_id, current + 1);
  });

  // 4) Map into typed rows for the UI
  return resellers.map((r: any) => ({
    id: r.id,
    company_name: r.company_name,
    contact_email: r.contact_email,
    created_at: r.created_at,
    profile_email: r.profiles?.email ?? null,
    tokens_balance: balanceByReseller.get(r.id) ?? 0,
    active_users_count: activeUsersByReseller.get(r.id) ?? 0,
  }));
}
