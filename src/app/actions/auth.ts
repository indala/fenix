"use server";

import { supabaseServerClient } from "@/lib/supabaseServerClient";
import { cookies } from "next/headers";

export async function loginAction(email: string, password: string) {
  try {
    // 1️⃣ Sign in with Supabase Auth
    const { data, error } = await supabaseServerClient.auth.signInWithPassword({
      email,
      password,
    });

    if (error) return { error: error.message };
    if (!data.user) return { error: "Invalid login." };

    const userId = data.user.id;

    // 2️⃣ Load profile for this auth user (login is only for admin / reseller)
    const { data: profile, error: profileErr } = await supabaseServerClient
      .from("profiles")
      .select("*")
      .eq("id", userId)
      .single();  

    if (profileErr || !profile) {
      console.error("Profile error:", profileErr);
      return { error: "No dashboard access configured for this account." };
    }

    if (profile.role !== "admin" && profile.role !== "reseller") {
      return { error: "You are not allowed to access this dashboard." };
    }

    // 3️⃣ Store tokens & role in cookies
    const cookieStore = await cookies();

    const accessToken = data.session?.access_token;
    const refreshToken = data.session?.refresh_token;
    const expiresAt = data.session?.expires_at;

    if (accessToken) {
      cookieStore.set("sb_access_token", accessToken, {
        httpOnly: true,
        path: "/",
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
      });
    }

    if (refreshToken) {
      cookieStore.set("sb_refresh_token", refreshToken, {
        httpOnly: true,
        path: "/",
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
      });
    }

    if (expiresAt) {
      cookieStore.set("sb_expires_at", String(expiresAt), {
        path: "/",
      });
    }

    // Store role → readable by middleware
    cookieStore.set("user_role", String(profile.role || ""), {
      path: "/",
    });

    return {
      success: true,
      session: data.session,
      user: profile,
    };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    return { error: message || "Something went wrong." };
  }
}

//Logout action

export async function logoutAction() {
  try {
    const cookieStore = await cookies();

    // 1️⃣ Clear Supabase auth cookies
    cookieStore.delete("sb_access_token");
    cookieStore.delete("sb_refresh_token");
    cookieStore.delete("sb_expires_at");

    // 2️⃣ Clear custom app cookies
    cookieStore.delete("user_role");

    // 3️⃣ Logout from Supabase (server-side)
    await supabaseServerClient.auth.signOut();

    return { success: true };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return { error: message || "Failed to logout." };
  }
}

