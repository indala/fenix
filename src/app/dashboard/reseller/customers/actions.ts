"use server";

import { cookies } from "next/headers";
import { createClient } from "@supabase/supabase-js";
import { supabaseServerClient } from "@/lib/supabaseServerClient";

export async function createCustomerAction(
  formData: FormData,
): Promise<{ error?: string; success?: boolean }> {
  const name = (formData.get("name") ?? "").toString().trim();
  const email = (formData.get("email") ?? "").toString().trim();
  const password = (formData.get("password") ?? "").toString();

  if (!name || !email || !password) {
    return { error: "Name, email and password are required." };
  }

  // 1) Get current reseller id from access token via anon client
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("sb_access_token")?.value;

  if (!accessToken) {
    return { error: "Not authenticated as reseller." };
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

  const supabaseForUser = createClient(url, anonKey, {
    global: {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    },
  });

  const {
    data: { user: currentUser },
    error: userErr,
  } = await supabaseForUser.auth.getUser();

  if (userErr || !currentUser) {
    return { error: "Unable to determine current reseller." };
  }

  const resellerId = currentUser.id;

  try {
    // 2) Create auth user for end customer
    const { data: createdUser, error: authErr } =
      await supabaseServerClient.auth.admin.createUser({
        email,
        password,
        email_confirm: false,
      });

    if (authErr || !createdUser?.user) {
      return { error: authErr?.message ?? "Failed to create auth user." };
    }

    const customerUserId = createdUser.user.id;

    // 3) Insert profile with role = 'end_user'
    const { error: profileErr } = await supabaseServerClient
      .from("profiles")
      .insert({
        id: customerUserId,
        email,
        role: "end_user",
        display_name: name,
      });

    if (profileErr) {
      return { error: profileErr.message ?? "Failed to create profile." };
    }

    // 4) Insert end_users row linked to this reseller
    const { error: endUserErr } = await supabaseServerClient
      .from("end_users")
      .insert({
        id: customerUserId,
        reseller_id: resellerId,
        username: name,
      });

    if (endUserErr) {
      return { error: endUserErr.message ?? "Failed to create customer record." };
    }

    // 5) Initialize user_access
    const { error: accessErr } = await supabaseServerClient
      .from("user_access")
      .insert({
        end_user_id: customerUserId,
        is_demo: false,
      });

    if (accessErr) {
      return { error: accessErr.message ?? "Failed to initialize access." };
    }

    return { success: true };
  } catch (err: any) {
    console.error("createCustomerAction error", err);
    return { error: err?.message ?? "Unexpected error while creating customer." };
  }
}

// Reseller: assign N tokens (months) to a specific customer
export async function assignTokensToCustomerAction(
  formData: FormData,
): Promise<{ error?: string; success?: boolean }> {
  const endUserId = (formData.get("endUserId") ?? "").toString();
  const amountStr = (formData.get("amount") ?? "").toString();
  const amountTokens = parseInt(amountStr, 10);

  if (!endUserId || Number.isNaN(amountTokens) || amountTokens <= 0) {
    return { error: "Provide a positive number of tokens." };
  }

  // 1) Determine current reseller via access token
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("sb_access_token")?.value;

  if (!accessToken) {
    return { error: "Not authenticated as reseller." };
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

  const supabaseForUser = createClient(url, anonKey, {
    global: {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    },
  });

  const {
    data: { user: currentUser },
    error: userErr,
  } = await supabaseForUser.auth.getUser();

  if (userErr || !currentUser) {
    return { error: "Unable to determine current reseller." };
  }

  const resellerId = currentUser.id;

  try {
    // 2) Optional: check reseller has enough tokens
    const { data: ledgerRows } = await supabaseServerClient
      .from("tokens_ledger")
      .select("amount, type")
      .eq("reseller_id", resellerId);

    const balance =
      ledgerRows?.reduce((sum, r) => sum + (r.amount ?? 0), 0) ?? 0;

    if (balance < amountTokens) {
      return { error: "Not enough tokens to assign." };
    }

    // 3) Load current user_access to stack expiry
    const { data: accessRow, error: accessErr } = await supabaseServerClient
      .from("user_access")
      .select("expires_at, total_tokens_assigned")
      .eq("end_user_id", endUserId)
      .maybeSingle();

    if (accessErr) {
      return { error: accessErr.message ?? "Failed to read access info." };
    }

    const now = new Date();
    const currentExpires = accessRow?.expires_at
      ? new Date(accessRow.expires_at as any)
      : null;

    const baseDate = currentExpires && currentExpires > now ? currentExpires : now;

    const newExpires = new Date(baseDate);
    newExpires.setMonth(newExpires.getMonth() + amountTokens);

    const newTotalAssigned =
      (accessRow?.total_tokens_assigned ?? 0) + amountTokens;

    // 4) Update user_access
    const { error: updateErr } = await supabaseServerClient
      .from("user_access")
      .update({
        expires_at: newExpires.toISOString(),
        total_tokens_assigned: newTotalAssigned,
      })
      .eq("end_user_id", endUserId);

    if (updateErr) {
      return { error: updateErr.message ?? "Failed to update access." };
    }

    // 5) Insert ledger entry (negative amount from reseller to user)
    const { error: ledgerErr } = await supabaseServerClient
      .from("tokens_ledger")
      .insert({
        reseller_id: resellerId,
        end_user_id: endUserId,
        amount: -amountTokens,
        type: "reseller_to_user",
        reason: "Tokens assigned to customer",
      });

    if (ledgerErr) {
      return { error: ledgerErr.message ?? "Failed to write ledger entry." };
    }

    return { success: true };
  } catch (err: any) {
    console.error("assignTokensToCustomerAction error", err);
    return { error: err?.message ?? "Unexpected error while assigning tokens." };
  }
}
