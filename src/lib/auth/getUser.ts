import { cookies } from "next/headers";
import { supabaseServerClient } from "@/lib/supabaseServerClient";

export async function getUser() {
  const cookieStore = await cookies();

  const accessToken = cookieStore.get("sb_access_token")?.value;
  const refreshToken = cookieStore.get("sb_refresh_token")?.value;
  const role = cookieStore.get("user_role")?.value || null;

  if (!accessToken || !refreshToken) {
    return { user: null, role: null };
  }

  // Validate session with Supabase
  const { data, error } = await supabaseServerClient.auth.setSession({
    access_token: accessToken,
    refresh_token: refreshToken,
  });

  if (error || !data.session) {
    return { user: null, role: null };
  }

  return {
    user: data.session.user,  // Supabase auth user
    role: role,               // role from cookie (admin/reseller)
  };
}
