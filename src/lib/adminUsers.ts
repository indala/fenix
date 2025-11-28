"use server";

import { supabaseServerClient } from "@/lib/supabaseServerClient";

export interface AdminUserRow {
  id: string;
  email: string;
  role: "admin" | "reseller" | "end_user";
  created_at: string;
  reseller_company_name: string | null;
}

export async function getAdminUsers(): Promise<AdminUserRow[]> {
  // 1) Load all profiles
  const { data: profiles, error } = await supabaseServerClient
    .from("profiles")
    .select("id, email, role, created_at");

  if (error || !profiles) {
    console.error("Failed to load users", error);
    return [];
  }

  // 2) Load resellers to map reseller profiles to their company name
  const { data: resellers } = await supabaseServerClient
    .from("resellers")
    .select("id, company_name");

  const resellerNameById = new Map<string, string>();
  resellers?.forEach((r) => {
    if (!r.id || !r.company_name) return;
    resellerNameById.set(r.id, r.company_name);
  });

  return profiles.map((p: any) => ({
    id: p.id,
    email: p.email,
    role: p.role,
    created_at: p.created_at,
    reseller_company_name:
      p.role === "reseller" ? resellerNameById.get(p.id) ?? null : null,
  }));
}
