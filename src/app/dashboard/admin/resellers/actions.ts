"use server";

import { supabaseServerClient } from "@/lib/supabaseServerClient";

interface CreateResellerInput {
  companyName: string;
  contactEmail: string;
  loginEmail: string;
  password: string;
}

export async function createResellerAction(
  formData: FormData,
): Promise<{ error?: string; success?: boolean }> {
  const companyName = (formData.get("companyName") ?? "").toString().trim();
  const contactEmail = (formData.get("contactEmail") ?? "").toString().trim();
  const loginEmail = (formData.get("loginEmail") ?? "").toString().trim();
  const password = (formData.get("password") ?? "").toString();

  if (!companyName || !contactEmail || !loginEmail || !password) {
    return { error: "All fields are required." };
  }

  try {
    // 1) Create auth user for reseller (email/password)
    const { data: createdUser, error: authErr } =
      await supabaseServerClient.auth.admin.createUser({
        email: loginEmail,
        password,
        email_confirm: true,
      });

    if (authErr || !createdUser?.user) {
      return { error: authErr?.message ?? "Failed to create auth user." };
    }

    const userId = createdUser.user.id;

    // 2) Insert profile with role = 'reseller'
    const { error: profileErr } = await supabaseServerClient
      .from("profiles")
      .insert({
        id: userId,
        email: loginEmail,
        role: "reseller",
        display_name: companyName,
      });

    if (profileErr) {
      return { error: profileErr.message ?? "Failed to create profile." };
    }

    // 3) Insert reseller row
    const { error: resellerErr } = await supabaseServerClient
      .from("resellers")
      .insert({
        id: userId,
        company_name: companyName,
        contact_email: contactEmail,
        branding_name: companyName,
      });

    if (resellerErr) {
      return { error: resellerErr.message ?? "Failed to create reseller." };
    }

    return { success: true };
  } catch (err: any) {
    console.error("createResellerAction error", err);
    return { error: err?.message ?? "Unexpected error while creating reseller." };
  }
}

// Admin: top up tokens for a reseller
export async function topUpResellerTokensAction(
  formData: FormData,
): Promise<{ error?: string; success?: boolean }> {
  const resellerId = (formData.get("resellerId") ?? "").toString();
  const amountStr = (formData.get("amount") ?? "").toString();

  const amount = parseInt(amountStr, 10);

  if (!resellerId || Number.isNaN(amount) || amount <= 0) {
    return { error: "Provide a positive token amount." };
  }

  try {
    const { error } = await supabaseServerClient.from("tokens_ledger").insert({
      reseller_id: resellerId,
      amount,
      type: "admin_to_reseller",
      reason: "Admin top-up",
    });

    if (error) {
      return { error: error.message ?? "Failed to top up tokens." };
    }

    return { success: true };
  } catch (err: any) {
    console.error("topUpResellerTokensAction error", err);
    return { error: err?.message ?? "Unexpected error while topping up tokens." };
  }
}
