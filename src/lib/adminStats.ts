"use server";

import { supabaseServerClient } from "@/lib/supabaseServerClient";

export async function getAdminDashboardStats() {
  // 1) Total resellers
  const { count: resellersCount } = await supabaseServerClient
    .from("resellers")
    .select("*", { count: "exact", head: true });

  // 2) Total end users
  const { count: endUsersCount } = await supabaseServerClient
    .from("end_users")
    .select("*", { count: "exact", head: true });

  // 3) Total tokens granted to resellers (admin_to_reseller)
  const { data: tokensRows } = await supabaseServerClient
    .from("tokens_ledger")
    .select("amount, type")
    .eq("type", "admin_to_reseller");

  const totalTokensGranted =
    tokensRows?.reduce((sum, row) => sum + (row.amount ?? 0), 0) ?? 0;

  // 4) Active content items: movies + series + channels
  const [
    { count: moviesCount },
    { count: seriesCount },
    { count: channelsCount },
  ] = await Promise.all([
    supabaseServerClient
      .from("movies")
      .select("*", { count: "exact", head: true })
      .eq("is_active", true),
    supabaseServerClient
      .from("series")
      .select("*", { count: "exact", head: true })
      .eq("is_active", true),
    supabaseServerClient
      .from("channels")
      .select("*", { count: "exact", head: true })
      .eq("is_active", true),
  ]);

  const contentItemsCount =
    (moviesCount ?? 0) + (seriesCount ?? 0) + (channelsCount ?? 0);

  return {
    resellersCount: resellersCount ?? 0,
    endUsersCount: endUsersCount ?? 0,
    totalTokensGranted,
    contentItemsCount,
  };
}
